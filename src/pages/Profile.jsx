import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

// Protected page – only reachable when logged in (see ProtectedRoute).
function Profile() {
  const { user, logout } = useAuth();
  const since = new Date(user.loggedInAt).toLocaleString();

  return (
    <section className="auth-page">
      <div className="auth-card profile-card">
        <div className="avatar avatar-lg">{user.username[0].toUpperCase()}</div>
        <h1>Hi, {user.displayName}!</h1>
        <p className="auth-sub">Username: <strong>@{user.username}</strong></p>
        <p className="auth-sub">Logged in since {since}</p>
        <p>Any comment you post will be published under your username automatically.</p>
        <div className="auth-actions">
          <Link to="/posts" className="btn">Browse Posts</Link>
          <button className="btn btn-outline" onClick={logout}>Logout</button>
        </div>
      </div>
    </section>
  );
}

export default Profile;
