export const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'because', 'but', 'by', 'called',
  'can', 'do', 'does', 'for', 'from', 'has', 'have', 'how', 'if', 'in', 'into',
  'is', 'it', 'its', 'of', 'on', 'or', 'so', 'that', 'the', 'their', 'them',
  'there', 'these', 'they', 'this', 'to', 'up', 'uses', 'using', 'was', 'what',
  'when', 'where', 'which', 'who', 'why', 'with', 'your',
]);

export function normalizeText(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .replace(/\s+/g, ' ');
}

export function getMeaningfulTokens(value) {
  return normalizeText(value)
    .split(' ')
    .filter((token) => token.length > 2 && !STOP_WORDS.has(token));
}

export function evaluateQuickCheck(answers, items) {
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
