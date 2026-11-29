import { Link, useLocation } from 'react-router-dom';

// Shown in place of the comment box when nobody is logged in.
function LoginPrompt() {
  const location = useLocation();
  return (
    <div className="login-prompt">
      <span className="lock" aria-hidden="true">🔒</span>
      <div>
        <h3>Want to join the conversation?</h3>
        <p>You need to be logged in to leave a comment.</p>
      </div>
      <Link to="/login" state={{ from: location.pathname }} className="btn">
        Log in to comment
      </Link>
    </div>
  );
}

export default LoginPrompt;
