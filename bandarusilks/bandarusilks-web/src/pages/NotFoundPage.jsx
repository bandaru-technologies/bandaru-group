import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <h1 className="text-4xl font-bold text-[#065f46]">404</h1>
      <p className="mt-2 text-gray-600">Page not found.</p>
      <Link to="/" className="mt-6 inline-block rounded-full bg-[#065f46] px-6 py-2 text-white">
        Back to Home
      </Link>
    </div>
  );
}
