import { useMemo } from 'react';

function deterministicOrder(value) {
  return value
    .split('')
    .reduce((total, char, index) => total + char.charCodeAt(0) * (index + 1), 0);
}

function KeywordsFirstLayer({
  article,
  matched = {},
  selectedWord = null,
  selectedMeaning = null,
  onKeywordsChange,
}) {
  const words = article.vocabulary;

  const shuffledMeanings = useMemo(() => {
    return [...words]
      .map(w => ({ word: w.word, meaning: w.meaning }))
      .sort((left, right) => {
        const leftScore = deterministicOrder(`${article.id}-${left.word}-${left.meaning}`);
        const rightScore = deterministicOrder(`${article.id}-${right.word}-${right.meaning}`);
        return leftScore - rightScore;
      });
  }, [article.id, words]);

  const allMatched = Object.keys(matched).length === words.length;
  const assignedWordForMeaning = (meaning) => Object.keys(matched).find((word) => matched[word] === meaning) ?? null;

  const updateKeywordsState = (updates) => {
    onKeywordsChange?.({
      matched,
      selectedWord,
      selectedMeaning,
      ...updates,
    });
  };

  const handleWordClick = (word) => {
    updateKeywordsState({
      selectedWord: word,
    });
  };

  const handleMeaningClick = (meaning) => {
    updateKeywordsState({
      selectedMeaning: meaning,
    });

    if (selectedWord) {
      const nextMatched = { ...matched };
      const previouslyAssignedWord = assignedWordForMeaning(meaning);

      if (previouslyAssignedWord && previouslyAssignedWord !== selectedWord) {
        delete nextMatched[previouslyAssignedWord];
      }

      nextMatched[selectedWord] = meaning;

      updateKeywordsState({
        matched: nextMatched,
        selectedWord: null,
        selectedMeaning: null,
      });
    }
  };

  return (
    <div className="keywords-layer">
      <div className="glass-panel">
        <p className="layer-instruction">
          Match each keyword with its meaning. Tap a word, then tap the meaning you want to assign to it.
        </p>

        {allMatched && (
          <div className="match-success">
            All keywords assigned. Review your matches, then continue to the next layer.
          </div>
        )}

        {!allMatched && (
          <div className="check-progress">
            {Object.keys(matched).length} / {words.length} matches assigned
          </div>
        )}

        <div className="match-game">
          <div className="match-column">
            <h4 className="match-column-title">Keywords</h4>
            {words.map((w) => {
              const assignedMeaning = matched[w.word];
              const isMatched = !!assignedMeaning;
              const isSelected = selectedWord === w.word;

              let cls = 'match-item match-word';
              if (isMatched) cls += ' matched';
              if (isSelected) cls += ' selected';

              return (
                <button key={w.word} className={cls} onClick={() => handleWordClick(w.word)}>
                  <div className="match-word-row">
                    <span>
                      <strong>{w.word}</strong>
                      <span className="match-pos">({w.pos})</span>
                    </span>
                    {isSelected && <span className="match-pill">Selected</span>}
                  </div>
                  {assignedMeaning && (
                    <div className="match-assignment">
                      Chosen meaning: {assignedMeaning}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="match-column">
            <h4 className="match-column-title">Meanings</h4>
            {shuffledMeanings.map((m) => {
              const assignedWord = assignedWordForMeaning(m.meaning);
              const isMatched = !!assignedWord;
              const isSelected = selectedMeaning === m.meaning;

              let cls = 'match-item match-meaning';
              if (isMatched) cls += ' matched';
              if (isSelected) cls += ' selected';

              return (
                <button key={m.word} className={cls} onClick={() => handleMeaningClick(m.meaning)}>
                  <div className="match-meaning-row">
                    <span>{m.meaning}</span>
                    {isSelected && <span className="match-pill">Selected</span>}
                  </div>
                  {assignedWord && (
                    <div className="match-assignment">
                      Assigned to: {assignedWord}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default KeywordsFirstLayer;
