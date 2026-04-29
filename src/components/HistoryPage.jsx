import { useState } from 'react';
import { articles } from '../data/articles';

const SUBMISSIONS_ENDPOINT = '/api/submissions';

function formatDateTime(value) {
  if (!value) {
    return 'Unknown time';
  }

  return new Date(value).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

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

function HistoryPage({ onGoHome }) {
  const [password, setPassword] = useState('');
  const [history, setHistory] = useState([]);
  const [databasePath, setDatabasePath] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState('');
  const [savingOverrideKey, setSavingOverrideKey] = useState('');

  const loadHistory = async () => {
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch(SUBMISSIONS_ENDPOINT, {
        headers: {
          'x-history-password': password,
        },
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error || 'Unable to load submission history.');
      }

      setHistory(Array.isArray(payload.submissions) ? payload.submissions : []);
      setDatabasePath(payload.databasePath ?? '');
      setIsUnlocked(true);
    } catch (requestError) {
      setError(requestError.message || 'Unable to load submission history.');
      setIsUnlocked(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOverrideChange = async (submissionId, questionIndex, status) => {
    const overrideKey = `${submissionId}-${questionIndex}`;
    setSavingOverrideKey(overrideKey);
    setError('');

    try {
      const response = await fetch(SUBMISSIONS_ENDPOINT, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-history-password': password,
        },
        body: JSON.stringify({
          submissionId,
          questionIndex,
          status,
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error || 'Unable to save teacher override.');
      }

      setHistory((currentHistory) => currentHistory.map((item) => (
        item.id === submissionId ? payload.submission : item
      )));
    } catch (requestError) {
      setError(requestError.message || 'Unable to save teacher override.');
    } finally {
      setSavingOverrideKey('');
    }
  };

  return (
    <div className="history-page">
      <header className="home-header">
        <div className="home-header-actions">
          <button className="history-home-btn" onClick={onGoHome}>
            &larr; Back to Home
          </button>
        </div>
        <h1 className="home-title">Submission History</h1>
        <p className="home-subtitle">Review saved work from any device on this domain.</p>
        {databasePath && <p className="history-db-path">Local DB: {databasePath}</p>}
      </header>

      <section className="history-auth">
        <label className="student-label" htmlFor="history-password">History Password</label>
        <div className="history-auth-row">
          <input
            id="history-password"
            type="password"
            className="history-password-input"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter password"
          />
          <button className="card-start-btn" onClick={loadHistory} disabled={isLoading || !password.trim()}>
            {isLoading ? 'Loading...' : isUnlocked ? 'Refresh' : 'Unlock'}
          </button>
        </div>
        {error && <p className="student-error">{error}</p>}
      </section>

      {isUnlocked && (
        <section className="history-list">
          {history.length === 0 ? (
            <div className="no-results">
              <p>No submissions saved yet.</p>
            </div>
          ) : (
            history.map((submission) => {
              const article = articles.find((item) => item.id === submission.article_id) ?? null;
              const readSpotScore = Object.keys(submission.spotted_keywords || {}).length;
              const readSpotTotal = article?.vocabulary.length ?? 0;
              const keywordMatchCount = article
                ? article.vocabulary.reduce((total, item) => (
                    normalizeText(submission.keywords_matched?.[item.word]) === normalizeText(item.meaning) ? total + 1 : total
                  ), 0)
                : 0;
              const quickCheckEvaluation = submission.metadata?.quickCheckEvaluation || [];
              const quickCheckScore = quickCheckEvaluation.reduce((total, evaluation, index) => {
                const teacherOverride = submission.metadata?.teacherOverrides?.[index];
                const effectiveStatus = teacherOverride?.status || evaluation.autoStatus;
                return isAcceptedQuickCheckStatus(effectiveStatus) ? total + 1 : total;
              }, 0);
              const useItScore = submission.use_it_correct_count || 0;
              const overallTotal = (article?.vocabulary.length ?? 0) * 2 + quickCheckEvaluation.length + (article?.vocabQuiz.length ?? 0);
              const overallScore = readSpotScore + keywordMatchCount + quickCheckScore + useItScore;

              return (
                <article key={submission.id} className="history-card">
                  <div className="history-card-header">
                    <div>
                      <h3 className="history-card-title">
                        {submission.student_name || 'Unknown student'} · {submission.article_title}
                      </h3>
                      <p className="history-card-meta">
                        {formatDateTime(submission.submitted_at)} · {submission.student_grade || 'No grade'} · {submission.article_level} · {formatElapsedTime(submission.metadata?.elapsedSeconds)}
                      </p>
                    </div>
                    <span className="history-score">
                      {overallScore} / {overallTotal}
                    </span>
                  </div>

                  <div className="history-card-grid">
                    <div>
                      <h4>Keyword Sentence</h4>
                      <p>{submission.use_it_sentence || 'No sentence submitted.'}</p>
                    </div>
                    <div>
                      <h4>Keywords Spotted</h4>
                      <p>{Object.keys(submission.spotted_keywords || {}).join(', ') || 'None recorded'}</p>
                    </div>
                  </div>

                  <div className="final-results-grid history-results-grid">
                    <div className="final-results-stat">
                      <span>Read &amp; Spot</span>
                      <strong>{readSpotScore} / {readSpotTotal}</strong>
                    </div>
                    <div className="final-results-stat">
                      <span>Keywords</span>
                      <strong>{keywordMatchCount} / {(article?.vocabulary.length ?? 0)}</strong>
                    </div>
                    <div className="final-results-stat">
                      <span>Quick Check</span>
                      <strong>{quickCheckScore} / {quickCheckEvaluation.length}</strong>
                    </div>
                    <div className="final-results-stat">
                      <span>Use It</span>
                      <strong>{useItScore} / {(article?.vocabQuiz.length ?? 0)}</strong>
                    </div>
                  </div>

                  <div className="history-results-layout">
                    <section className="history-results-section">
                      <h4>Read &amp; Spot</h4>
                      {article ? article.vocabulary.map((item) => {
                        const found = !!submission.spotted_keywords?.[item.word.toLowerCase()];

                        return (
                          <div key={item.word} className={`result-row ${found ? 'correct' : 'incorrect'}`}>
                            <p><strong>{item.word}</strong></p>
                            <p>{found ? 'Marked by student' : 'Not marked by student'}</p>
                          </div>
                        );
                      }) : <p>Article details unavailable.</p>}
                    </section>

                    <section className="history-results-section">
                      <h4>Keywords &amp; Meanings</h4>
                      {article ? article.vocabulary.map((item) => {
                        const studentMeaning = submission.keywords_matched?.[item.word] || 'No meaning selected';
                        const isCorrect = normalizeText(studentMeaning) === normalizeText(item.meaning);

                        return (
                          <div key={item.word} className={`result-row ${isCorrect ? 'correct' : 'incorrect'}`}>
                            <p><strong>{item.word} Student:</strong> {studentMeaning}</p>
                            <p><strong>{item.word} Correct:</strong> {item.meaning}</p>
                          </div>
                        );
                      }) : <p>Article details unavailable.</p>}
                    </section>

                    <section className="history-results-section">
                      <h4>Quick Check</h4>
                      {quickCheckEvaluation.length === 0 ? (
                        <p>No written answers.</p>
                      ) : (
                        quickCheckEvaluation.map((evaluation, index) => {
                          const answer = submission.quick_check_answers?.[index] || '';
                          const teacherOverride = submission.metadata?.teacherOverrides?.[index];
                          const effectiveStatus = teacherOverride?.status || evaluation.autoStatus;
                          const overrideKey = `${submission.id}-${index}`;
                          const isAccepted = isAcceptedQuickCheckStatus(effectiveStatus);

                          return (
                            <div key={index} className={`quick-review-card ${isAccepted ? 'correct' : 'incorrect'}`}>
                              <p><strong>Q{index + 1}:</strong> {evaluation.question}</p>
                              <p><strong>Student:</strong> {answer || 'No answer'}</p>
                              <p><strong>Reference:</strong> {evaluation.referenceAnswer}</p>
                              <p><strong>Matched Ideas:</strong> {evaluation.matchedKeyPoints?.join(', ') || 'None'}</p>
                              <div className="review-status-row">
                                <span className={statusClass(evaluation.autoStatus)}>
                                  Auto: {statusLabel(evaluation.autoStatus)}
                                </span>
                                <span className={statusClass(effectiveStatus)}>
                                  Final: {statusLabel(effectiveStatus)}
                                </span>
                              </div>
                              <label className="teacher-override-label">
                                Teacher Override
                                <select
                                  className="teacher-override-select"
                                  value={teacherOverride?.status || 'reset'}
                                  onChange={(event) => handleOverrideChange(submission.id, index, event.target.value)}
                                  disabled={savingOverrideKey === overrideKey}
                                >
                                  <option value="reset">Use Auto Result</option>
                                  <option value="strong_match">Mark Strong Match</option>
                                  <option value="partial_match">Mark Partial Match</option>
                                  <option value="needs_revision">Mark Needs Revision</option>
                                </select>
                              </label>
                            </div>
                          );
                        })
                      )}
                    </section>

                    <section className="history-results-section">
                      <h4>Use It</h4>
                      {article ? article.vocabQuiz.map((item, index) => {
                        const studentAnswer = submission.use_it_answers?.[index] || 'No answer';
                        const isCorrect = normalizeText(studentAnswer) === normalizeText(item.answer);

                        return (
                          <div key={index} className={`result-row ${isCorrect ? 'correct' : 'incorrect'}`}>
                            <p><strong>Blank {index + 1} Student:</strong> {studentAnswer}</p>
                            <p><strong>Blank {index + 1} Correct:</strong> {item.answer}</p>
                          </div>
                        );
                      }) : <p>Article details unavailable.</p>}
                    </section>
                  </div>
                </article>
              );
            })
          )}
        </section>
      )}
    </div>
  );
}

export default HistoryPage;
