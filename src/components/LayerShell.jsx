import { useState } from 'react';
import KeywordsFirstLayer from './layers/KeywordsFirstLayer';
import ReadComprehendLayer from './layers/ReadComprehendLayer';
import QuickCheckLayer from './layers/QuickCheckLayer';
import VocabQuizLayer from './layers/VocabQuizLayer';
import UseItLayer from './layers/UseItLayer';

const SUBMISSIONS_ENDPOINT = '/api/submissions';
const LAYER_NAMES = [
  'Read & Comprehend',
  'Quick Check',
  'Keywords',
  'Use It'
];

const LAYER_TIMES = ['5 min', '3 min', '5 min', '5 min'];

function formatElapsedTime(totalSeconds) {
  if (!totalSeconds || totalSeconds < 1) {
    return 'under a minute';
  }

  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  if (minutes === 0) {
    return `${seconds} sec`;
  }

  if (seconds === 0) {
    return `${minutes} min`;
  }

  return `${minutes} min ${seconds} sec`;
}

function statusLabel(status) {
  switch (status) {
    case 'strong_match':
      return 'Strong Match';
    case 'partial_match':
      return 'Partial Match';
    case 'needs_revision':
      return 'Needs Revision';
    default:
      return 'Not Rated';
  }
}

function statusClass(status) {
  return `review-status review-status--${status || 'unrated'}`;
}

function isAcceptedQuickCheckStatus(status) {
  return status === 'strong_match' || status === 'partial_match';
}

function normalizeText(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .replace(/\s+/g, ' ');
}

function LayerShell({
  article,
  currentLayer,
  onNext,
  onFinish,
  onGoHome,
  selectedStudent,
  sessionData,
  onSessionDataChange,
  submissionState,
  setSubmissionState,
}) {
  const isComplete = currentLayer > 4;
  const [teacherPassword, setTeacherPassword] = useState('');
  const [teacherUnlocked, setTeacherUnlocked] = useState(false);
  const [teacherError, setTeacherError] = useState('');
  const [savingOverrideKey, setSavingOverrideKey] = useState('');

  const savedSubmission = submissionState.savedSubmission;

  const handleTeacherUnlock = async () => {
    if (!teacherPassword.trim()) {
      return;
    }

    setTeacherError('');

    try {
      const response = await fetch(SUBMISSIONS_ENDPOINT, {
        headers: {
          'x-history-password': teacherPassword,
        },
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error || 'Incorrect password.');
      }

      setTeacherUnlocked(true);
    } catch (error) {
      setTeacherUnlocked(false);
      setTeacherError(error.message || 'Incorrect password.');
    }
  };

  const handleOverrideChange = async (questionIndex, status) => {
    if (!savedSubmission?.id || !teacherUnlocked) {
      return;
    }

    const overrideKey = `${savedSubmission.id}-${questionIndex}`;
    setSavingOverrideKey(overrideKey);
    setTeacherError('');

    try {
      const response = await fetch(SUBMISSIONS_ENDPOINT, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-history-password': teacherPassword,
        },
        body: JSON.stringify({
          submissionId: savedSubmission.id,
          questionIndex,
          status,
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error || 'Unable to save teacher override.');
      }

      setSubmissionState((currentState) => ({
        ...currentState,
        savedSubmission: payload.submission ?? currentState.savedSubmission,
      }));
    } catch (error) {
      setTeacherError(error.message || 'Unable to save teacher override.');
    } finally {
      setSavingOverrideKey('');
    }
  };

  const renderLayer = () => {
    switch (currentLayer) {
      case 1:
        return (
          <ReadComprehendLayer article={article} />
        );
      case 2:
        return (
          <QuickCheckLayer
            article={article}
            userAnswers={sessionData.quickCheck.userAnswers}
            onUserAnswersChange={(userAnswers) => onSessionDataChange((currentData) => ({
              ...currentData,
              quickCheck: { ...currentData.quickCheck, userAnswers },
            }))}
          />
        );
      case 3:
        return (
          <VocabQuizLayer
            article={article}
            answers={sessionData.useIt.answers}
            onAnswersChange={(answers) => onSessionDataChange((currentData) => ({
              ...currentData,
              useIt: { ...currentData.useIt, answers },
            }))}
          />
        );
      case 4:
        return (
          <UseItLayer
            article={article}
            sentence={sessionData.useIt.sentence}
            applicationAnswer={sessionData.useIt.applicationAnswer}
            onSentenceChange={(sentence) => onSessionDataChange((currentData) => ({
              ...currentData,
              useIt: { ...currentData.useIt, sentence },
            }))}
            onApplicationAnswerChange={(applicationAnswer) => onSessionDataChange((currentData) => ({
              ...currentData,
              useIt: { ...currentData.useIt, applicationAnswer },
            }))}
          />
        );
      default: return null;
    }
  };

  if (isComplete) {
    const elapsedSeconds = savedSubmission?.metadata?.elapsedSeconds ?? (
      submissionState.submittedAt && sessionData.startedAt
        ? Math.max(
            1,
            Math.round(
              (new Date(submissionState.submittedAt).getTime() - new Date(sessionData.startedAt).getTime()) / 1000,
            ),
          )
        : null
    );
    const readSpotWords = savedSubmission?.spotted_keywords ?? sessionData.readSpot?.foundWords ?? {};
    const foundKeywords = Object.keys(readSpotWords);
    const quickCheckEvaluation = savedSubmission?.metadata?.quickCheckEvaluation ?? [];
    const teacherOverrides = savedSubmission?.metadata?.teacherOverrides ?? {};
    const useItAnswers = savedSubmission?.use_it_answers ?? sessionData.useIt.answers ?? [];
    const readSpotTotal = article.vocabulary.length;
    const readSpotScore = foundKeywords.length;
    const vocabQuizScore = article.vocabQuiz.reduce((total, q, idx) => (
      normalizeText(useItAnswers[idx]) === normalizeText(q.answer) ? total + 1 : total
    ), 0);
    const quickCheckScore = quickCheckEvaluation.reduce((total, evaluation, index) => {
      const teacherOverride = teacherOverrides?.[index];
      const effectiveStatus = teacherOverride?.status || evaluation.autoStatus;
      return isAcceptedQuickCheckStatus(effectiveStatus) ? total + 1 : total;
    }, 0);
    const overallScore = readSpotScore + vocabQuizScore + quickCheckScore;
    const overallTotal = readSpotTotal + article.vocabQuiz.length + quickCheckEvaluation.length;

    return (
      <div className="completion-screen">
        <div className="completion-layout">
          <div className="completion-content glass-panel">
            <div className="completion-icon">&#10003;</div>
            <h1>Great Job!</h1>
            <p className="completion-article-title">{article.title}</p>
            <p className="completion-message">
              You completed all 4 learning layers in {formatElapsedTime(elapsedSeconds)}.
            </p>
            {selectedStudent && (
              <p className="completion-meta">Saved for {selectedStudent.fullName}</p>
            )}
            {submissionState.savedId && (
              <p className="completion-meta">Submission #{submissionState.savedId} saved locally.</p>
            )}
            <div className="final-score-card">
              <span className="final-score-label">Objective Score</span>
              <strong className="final-score-value">{overallScore} / {overallTotal}</strong>
            </div>
            <button className="primary-btn" onClick={onGoHome}>Back to Home</button>
          </div>

          <div className="completion-summary">
            <section className="glass-panel completion-panel">
              <h3 className="completion-panel-title">Summary</h3>
              <div className="final-results-grid">
                <div className="final-results-stat">
                  <span>Read &amp; Spot</span>
                  <strong>{readSpotScore} / {readSpotTotal}</strong>
                </div>
                <div className="final-results-stat">
                  <span>Quick Check</span>
                  <strong>{quickCheckScore} / {quickCheckEvaluation.length}</strong>
                </div>
                <div className="final-results-stat">
                  <span>Vocab Quiz</span>
                  <strong>{vocabQuizScore} / {article.vocabQuiz.length}</strong>
                </div>
              </div>
              
              <div className="completion-summary-grid">
                <div>
                  <h4>Read &amp; Spot</h4>
                  <p>{readSpotScore} / {readSpotTotal} keywords found</p>
                </div>
                <div>
                  <h4>Vocabulary Quiz</h4>
                  <p>{vocabQuizScore} / {article.vocabQuiz.length} correct</p>
                </div>
              </div>
            </section>

            <section className="glass-panel completion-panel">
              <h3 className="completion-panel-title">Quick Check Review</h3>
              {quickCheckEvaluation.length === 0 ? (
                <p>No Quick Check answers saved.</p>
              ) : (
                quickCheckEvaluation.map((evaluation, index) => {
                  const studentAnswer = savedSubmission?.quick_check_answers?.[index] || '';
                  const teacherOverride = teacherOverrides?.[index];
                  const effectiveStatus = teacherOverride?.status || evaluation.autoStatus;
                  const overrideKey = `${savedSubmission?.id}-${index}`;
                  const isAccepted = isAcceptedQuickCheckStatus(effectiveStatus);

                  return (
                    <div key={index} className={`quick-review-card ${isAccepted ? 'correct' : 'incorrect'}`}>
                      <p><strong>Q{index + 1}:</strong> {evaluation.question}</p>
                      <p><strong>Student:</strong> {studentAnswer || 'No answer'}</p>
                      <p><strong>Reference:</strong> {evaluation.referenceAnswer}</p>
                      <div className="review-status-row">
                        <span className={statusClass(evaluation.autoStatus)}>
                          Auto: {statusLabel(evaluation.autoStatus)}
                        </span>
                        <span className={statusClass(effectiveStatus)}>
                          Final: {statusLabel(effectiveStatus)}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </section>

            <section className="glass-panel completion-panel">
              <h3 className="completion-panel-title">Problem Solving</h3>
              <div className="completion-answer-row">
                <p><strong>Student solution:</strong></p>
                <div className="writing-preview">
                  {sessionData.useIt.sentence || 'No solution submitted.'}
                </div>
              </div>
            </section>

            <section className="glass-panel completion-panel">
              <h3 className="completion-panel-title">Teacher Controls</h3>
              <div className="history-auth-row">
                <input
                  type="password"
                  className="history-password-input"
                  value={teacherPassword}
                  onChange={(event) => setTeacherPassword(event.target.value)}
                  placeholder="Enter teacher password"
                />
                <button
                  className="card-start-btn"
                  onClick={handleTeacherUnlock}
                  disabled={!teacherPassword.trim()}
                >
                  {teacherUnlocked ? 'Unlocked' : 'Unlock'}
                </button>
              </div>
              <p className="completion-teacher-note">
                Unlock to change Quick Check results if a student answer is acceptable but phrased differently.
              </p>
              {teacherError && <p className="student-error">{teacherError}</p>}
            </section>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="layer-shell">
      <div className="layer-topbar">
        <button className="back-btn" onClick={onGoHome}>
          &#8592; Back to Home
        </button>
        <h2 className="topbar-title">{article.title}</h2>
        <div className="topbar-spacer" />
      </div>

      <div className="progress-bar">
        {LAYER_NAMES.map((name, idx) => {
          const step = idx + 1;
          let status = 'future';
          if (step < currentLayer) status = 'completed';
          if (step === currentLayer) status = 'current';

          return (
            <div key={step} className="progress-step-wrapper">
              {idx > 0 && <div className={`progress-connector ${step <= currentLayer ? 'active' : ''}`} />}
              <div className={`progress-step ${status}`}>
                {status === 'completed' ? '\u2713' : step}
              </div>
              <span className={`progress-label ${status}`}>{name}</span>
              <span className={`progress-time ${status}`}>{LAYER_TIMES[idx]}</span>
            </div>
          );
        })}
      </div>

      <div className="layer-content fade-in" key={currentLayer}>
        <div className="layer-header">
          <span className="layer-number">Layer {currentLayer} of 4 &middot; {LAYER_TIMES[currentLayer - 1]}</span>
          <h2 className="layer-name">{LAYER_NAMES[currentLayer - 1]}</h2>
          {selectedStudent && (
            <p className="layer-student">Student: {selectedStudent.fullName}</p>
          )}
        </div>
        {renderLayer()}
      </div>

      <div className="layer-footer">
        {submissionState.error && (
          <p className="submission-error">{submissionState.error}</p>
        )}
        <button
          className="primary-btn next-btn"
          onClick={currentLayer === 4 ? onFinish : onNext}
          disabled={submissionState.isSaving}
        >
          {currentLayer === 4
            ? submissionState.isSaving ? 'Saving...' : 'Finish'
            : 'Next Layer'} &#8594;
        </button>
      </div>
    </div>
  );
}

export default LayerShell;
