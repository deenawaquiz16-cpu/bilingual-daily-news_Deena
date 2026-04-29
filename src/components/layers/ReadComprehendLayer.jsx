import { useState, useRef, useEffect } from 'react';

function WordWithTooltip({ word, isKeyword }) {
  const [definition, setDefinition] = useState(null);
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const tooltipRef = useRef(null);

  const cleanWord = word.replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();

  const handleToggle = async (e) => {
    if (isKeyword || !cleanWord) return;
    
    e.stopPropagation();
    
    if (show) {
      setShow(false);
      return;
    }

    setShow(true);
    if (!definition) {
      setLoading(true);
      try {
        const resp = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${cleanWord}`);
        const data = await resp.json();
        
        if (Array.isArray(data) && data[0]) {
          // Collect all meanings across different parts of speech
          const allMeanings = data[0].meanings.map(m => ({
            pos: m.partOfSpeech,
            definition: m.definitions[0].definition,
            example: m.definitions[0].example
          }));
          
          setDefinition(allMeanings);
        } else {
          setDefinition([{ pos: 'n/a', definition: 'Definition not found.' }]);
        }
      } catch (err) {
        setDefinition([{ pos: 'err', definition: 'Could not load dictionary data.' }]);
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (tooltipRef.current && !tooltipRef.current.contains(e.target)) {
        setShow(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (isKeyword) {
    return <span className="keyword-highlight">{word}</span>;
  }

  return (
    <span className="word-wrapper" ref={tooltipRef}>
      <span 
        className={`clickable-word ${show ? 'active' : ''}`} 
        onClick={handleToggle}
      >
        {word}
      </span>
      {show && (
        <div className="word-popover">
          {loading ? (
            <span className="popover-loading">Searching Dictionary...</span>
          ) : (
            <div className="popover-content">
              <div className="popover-main-header">
                <strong>{cleanWord}</strong>
              </div>
              <div className="popover-scroll-area">
                {definition.map((m, i) => (
                  <div key={i} className="popover-meaning-block">
                    <div className="popover-header">
                      <span className="popover-pos">{m.pos}</span>
                    </div>
                    <div className="popover-body">{m.definition}</div>
                    {m.example && (
                      <div className="popover-example">"{m.example}"</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </span>
  );
}

function ReadComprehendLayer({ article }) {
  const renderTextWithTooltips = (text) => {
    const keywords = new Set(article.vocabulary.map(v => v.word.toLowerCase()));
    const seenKeywords = new Set();

    return text.split('\n\n').map((paragraph, pIdx) => {
      // Split by spaces but keep punctuation attached to words for display
      const tokens = paragraph.split(/(\s+)/);
      
      return (
        <p key={pIdx}>
          {tokens.map((token, tIdx) => {
            if (/\s+/.test(token)) return token;

            // Strip punctuation for keyword check
            const cleanToken = token.replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
            const isKeywordMatch = keywords.has(cleanToken) && !seenKeywords.has(cleanToken);
            
            if (isKeywordMatch) {
              seenKeywords.add(cleanToken);
            }

            return (
              <WordWithTooltip 
                key={tIdx} 
                word={token} 
                isKeyword={isKeywordMatch} 
              />
            );
          })}
        </p>
      );
    });
  };

  return (
    <div className="readcomprehend-layer">
      <div className="glass-panel instruction-panel">
        <p className="layer-instruction">
          Read the article. Tap <strong>any word</strong> to see its meaning, or refer to the <strong>vocabulary panel</strong> on the right for key terms.
        </p>
      </div>

      <div className="readcomprehend-grid">
        <article className="reading-passage glass-panel">
          <h2 className="article-read-title">{article.title}</h2>
          <div className="content-body">
            {renderTextWithTooltips(article.content)}
          </div>
        </article>

        <aside className="definitions-panel glass-panel">
          <h3 className="definitions-title">Vocabulary</h3>
          <ul className="definitions-list">
            {article.vocabulary.map((v) => (
              <li key={v.word} className="definition-item revealed">
                <div className="definition-header">
                  <span className="definition-word">{v.word} ({v.pos})</span>
                </div>
                <div className="definition-body">
                  {v.meaning}
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}

export default ReadComprehendLayer;
