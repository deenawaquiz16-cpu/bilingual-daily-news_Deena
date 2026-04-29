import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { articles } from '../src/data/articles.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.resolve(__dirname, '../data');
const databasePath = path.join(dataDir, 'submissions.sqlite');

mkdirSync(dataDir, { recursive: true });

const db = new DatabaseSync(databasePath);

db.exec(`
  CREATE TABLE IF NOT EXISTS submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    submitted_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    student_id TEXT,
    student_name TEXT,
    student_grade TEXT,
    student_status TEXT,
    article_id INTEGER NOT NULL,
    article_title TEXT NOT NULL,
    article_topic TEXT,
    article_level TEXT,
    article_age_group TEXT,
    spotted_keywords_json TEXT NOT NULL,
    keywords_matched_json TEXT NOT NULL,
    quick_check_answers_json TEXT NOT NULL,
    quick_check_revealed_json TEXT NOT NULL,
    use_it_answers_json TEXT NOT NULL,
    use_it_checked INTEGER NOT NULL DEFAULT 0,
    use_it_correct_count INTEGER NOT NULL DEFAULT 0,
    use_it_sentence TEXT NOT NULL DEFAULT '',
    metadata_json TEXT NOT NULL
  )
`);

const insertSubmissionStatement = db.prepare(`
  INSERT INTO submissions (
    student_id,
    student_name,
    student_grade,
    student_status,
    article_id,
    article_title,
    article_topic,
    article_level,
    article_age_group,
    spotted_keywords_json,
    keywords_matched_json,
    quick_check_answers_json,
    quick_check_revealed_json,
    use_it_answers_json,
    use_it_checked,
    use_it_correct_count,
    use_it_sentence,
    metadata_json
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  RETURNING id, submitted_at
`);

const listSubmissionsStatement = db.prepare(`
  SELECT
    id,
    submitted_at,
    student_id,
    student_name,
    student_grade,
    article_id,
    article_title,
    article_topic,
    article_level,
    article_age_group,
    use_it_checked,
    use_it_correct_count
  FROM submissions
  ORDER BY id DESC
  LIMIT ?
`);

const listSubmissionDetailsStatement = db.prepare(`
  SELECT
    id,
    submitted_at,
    student_id,
    student_name,
    student_grade,
    student_status,
    article_id,
    article_title,
    article_topic,
    article_level,
    article_age_group,
    spotted_keywords_json,
    keywords_matched_json,
    quick_check_answers_json,
    quick_check_revealed_json,
    use_it_answers_json,
    use_it_checked,
    use_it_correct_count,
    use_it_sentence,
    metadata_json
  FROM submissions
  ORDER BY id DESC
  LIMIT ?
`);

const getSubmissionMetadataStatement = db.prepare(`
  SELECT metadata_json
  FROM submissions
  WHERE id = ?
`);

const updateSubmissionMetadataStatement = db.prepare(`
  UPDATE submissions
  SET metadata_json = ?
  WHERE id = ?
`);

const getSubmissionDetailsByIdStatement = db.prepare(`
  SELECT
    id,
    submitted_at,
    student_id,
    student_name,
    student_grade,
    student_status,
    article_id,
    article_title,
    article_topic,
    article_level,
    article_age_group,
    spotted_keywords_json,
    keywords_matched_json,
    quick_check_answers_json,
    quick_check_revealed_json,
    use_it_answers_json,
    use_it_checked,
    use_it_correct_count,
    use_it_sentence,
    metadata_json
  FROM submissions
  WHERE id = ?
`);

function stringify(value) {
  return JSON.stringify(value ?? {});
}

function parseJson(value, fallback) {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function normalizeText(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .replace(/\s+/g, ' ');
}

const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'because', 'but', 'by', 'called',
  'can', 'do', 'does', 'for', 'from', 'has', 'have', 'how', 'if', 'in', 'into',
  'is', 'it', 'its', 'of', 'on', 'or', 'so', 'that', 'the', 'their', 'them',
  'there', 'these', 'they', 'this', 'to', 'up', 'uses', 'using', 'was', 'what',
  'when', 'where', 'which', 'who', 'why', 'with', 'your',
]);

function getMeaningfulTokens(value) {
  return normalizeText(value)
    .split(' ')
    .filter((token) => token.length > 2 && !STOP_WORDS.has(token));
}

function evaluateQuickCheck(answers, items) {
  return items.map((item, index) => {
    const studentAnswer = answers[index] ?? '';
    const normalizedStudentAnswer = normalizeText(studentAnswer);
    const referenceAnswer = item.answer ?? '';
    const normalizedReferenceAnswer = normalizeText(referenceAnswer);
    const keyPoints = [...new Set(getMeaningfulTokens(referenceAnswer))];
    const matchedKeyPoints = keyPoints.filter((token) => normalizedStudentAnswer.includes(token));
    const matchRatio = keyPoints.length > 0 ? matchedKeyPoints.length / keyPoints.length : 0;

    let status = 'needs_revision';
    if (!normalizedStudentAnswer) {
      status = 'needs_revision';
    } else if (normalizedStudentAnswer === normalizedReferenceAnswer || matchRatio >= 0.75) {
      status = 'strong_match';
    } else if (matchedKeyPoints.length >= 1 || matchRatio >= 0.35) {
      status = 'partial_match';
    }

    return {
      question: item.question,
      referenceAnswer,
      keyPoints,
      matchedKeyPoints,
      matchRatio,
      autoStatus: status,
    };
  });
}

function resolveArticle(articleId) {
  return articles.find((article) => article.id === Number(articleId)) ?? null;
}

function computeUseItCorrectCount(articleId, answers) {
  const article = resolveArticle(articleId);
  const expectedAnswers = article?.vocabQuiz ?? [];
  const studentAnswers = Array.isArray(answers) ? answers : [];

  return expectedAnswers.reduce((total, item, index) => (
    normalizeText(studentAnswers[index]) === normalizeText(item.answer) ? total + 1 : total
  ), 0);
}

function inflateSubmissionRow(row) {
  const useItAnswers = parseJson(row.use_it_answers_json, []);
  const useItCorrectCount = computeUseItCorrectCount(row.article_id, useItAnswers);

  return {
    ...row,
    spotted_keywords: parseJson(row.spotted_keywords_json, {}),
    keywords_matched: parseJson(row.keywords_matched_json, {}),
    quick_check_answers: parseJson(row.quick_check_answers_json, {}),
    quick_check_revealed: parseJson(row.quick_check_revealed_json, {}),
    use_it_answers: useItAnswers,
    use_it_correct_count: useItCorrectCount,
    metadata: parseJson(row.metadata_json, {}),
  };
}

export function saveSubmission(payload) {
  const quickCheckEvaluation = evaluateQuickCheck(
    payload.responses.quickCheck?.userAnswers ?? {},
    payload.article.comprehensionContent ?? [],
  );

  const insertResult = insertSubmissionStatement.get(
    payload.student?.id ?? null,
    payload.student?.fullName ?? null,
    payload.student?.grade ?? null,
    payload.student?.status ?? null,
    payload.article.id,
    payload.article.title,
    payload.article.topic ?? null,
    payload.article.level ?? null,
    payload.article.ageGroup ?? null,
    stringify(payload.responses.readSpot?.foundWords),
    stringify(payload.responses.keywords?.matched),
    stringify(payload.responses.quickCheck?.userAnswers),
    stringify(payload.responses.quickCheck?.revealedAnswers),
    JSON.stringify(payload.responses.useIt?.answers ?? []),
    payload.responses.useIt?.checked ? 1 : 0,
    computeUseItCorrectCount(payload.article.id, payload.responses.useIt?.answers ?? []),
    payload.responses.useIt?.sentence ?? '',
    JSON.stringify({
      savedFrom: 'bilingual-daily-news',
      currentLayer: payload.currentLayer ?? 4,
      quickCheckEvaluation,
      teacherOverrides: {},
      ...payload.metadata,
    }),
  );

  return inflateSubmissionRow(getSubmissionDetailsByIdStatement.get(insertResult.id));
}

export function listSubmissions(limit = 50) {
  return listSubmissionsStatement.all(limit);
}

export function listSubmissionDetails(limit = 50) {
  return listSubmissionDetailsStatement.all(limit).map(inflateSubmissionRow);
}

export function updateQuickCheckOverride(submissionId, questionIndex, status, note = '') {
  const row = getSubmissionMetadataStatement.get(submissionId);

  if (!row) {
    throw new Error('Submission not found.');
  }

  const metadata = parseJson(row.metadata_json, {});
  const currentOverrides = metadata.teacherOverrides ?? {};
  const nextOverrides = { ...currentOverrides };

  if (status === 'reset') {
    delete nextOverrides[questionIndex];
  } else {
    nextOverrides[questionIndex] = {
      status,
      note,
      updatedAt: new Date().toISOString(),
    };
  }

  updateSubmissionMetadataStatement.run(
    JSON.stringify({
      ...metadata,
      teacherOverrides: nextOverrides,
    }),
    submissionId,
  );

  return inflateSubmissionRow(getSubmissionDetailsByIdStatement.get(submissionId));
}

export function getDatabasePath() {
  return databasePath;
}
