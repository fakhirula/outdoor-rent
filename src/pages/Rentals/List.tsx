import { useEffect, useState } from "react";
import { useAuth } from '../../hooks/useAuth';
import type { Rental } from '../../api';
import { Link } from "react-router-dom";

export default function RentalsList() {
  const { client, token } = useAuth();
  const [rentals, setRentals] = useState<Rental[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      if (!token) return;
      try {
        setLoading(true);
        const res = await client.getRentals();
        setRentals(res.data);
      } catch (e) {
        setError(String(e));
      } finally {
        setLoading(false);
      }
    })();
  }, [client, token]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">My Rentals</h2>
        {loading && <span className="text-sm text-white/60">Loading…</span>}
      </div>
      {!token && <p className="mt-3 text-white/60">Please login to view your rentals.</p>}
      {error && <p className="mt-3 text-gray-200">{error}</p>}
      <div className="mt-4 grid grid-cols-1 gap-3">
        {rentals.map(r => (
          <article key={r.id} className="card p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">{r.rental_code}</h3>
              <span className="text-xs rounded bg-white/10 px-2 py-1">{r.status}</span>
            </div>
            <p className="text-sm text-white/70">Dates: {r.rental_date} → {r.return_due_date}</p>
            <p className="text-sm text-white/70">Total: Rp {r.grand_total.toLocaleString()}</p>
            <Link to={`/rentals/${r.uuid}`} className="btn btn-primary rounded-none mt-3 inline-flex">View Details</Link>
          </article>
        ))}
        {token && rentals.length === 0 && !loading && (
          <p className="text-sm text-white/60">No rentals yet.</p>
        )}
      </div>
    </section>
  );
}
