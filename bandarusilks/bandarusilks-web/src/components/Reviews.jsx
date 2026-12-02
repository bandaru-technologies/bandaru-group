import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { reviewApi } from '../api/client';
import { useAuth } from '../context/AuthContext';
import Stars from './Stars';

export default function Reviews({ slug, onSummary }) {
  const { token, isAuthenticated } = useAuth();
  const [data, setData] = useState({ average: 0, count: 0, reviews: [] });
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    reviewApi.list(slug).then((d) => { setData(d); onSummary?.(d); }).catch(() => {});
  }, [slug]); // eslint-disable-line react-hooks/exhaustive-deps

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const d = await reviewApi.submit(token, slug, rating, comment);
      setData(d);
      onSummary?.(d);
      setComment('');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="mt-16 border-t pt-10" id="reviews">
      <h2 className="font-serif text-2xl font-semibold text-gray-900">Customer reviews</h2>
      <p className="mt-1 text-sm text-gray-600">
        {data.count > 0 ? (
          <><Stars value={data.average} className="text-lg" /> {data.average} · {data.count} review{data.count > 1 ? 's' : ''}</>
        ) : 'No reviews yet — be the first.'}
      </p>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <ul className="space-y-5">
          {data.reviews.map((r) => (
            <li key={r.id} className="border-b pb-4">
              <Stars value={r.rating} />
              <p className="mt-1 text-sm font-medium text-gray-900">{r.author}
                <span className="ml-2 text-xs font-normal text-gray-400">{new Date(r.createdAt).toLocaleDateString()}</span>
              </p>
              {r.comment && <p className="mt-1 text-sm text-gray-600">{r.comment}</p>}
            </li>
          ))}
        </ul>

        {isAuthenticated ? (
          <form onSubmit={submit} className="h-fit space-y-3 rounded-2xl bg-stone-50 p-5">
            <p className="text-sm font-semibold text-gray-800">Write a review</p>
            <div className="flex gap-1 text-2xl text-amber-500">
              {[1, 2, 3, 4, 5].map((n) => (
                <button type="button" key={n} onClick={() => setRating(n)} aria-label={`${n} stars`}>
                  {n <= rating ? '★' : '☆'}
                </button>
              ))}
            </div>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              maxLength={1000}
              rows={3}
              placeholder="Share your experience (optional)"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#065f46] focus:outline-none"
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button disabled={busy} className="bg-[#065f46] px-6 py-2 text-sm font-semibold uppercase tracking-wider text-white disabled:opacity-60">
              {busy ? 'Saving…' : 'Submit review'}
            </button>
          </form>
        ) : (
          <p className="text-sm text-gray-600"><Link to="/login" className="font-semibold text-[#065f46] underline">Log in</Link> to write a review.</p>
        )}
      </div>
    </section>
  );
}
