import { useState, useEffect } from 'react';
import { articles } from './data/articles';
import './index.css';

function App() {
  const [activeArticleId, setActiveArticleId] = useState(articles[0].id);
  const [timerVisible, setTimerVisible] = useState(true);
  
  const activeArticle = articles.find(a => a.id === activeArticleId);

  return (
    <div className="layout-container">
      <aside className="sidebar">
        <div className="logo">
          <h2>📰 News ESL</h2>
          <p>Breaking News Learner</p>
        </div>
        <nav className="article-nav">
          {articles.map(article => (
            <button 
              key={article.id}
              className={`nav-btn ${activeArticleId === article.id ? 'active' : ''}`}
              onClick={() => setActiveArticleId(article.id)}
            >
              <span className="nav-topic">{article.topic}</span>
              <span className="nav-title">{article.title}</span>
            </button>
          ))}
        </nav>
      </aside>
      
      <main className="main-content">
        <header className="content-header">
          <div className="header-meta">
            <span className="level-badge">{activeArticle.level}</span>
            <span className="topic-badge">{activeArticle.topic}</span>
          </div>
          <button className="timer-toggle-btn" onClick={() => setTimerVisible(!timerVisible)}>
            {timerVisible ? 'Hide Timer' : 'Show Timer'}
          </button>
        </header>

        <ArticleViewer article={activeArticle} timerVisible={timerVisible} />
      </main>
    </div>
  );
}

function ArticleViewer({ article, timerVisible }) {
  const [timeLeft, setTimeLeft] = useState(article.suggestedTimer);
  const [timerRunning, setTimerRunning] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);
  
  // Reset state when article changes
  useEffect(() => {
    setTimeLeft(article.suggestedTimer);
    setTimerRunning(false);
    setShowAnswers(false);
  }, [article.id, article.suggestedTimer]);

  useEffect(() => {
    let interval = null;
    if (timerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [timerRunning, timeLeft]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return \`\${m}:\${s < 10 ? '0' : ''}\${s}\`;
  };

  return (
    <div className="article-container fade-in" key={article.id}>
      {timerVisible && (
        <div className="timer-panel glass-panel">
          <div className="timer-display">{formatTime(timeLeft)}</div>
          <p className="timer-sub">Suggested Reading Time: {formatTime(article.suggestedTimer)}</p>
          <div className="timer-controls">
            <button onClick={() => setTimerRunning(!timerRunning)}>
              {timerRunning ? 'Pause' : 'Start'}
            </button>
            <button className="outline" onClick={() => {
              setTimeLeft(article.suggestedTimer);
              setTimerRunning(false);
            }}>Reset</button>
          </div>
        </div>
      )}

      <article className="reading-passage glass-panel">
        <h1 className="article-title">{article.title}</h1>
        <div className="content-body">
          {article.content.split('\\n\\n').map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </article>

      <section className="vocabulary-section glass-panel">
        <h2>📚 Vocabulary List</h2>
        <div className="vocab-grid">
          {article.vocabulary.map((v, i) => (
            <div className="vocab-card" key={i}>
              <div className="vocab-word">
                <strong>{v.word}</strong> <span className="pos">({v.pos})</span>
              </div>
              <div className="vocab-meaning">{v.meaning}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="activities-section glass-panel">
        <h2>✏️ Follow-up Tasks</h2>
        
        <div className="activity-block">
          <h3>A. Comprehension</h3>
          <ul className="question-list">
            {article.comprehensionContent.map((q, i) => (
              <li key={i}>
                <p className="question-text"><strong>Q:</strong> {q.question}</p>
                {showAnswers && <p className="answer-text"><strong>A:</strong> {q.answer}</p>}
              </li>
            ))}
          </ul>
        </div>

        <div className="activity-block">
          <h3>B. Vocabulary Practice (Fill-in-the-blanks)</h3>
          <ul className="question-list">
            {article.vocabQuiz.map((q, i) => (
              <li key={i}>
                <p className="question-text">{i + 1}. {q.question}</p>
                {showAnswers && <p className="answer-text"><strong>Word:</strong> {q.answer}</p>}
              </li>
            ))}
          </ul>
        </div>

        <div className="activity-block">
          <h3>C. Short Response</h3>
          <p className="prompt-text">{article.shortResponse}</p>
          <textarea className="response-area" placeholder="Write your 1-2 sentence response here..." />
        </div>

        <div className="actions-footer">
          <button className="primary-btn" onClick={() => setShowAnswers(!showAnswers)}>
            {showAnswers ? 'Hide Answer Key' : 'Show Answer Key'}
          </button>
        </div>
      </section>
    </div>
  );
}

export default App;
