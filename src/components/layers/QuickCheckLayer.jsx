function QuickCheckLayer({
  article,
  userAnswers = {},
  onUserAnswersChange,
}) {
  const totalQuestions = article.comprehensionContent.length;
  const answeredCount = Object.values(userAnswers).filter((answer) => answer?.trim()).length;

  return (
    <div className="quickcheck-layer">
      <div className="glass-panel instruction-panel">
        <p className="layer-instruction">
          Answer these questions about the article. Explain your reasoning clearly based on what you just read.
        </p>
      </div>

      <div className="glass-panel">
        <div className="check-progress">
          {answeredCount} / {totalQuestions} answered
        </div>

        <ul className="check-list">
          {article.comprehensionContent.map((q, i) => (
            <li key={i} className="check-item">
              <p className="check-question"><strong>Q{i + 1}.</strong> {q.question}</p>
              <textarea
                className="check-input"
                placeholder="Type your answer here..."
                value={userAnswers[i] || ''}
                onChange={(e) => onUserAnswersChange?.({ ...userAnswers, [i]: e.target.value })}
                rows={2}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default QuickCheckLayer;
