import { articles, AGE_GROUPS, TOPIC_CATEGORIES } from '../data/articles';

function formatGradeLabel(grade) {
  const normalizedGrade = grade?.trim();

  if (!normalizedGrade) {
    return 'Not set';
  }

  if (!/\d/.test(normalizedGrade)) {
    return normalizedGrade;
  }

  return normalizedGrade.toLowerCase().startsWith('grade ')
    ? normalizedGrade
    : `Grade ${normalizedGrade}`;
}

function HomePage({
  onOpenHistory,
  onSelectArticle,
  filters,
  onFilterChange,
  students,
  selectedStudent,
  selectedStudentId,
  studentsLoading,
  studentsError,
  onSelectStudent,
}) {
  const topicCategoryNames = Object.keys(TOPIC_CATEGORIES);

  const filteredArticles = articles.filter(article => {
    const ageMatch = filters.ageGroup === 'all' || article.ageGroup === filters.ageGroup;
    const topicMatch = filters.topicCategory === 'all' ||
      article.topic === filters.topicCategory ||
      (TOPIC_CATEGORIES[filters.topicCategory] && TOPIC_CATEGORIES[filters.topicCategory].includes(article.topic));
    return ageMatch && topicMatch;
  });

  return (
    <div className="home-container">
      <header className="home-header">
        <div className="home-header-actions">
          <button className="history-home-btn" onClick={onOpenHistory}>
            History
          </button>
        </div>
        <h1 className="home-title">Bilingual Daily News</h1>
        <p className="home-subtitle">Build Core Knowledge in English</p>
        <p className="home-credit">Created by T. Deena</p>
        <p className="home-desc">Choose a topic you missed — read, learn key words, and check your understanding in 4 layers.</p>
        <p className="home-date">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </header>

      <section className="filter-section">
        <div className="student-strip">
          <div className="student-field">
            <label className="student-label" htmlFor="student-select">Student</label>
            <select
              id="student-select"
              className="student-select"
              value={selectedStudentId}
              onChange={(event) => onSelectStudent(event.target.value)}
              disabled={studentsLoading || students.length === 0}
            >
              {studentsLoading && <option>Loading students...</option>}
              {!studentsLoading && students.length === 0 && <option>No students found</option>}
              {!studentsLoading && students.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.fullName}
                </option>
              ))}
            </select>
          </div>

          <div className="student-field student-readonly">
            <span className="student-label">Grade</span>
            <span className="student-value">{formatGradeLabel(selectedStudent?.grade ?? '')}</span>
          </div>

          {selectedStudent && (
            <div className="student-field student-readonly">
              <span className="student-label">Auto Filter</span>
              <span className="student-value">
                {AGE_GROUPS.find((group) => group.id === filters.ageGroup)?.label ?? 'All Ages'}
              </span>
            </div>
          )}
        </div>

        {studentsError && (
          <p className="student-error">{studentsError}</p>
        )}

        <div className="filter-group">
          <span className="filter-label">Age Group</span>
          <div className="filter-chips">
            <button
              className={`filter-chip ${filters.ageGroup === 'all' ? 'active' : ''}`}
              onClick={() => onFilterChange({ ...filters, ageGroup: 'all' })}
            >
              All Ages
            </button>
            {AGE_GROUPS.map(group => (
              <button
                key={group.id}
                className={`filter-chip ${filters.ageGroup === group.id ? 'active' : ''}`}
                onClick={() => onFilterChange({ ...filters, ageGroup: group.id })}
              >
                {group.label} <span className="chip-ages">({group.ages})</span>
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <span className="filter-label">Topic</span>
          <div className="filter-chips">
            <button
              className={`filter-chip ${filters.topicCategory === 'all' ? 'active' : ''}`}
              onClick={() => onFilterChange({ ...filters, topicCategory: 'all' })}
            >
              All Topics
            </button>
            {topicCategoryNames.map(cat => (
              <button
                key={cat}
                className={`filter-chip ${filters.topicCategory === cat ? 'active' : ''}`}
                onClick={() => onFilterChange({ ...filters, topicCategory: cat })}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="article-grid">
        {filteredArticles.length === 0 && (
          <div className="no-results">
            <p>No articles match your filters. Try changing the age group or topic.</p>
          </div>
        )}
        {filteredArticles.map(article => (
          <div key={article.id} className="article-card">
            <div className="card-badges">
              <span className="topic-badge">{article.topic}</span>
              <span className="level-badge">{article.level}</span>
            </div>
            <h3 className="card-title">{article.title}</h3>
            <p className="card-excerpt">{article.content.split('\n\n')[0].slice(0, 180)}...</p>
            <div className="card-meta">
              <span className="card-vocab">{article.vocabulary.length} words</span>
              <span className="card-layers">4 layers</span>
            </div>
            <button className="card-start-btn" onClick={() => onSelectArticle(article.id)}>
              Start Learning
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}

export default HomePage;
