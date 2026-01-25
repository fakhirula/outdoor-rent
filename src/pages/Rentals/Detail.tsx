import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from '../../hooks/useAuth';
import type { Rental } from '../../api';
import { PaymentPanel } from "../../components/BookingPanel";

export default function RentalDetail() {
  const { uuid } = useParams<{ uuid: string }>();
  const { client, token } = useAuth();
  const [rental, setRental] = useState<Rental | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      if (!token || !uuid) return;
      try {
        setLoading(true);
        const res = await client.getRentalByUuid(uuid);
        setRental(res.data);
      } catch (e) {
        setError(String(e));
      } finally {
        setLoading(false);
      }
    })();
  }, [client, token, uuid]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Rental Detail</h2>
        {loading && <span className="text-sm text-white/60">Loading…</span>}
      </div>
      {!token && <p className="mt-3 text-white/60">Please login to view this rental.</p>}
      {error && <p className="mt-3 text-gray-200">{error}</p>}
      {rental && (
        <div className="card p-4 mt-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">{rental.rental_code}</h3>
            <span className="text-xs rounded bg-white/10 px-2 py-1">{rental.status}</span>
          </div>
          <p className="text-sm text-white/70">Dates: {rental.rental_date} → {rental.return_due_date}</p>
          <p className="text-sm text-white/70">Total: Rp {rental.grand_total.toLocaleString()}</p>
        </div>
      )}
      <PaymentPanel rental={rental} client={client} />
    </section>
  );
}
