function ReadSpotLayer({ article, foundWords = {}, onFoundWordsChange }) {
  const keywords = article.vocabulary.map(v => v.word.toLowerCase());
  const allFound = Object.keys(foundWords).length === keywords.length;
  const markFoundWord = (word) => {
    const wordKey = word.toLowerCase();

    if (foundWords[wordKey]) {
      return;
    }

    onFoundWordsChange?.({ ...foundWords, [wordKey]: true });
  };

  // Highlight keywords in text — clicking them marks as "spotted"
  const renderHighlightedText = (text) => {
    // Build regex to find all keyword occurrences (case-insensitive)
    const pattern = new RegExp(
      `\\b(${article.vocabulary.map(v => v.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`,
      'gi'
    );

    return text.split('\n\n').map((paragraph, pIdx) => {
      const parts = [];
      let lastIndex = 0;
      let match;

      // Reset regex
      pattern.lastIndex = 0;

      while ((match = pattern.exec(paragraph)) !== null) {
        // Text before match
        if (match.index > lastIndex) {
          parts.push(paragraph.slice(lastIndex, match.index));
        }

        const word = match[0];
        const wordKey = word.toLowerCase();
        const isFound = foundWords[wordKey];

        parts.push(
          <span
            key={`${pIdx}-${match.index}`}
            className={`keyword-spot ${isFound ? 'spotted' : 'unspotted'}`}
            onClick={() => markFoundWord(word)}
          >
            {word}
          </span>
        );

        lastIndex = match.index + match[0].length;
      }

      // Remaining text
      if (lastIndex < paragraph.length) {
        parts.push(paragraph.slice(lastIndex));
      }

      return <p key={pIdx}>{parts}</p>;
    });
  };

  return (
    <div className="readspot-layer">
      <div className="glass-panel instruction-panel">
        <p className="layer-instruction">
          Read the article and <strong>tap each keyword</strong> when you find it. Find all {keywords.length} keywords to reveal their meanings!
        </p>

        <div className="spot-counter">
          <span className="spot-found">{Object.keys(foundWords).length}</span>
          <span className="spot-total"> / {keywords.length} keywords found</span>
          {allFound && <span className="spot-complete"> — All found!</span>}
        </div>
      </div>

      <div className="readspot-grid">
        <article className="reading-passage glass-panel">
          <h2 className="article-read-title">{article.title}</h2>
          <div className="content-body">
            {renderHighlightedText(article.content)}
          </div>
        </article>

        <aside className="definitions-panel glass-panel">
          <h3 className="definitions-title">Vocabulary Meanings</h3>
          <ul className="definitions-list">
            {article.vocabulary.map((v) => {
              const isFound = foundWords[v.word.toLowerCase()];
              return (
                <li key={v.word} className={`definition-item ${isFound ? 'revealed' : 'hidden'}`}>
                  <div className="definition-header">
                    <span className="definition-word">{v.word}</span>
                    {isFound && <span className="definition-pos">({v.pos})</span>}
                  </div>
                  <div className="definition-body">
                    {isFound ? v.meaning : 'Tap the word in the text to reveal...'}
                  </div>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </div>
  );
}

export default ReadSpotLayer;
