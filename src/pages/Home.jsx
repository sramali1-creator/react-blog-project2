import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const FEATURES = [
  { icon: '📰', title: '100 Stories', text: 'Browse a full feed of posts, each with a quick preview so you can find what interests you.' },
  { icon: '👤', title: 'Meet the Authors', text: 'Every post shows who wrote it — name, username, company and website.' },
  { icon: '💬', title: 'Join the Discussion', text: 'Log in to comment. Your username is attached automatically, no typing needed.' },
];

const STEPS = [
  { n: '1', title: 'Explore', text: 'Open the blog and pick any post that catches your eye.' },
  { n: '2', title: 'Log in', text: 'Sign in with your account to unlock commenting.' },
  { n: '3', title: 'Share', text: 'Leave your thoughts and read what others are saying.' },
];

function Home() {
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="landing">
      <section className="landing-hero">
        <div className="hero-text">
          <span className="eyebrow">A community blog built with React</span>
          <h1>
            Read. Think. <span className="accent">Talk back.</span>
          </h1>
          <p>
            React Blog is a place to discover short reads from different authors and
            join the conversation right underneath every post.
          </p>
          <div className="hero-actions">
            <Link to="/posts" className="btn btn-lg">Explore Blog</Link>
            {isAuthenticated ? (
              <Link to="/profile" className="btn btn-lg btn-outline-light">
                Signed in as {user.username}
              </Link>
            ) : (
              <Link to="/login" className="btn btn-lg btn-outline-light">Login</Link>
            )}
          </div>
        </div>

        <div className="hero-preview" aria-hidden="true">
          <div className="preview-card">
            <div className="preview-line w80" />
            <div className="preview-line w60" />
            <div className="preview-line w90" />
            <div className="preview-comment">
              <span className="avatar">R</span>
              <div>
                <div className="preview-line w50" />
                <div className="preview-line w70" />
              </div>
            </div>
          </div>
          <div className="preview-card small">
            <span className="avatar">D</span>
            <div className="preview-line w60" />
          </div>
        </div>
      </section>

      <section className="features">
        {FEATURES.map((f) => (
          <article key={f.title} className="feature-card">
            <div className="feature-icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </article>
        ))}
      </section>

      <section className="steps">
        <h2>How it works</h2>
        <div className="steps-grid">
          {STEPS.map((s) => (
            <div key={s.n} className="step">
              <span className="step-num">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <h2>{isAuthenticated ? `Welcome back, ${user.username}!` : 'Ready to join the conversation?'}</h2>
        <p>
          {isAuthenticated
            ? 'Pick up where you left off and leave a comment on your next read.'
            : 'Log in to start commenting on posts.'}
        </p>
        <Link to={isAuthenticated ? '/posts' : '/login'} className="btn btn-lg btn-light">
          {isAuthenticated ? 'Go to Blog Posts' : 'Login Now'}
        </Link>
      </section>
    </div>
  );
}

export default Home;
