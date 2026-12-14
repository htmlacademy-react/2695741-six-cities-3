import { Link } from 'react-router-dom';
import { AppRoute } from '../../const';

function NotFoundPage() {
  return (
    <div className="page">
      <main className="page__main container">
        <h1>404 Not Found</h1>
        <Link to={AppRoute.Main}>Back to main page</Link>
      </main>
    </div>
  );
}

export default NotFoundPage;
