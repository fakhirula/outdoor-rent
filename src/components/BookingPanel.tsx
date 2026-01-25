import { useState } from "react";
import type { ApiClient, Item, Rental, Payment } from "../api";

export function BookingPanel({
  item,
  client,
  onCreated,
}: {
  item: Item | null;
  client: ApiClient;
  onCreated: (rental: Rental) => void;
}) {
  const [rental_date, setRentalDate] = useState("");
  const [return_due_date, setReturnDueDate] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [coupon_code, setCoupon] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!item) return null;

  const submit = async () => {
    try {
      setError(null);
      setLoading(true);
      const res = await client.createRental({
        rental_date,
        return_due_date,
        items: [{ item_uuid: item.uuid, quantity }],
        coupon_code: coupon_code || undefined,
        notes: notes || undefined,
      });
      onCreated(res.data);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside className="mx-auto max-w-6xl px-4 pb-6">
      <div className="card p-4">
        <h3 className="text-xl font-semibold">Booking: {item.name}</h3>
        <p className="text-sm text-white/60">Plan your dates and quantity.</p>

        {error && <p className="mt-3 text-gray-200">{error}</p>}

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label-text">Rental Date</label>
            <input type="date" className="input input-bordered rounded-none w-full" value={rental_date} onChange={e => setRentalDate(e.target.value)} />
          </div>
          <div>
            <label className="label-text">Return Due Date</label>
            <input type="date" className="input input-bordered rounded-none w-full" value={return_due_date} onChange={e => setReturnDueDate(e.target.value)} />
          </div>
          <div>
            <label className="label-text">Quantity</label>
            <input type="number" min={1} className="input input-bordered rounded-none w-full" value={quantity} onChange={e => setQuantity(Number(e.target.value))} />
          </div>
          <div>
            <label className="label-text">Coupon (optional)</label>
            <input type="text" className="input input-bordered rounded-none w-full" value={coupon_code} onChange={e => setCoupon(e.target.value)} placeholder="e.g. SAVE10" />
          </div>
          <div className="sm:col-span-2">
            <label className="label-text">Notes (optional)</label>
            <textarea className="textarea textarea-bordered rounded-none w-full" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Any preferences or requirements" />
          </div>
        </div>

        <div className="mt-4 flex justify-end gap-3">
          <button className="btn btn-neutral rounded-none" onClick={submit} disabled={loading}>
            {loading ? "Booking…" : "Confirm Booking"}
          </button>
        </div>
      </div>
    </aside>
  );
}

export function PaymentPanel({ rental, client }: { rental: Rental | null; client: ApiClient }) {
  const [amount, setAmount] = useState<number>(0);
  const [method, setMethod] = useState<string>("transfer");
  const [bankUuid, setBankUuid] = useState<string>("");
  const [reference, setReference] = useState<string>("");
  const [proof, setProof] = useState<File | undefined>(undefined);
  const [result, setResult] = useState<Payment | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!rental) return null;

  const pay = async () => {
    try {
      setError(null);
      setLoading(true);
      const res = await client.createPayment({
        rental_uuid: rental.uuid,
        bank_account_uuid: bankUuid || undefined,
        method,
        amount_paid: amount || rental.grand_total,
        payment_reference: reference || undefined,
        proof_of_payment: proof,
      });
      setResult(res.data);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 pb-10">
      <div className="card p-4">
        <div className="flex items-baseline justify-between">
          <h3 className="text-xl font-semibold">Payment</h3>
          <span className="text-sm text-white/60">Rental: {rental.rental_code}</span>
        </div>

        {error && <p className="mt-3 text-gray-200">{error}</p>}
        {result && (
          <div className="mt-3 rounded-none border border-white/20 bg-white/5 p-3">
            <p className="text-sm">Payment created with status: <b>{result.status}</b></p>
            <p className="text-xs text-white/60">UUID: {result.uuid}</p>
          </div>
        )}

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label-text">Amount</label>
            <input type="number" min={0} className="input input-bordered rounded-none w-full" value={amount} onChange={e => setAmount(Number(e.target.value))} placeholder={String(rental.grand_total)} />
          </div>
          <div>
            <label className="label-text">Method</label>
            <input type="text" className="input input-bordered rounded-none w-full" value={method} onChange={e => setMethod(e.target.value)} placeholder="transfer" />
          </div>
          <div>
            <label className="label-text">Bank Account UUID (optional)</label>
            <input type="text" className="input input-bordered rounded-none w-full" value={bankUuid} onChange={e => setBankUuid(e.target.value)} />
          </div>
          <div>
            <label className="label-text">Reference (optional)</label>
            <input type="text" className="input input-bordered rounded-none w-full" value={reference} onChange={e => setReference(e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label className="label-text">Proof of Payment (optional)</label>
            <input type="file" className="file-input file-input-bordered rounded-none w-full" onChange={e => setProof(e.target.files?.[0])} />
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <button className="btn btn-primary rounded-none" onClick={pay} disabled={loading}>
            {loading ? "Processing…" : "Submit Payment"}
          </button>
        </div>
      </div>
    </section>
  );
}
