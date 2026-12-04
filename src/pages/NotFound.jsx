import { Link } from 'react-router-dom';
import { FiCompass, FiHome, FiArrowRight } from 'react-icons/fi';
import './NotFound.css';

export default function NotFound() {
  return (
    <div className="not-found-page">
      <div className="container text-center">
        <div className="not-found-card glass-panel">
          <div className="not-found-code">404</div>
          <h1 className="not-found-title">Page Not Found</h1>
          <p className="not-found-sub">
            The page or career trajectory you're searching for does not exist or has moved. Let's get you back on track.
          </p>

          <div className="not-found-actions">
            <Link to="/" className="btn btn-primary btn-lg">
              <FiHome />
              <span>Back to Home</span>
            </Link>
            <Link to="/explorer" className="btn btn-secondary btn-lg">
              <FiCompass />
              <span>Explore All Careers</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
