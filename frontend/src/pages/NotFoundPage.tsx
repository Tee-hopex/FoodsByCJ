import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <p className="font-script text-gold text-2xl mb-2">Oops!</p>
      <h1 className="font-heading text-3xl md:text-4xl text-charcoal mb-4">Page not found</h1>
      <p className="text-charcoal/60 mb-8 max-w-md">
        The page you're looking for doesn't exist or has moved.
      </p>
      <Link to="/" className="btn-primary">
        Back to Home
      </Link>
    </div>
  );
}
