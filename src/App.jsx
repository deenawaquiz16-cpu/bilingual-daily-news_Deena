import { useEffect, useState } from 'react';
import { articles } from './data/articles';
import HomePage from './components/HomePage';
import HistoryPage from './components/HistoryPage';
import LayerShell from './components/LayerShell';
import './index.css';

const STUDENTS_ENDPOINT = '/students.json';
const SUBMISSIONS_ENDPOINT = '/api/submissions';

function parseGradeValue(grade) {
  const match = grade?.match(/\d+/);
  return match ? Number.parseInt(match[0], 10) : null;
}

function mapGradeToAgeGroup(grade) {
  const normalizedGrade = grade?.trim().toLowerCase() ?? '';
  const gradeValue = parseGradeValue(normalizedGrade);

  if (normalizedGrade.includes('adult') || normalizedGrade.includes('university')) {
    return 'adult';
  }

  if (gradeValue === null) {
    return 'all';
  }

  if (gradeValue <= 4) {
    return 'elementary';
  }

  if (gradeValue <= 8) {
    return 'middle-school';
  }

  if (gradeValue <= 12) {
    return 'high-school';
  }

  return 'all';
}

function createSubmissionDraft(article) {
  return {
    startedAt: '',
    readSpot: {
      foundWords: {},
    },
    keywords: {
      matched: {},
      selectedWord: null,
      selectedMeaning: null,
      wrongPair: null,
    },
    quickCheck: {
      userAnswers: {},
    },
    useIt: {
      answers: article ? article.vocabQuiz.map(() => '') : [],
      checked: false,
      correctCount: 0,
      sentence: '',
      applicationAnswer: '',
    },
  };
}

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedArticleId, setSelectedArticleId] = useState(null);
  const [currentLayer, setCurrentLayer] = useState(1);
  const [filters, setFilters] = useState({ ageGroup: 'all', topicCategory: 'all' });
  const [students, setStudents] = useState([]);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [studentsLoading, setStudentsLoading] = useState(true);
  const [studentsError, setStudentsError] = useState('');
  const [submissionDraft, setSubmissionDraft] = useState(createSubmissionDraft(null));
  const [submissionState, setSubmissionState] = useState({
    isSaving: false,
    error: '',
    savedId: null,
    submittedAt: '',
    savedSubmission: null,
  });

  const selectedArticle = articles.find(a => a.id === selectedArticleId);
  const selectedStudent = students.find((student) => student.id === selectedStudentId) ?? null;

  useEffect(() => {
    let cancelled = false;

    async function loadStudents() {
      try {
        const response = await fetch(STUDENTS_ENDPOINT);

        if (!response.ok) {
          throw new Error(`Failed to load students: ${response.status}`);
        }

        const payload = await response.json();

        if (cancelled) {
          return;
        }

        const nextStudents = Array.isArray(payload) ? payload : [];
        const initialStudentId = nextStudents[0]?.id ?? '';

        setStudents(nextStudents);
        setSelectedStudentId(initialStudentId);
        setStudentsError('');

        if (initialStudentId) {
          const initialStudent = nextStudents.find((student) => student.id === initialStudentId);
          const nextAgeGroup = mapGradeToAgeGroup(initialStudent?.grade ?? '');

          setFilters((currentFilters) => ({
            ...currentFilters,
            ageGroup: nextAgeGroup,
          }));
        }
      } catch {
        if (!cancelled) {
          setStudents([]);
          setStudentsError('Student list unavailable');
        }
      } finally {
        if (!cancelled) {
          setStudentsLoading(false);
        }
      }
    }

    loadStudents();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleSelectStudent = (studentId) => {
    setSelectedStudentId(studentId);

    const student = students.find((entry) => entry.id === studentId);
    const nextAgeGroup = mapGradeToAgeGroup(student?.grade ?? '');

    setFilters((currentFilters) => ({
      ...currentFilters,
      ageGroup: nextAgeGroup,
    }));
  };

  const handleSelectArticle = (id) => {
    const article = articles.find((entry) => entry.id === id) ?? null;
    setSelectedArticleId(id);
    setSubmissionDraft({
      ...createSubmissionDraft(article),
      startedAt: new Date().toISOString(),
    });
    setSubmissionState({
      isSaving: false,
      error: '',
      savedId: null,
      submittedAt: '',
      savedSubmission: null,
    });
    setCurrentLayer(1);
    setCurrentView('layers');
  };

  const handleNext = () => {
    if (currentLayer <= 4) {
      setCurrentLayer(prev => prev + 1);
    }
  };

  const handleGoHome = () => {
    setCurrentView('home');
    setSelectedArticleId(null);
    setCurrentLayer(1);
    setSubmissionDraft(createSubmissionDraft(null));
    setSubmissionState({
      isSaving: false,
      error: '',
      savedId: null,
      submittedAt: '',
      savedSubmission: null,
    });
  };

  const handleOpenHistory = () => {
    setCurrentView('history');
  };

  const handleFinish = async () => {
    if (!selectedArticle) {
      return;
    }

    setSubmissionState((currentState) => ({
      ...currentState,
      isSaving: true,
      error: '',
    }));

    try {
      const response = await fetch(SUBMISSIONS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          student: selectedStudent,
          article: {
            id: selectedArticle.id,
            title: selectedArticle.title,
            topic: selectedArticle.topic,
            level: selectedArticle.level,
            ageGroup: selectedArticle.ageGroup,
            comprehensionContent: selectedArticle.comprehensionContent,
          },
          responses: submissionDraft,
          currentLayer,
          metadata: {
            startedAt: submissionDraft.startedAt,
            finishedAt: new Date().toISOString(),
            elapsedSeconds: submissionDraft.startedAt
              ? Math.max(1, Math.round((Date.now() - new Date(submissionDraft.startedAt).getTime()) / 1000))
              : null,
          },
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error || 'Unable to save submission.');
      }

      setSubmissionState({
        isSaving: false,
        error: '',
        savedId: payload.id,
        submittedAt: payload.submittedAt,
        savedSubmission: payload.submission ?? null,
      });
      setCurrentLayer((previousLayer) => previousLayer + 1);
    } catch (error) {
      setSubmissionState((currentState) => ({
        ...currentState,
        isSaving: false,
        error: error.message || 'Unable to save submission.',
      }));
    }
  };

  if (currentView === 'layers' && selectedArticle) {
    return (
      <LayerShell
        article={selectedArticle}
        currentLayer={currentLayer}
        onNext={handleNext}
        onFinish={handleFinish}
        onGoHome={handleGoHome}
        selectedStudent={selectedStudent}
        sessionData={submissionDraft}
        onSessionDataChange={setSubmissionDraft}
        submissionState={submissionState}
        setSubmissionState={setSubmissionState}
      />
    );
  }

  if (currentView === 'history') {
    return <HistoryPage onGoHome={handleGoHome} />;
  }

  return (
    <HomePage
      onOpenHistory={handleOpenHistory}
      onSelectArticle={handleSelectArticle}
      filters={filters}
      onFilterChange={setFilters}
      students={students}
      selectedStudent={selectedStudent}
      selectedStudentId={selectedStudentId}
      studentsLoading={studentsLoading}
      studentsError={studentsError}
      onSelectStudent={handleSelectStudent}
    />
  );
}

export default App;
