import { Link } from 'react-router-dom';
import PageHead from '../components/layout/PageHead';

export default function NotFound() {
  return (
    <PageHead title="This page is not here" text="The address may have changed. Start from the home page, or write to us and we will help you find it.">
      <Link to="/" className="btn-iris">
        Home page
      </Link>
      <Link to="/contact" className="btn-soft">
        Write to us
      </Link>
    </PageHead>
  );
}
