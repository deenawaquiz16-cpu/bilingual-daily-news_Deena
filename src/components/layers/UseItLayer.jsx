import { useMemo } from 'react';

function UseItLayer({
  article,
  sentence = '',
  applicationAnswer = '',
  onSentenceChange,
  onApplicationAnswerChange,
}) {
  // Check which keywords are used in the primary response
  const usageStats = useMemo(() => {
    const text = (sentence || '').toLowerCase();
    return article.vocabulary.map(v => ({
      word: v.word,
      used: text.includes(v.word.toLowerCase())
    }));
  }, [sentence, article.vocabulary]);

  const wordsUsedCount = usageStats.filter(s => s.used).length;
  const targetCount = 3;

  // Generate a secondary application question based on the theme if one doesn't exist
  const applicationPrompt = article.applicationPrompt || `Imagine you are a leader in your community. How would you apply the lessons from this article to improve life for your neighbors?`;

  return (
    <div className="useit-layer">
      {/* Challenge 1 */}
      <div className="glass-panel">
        <div className="challenge-header-row">
          <h3 className="useit-section-title">Challenge 1: Problem Solving</h3>
          <div className="vocab-integration-badge">
            Vocab: {wordsUsedCount} / {targetCount}
          </div>
        </div>
        
        <p className="layer-instruction">
          Respond to the challenge below using at least <strong>{targetCount} keywords</strong> from the text.
        </p>
        
        <div className="problem-card">
          <p className="problem-prompt"><strong>The Challenge:</strong> {article.shortResponse}</p>
        </div>

        <div className="keyword-mini-bank">
          {usageStats.map((s, i) => (
            <span key={i} className={`mini-chip ${s.used ? 'used' : 'unused'}`}>
              {s.word}
            </span>
          ))}
        </div>

        <textarea
          className="response-area"
          placeholder="Type your response here. Remember to include keywords..."
          value={sentence}
          onChange={(e) => onSentenceChange?.(e.target.value)}
          rows={6}
          style={{ marginTop: '1rem' }}
        />
        
        {wordsUsedCount >= targetCount && (
          <p className="target-reached-msg">✅ Vocabulary target reached!</p>
        )}
      </div>

      {/* Challenge 2 */}
      <div className="glass-panel">
        <h3 className="useit-section-title">Challenge 2: Critical Application</h3>
        <p className="layer-instruction">
          Think deeper. How does this topic apply to the real world or your own life?
        </p>
        
        <div className="problem-card secondary">
          <p className="problem-prompt">{applicationPrompt}</p>
        </div>

        <textarea
          className="response-area"
          placeholder="Explain your thinking here..."
          value={applicationAnswer}
          onChange={(e) => onApplicationAnswerChange?.(e.target.value)}
          rows={6}
          style={{ marginTop: '1rem' }}
        />
      </div>
    </div>
  );
}

export default UseItLayer;
