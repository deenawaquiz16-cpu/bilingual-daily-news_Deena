function VocabQuizLayer({
  article,
  answers = [],
  onAnswersChange,
}) {
  const handleChange = (idx, value) => {
    const next = [...answers];
    next[idx] = value;
    onAnswersChange?.(next);
  };

  return (
    <div className="vocab-quiz-layer">
      <div className="glass-panel">
        <h3 className="useit-section-title">Vocabulary Quiz</h3>
        <p className="layer-instruction">Use the keywords from the word bank to complete each sentence.</p>

        <div className="word-bank">
          <span className="word-bank-label">Word Bank:</span>
          {article.vocabKey.map((word, i) => (
            <span key={i} className="word-bank-item">{word}</span>
          ))}
        </div>

        <ol className="practice-list">
          {article.vocabQuiz.map((q, i) => {
            const parts = q.question.split('__________');
            
            return (
              <li key={i} className="practice-item">
                <p className="practice-sentence">
                  {parts[0]}
                  <input
                    type="text"
                    className="vocab-input"
                    value={answers[i] || ''}
                    onChange={(e) => handleChange(i, e.target.value)}
                    placeholder="___________"
                  />
                  {parts[1]}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

export default VocabQuizLayer;
