import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth, DEMO_USERS } from '../context/AuthContext.jsx';

function Login() {
  const { login, isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/posts';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');

  // Already logged in: offer to log out instead of showing the form.
  if (isAuthenticated) {
    return (
      <section className="auth-page">
        <div className="auth-card">
          <h1>You're already logged in</h1>
          <p className="auth-sub">Signed in as <strong>{user.username}</strong>.</p>
          <div className="auth-actions">
            <Link to="/posts" className="btn">Go to Blog Posts</Link>
            <button className="btn btn-outline" onClick={logout}>Logout</button>
          </div>
        </div>
      </section>
    );
  }

  const validate = () => {
    const e = {};
    if (!username.trim()) e.username = 'Username is required.';
    else if (username.trim().length < 2) e.username = 'Username must be at least 2 characters.';
    else if (!/^[a-zA-Z0-9_]+$/.test(username.trim()))
      e.username = 'Only letters, numbers and underscores are allowed.';

    if (!password) e.password = 'Password is required.';
    else if (password.length < 6) e.password = 'Password must be at least 6 characters.';
    return e;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setAuthError('');
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const result = login(username, password);
    if (!result.ok) {
      setAuthError(result.error);
      return;
    }
    navigate(redirectTo, { replace: true });
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <h1>Welcome back</h1>
        <p className="auth-sub">Log in to join the conversation and leave comments.</p>

        {location.state?.from && (
          <div className="info-box">Please log in to view that page.</div>
        )}

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="e.g. rk"
            className={errors.username ? 'invalid' : ''}
          />
          {errors.username && <span className="field-error">{errors.username}</span>}

          <label htmlFor="password">Password</label>
          <div className="password-wrap">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={errors.password ? 'invalid' : ''}
            />
            <button
              type="button"
              className="toggle-pw"
              onClick={() => setShowPassword((s) => !s)}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          {errors.password && <span className="field-error">{errors.password}</span>}

          {authError && <div className="error-box">{authError}</div>}

          <button type="submit" className="btn btn-block">Log In</button>
        </form>

        <div className="demo-creds">
          <p><strong>Demo accounts</strong></p>
          {DEMO_USERS.map((u) => (
            <p key={u.username}>
              <code>{u.username}</code> / <code>{u.password}</code>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Login;
