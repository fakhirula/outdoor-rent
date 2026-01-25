import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Container } from "../components/Common/Container";
import { Card } from "../components/Common/Card";
import { Badge } from "../components/Common/Badge";
import { useAuth } from "../hooks/useAuth";
import type { Rental, BankAccount } from "../api";
import { formatPrice, formatDate } from "../lib/utils";

const DP_PERCENTAGE = 0.5; // 50% DP

export default function PaymentPage() {
  const { client, token } = useAuth();
  const navigate = useNavigate();
  const { uuid } = useParams<{ uuid: string }>();
  const [rental, setRental] = useState<Rental | null>(null);
  const [bankAccounts, setBankAccounts] = useState<BankAccount[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedBank, setSelectedBank] = useState<BankAccount | null>(null);
  const [notes, setNotes] = useState("");
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!uuid || !token) return;
    (async () => {
      try {
        setLoading(true);
        const [rentalRes, banksRes] = await Promise.all([
          client.getRentalByUuid(uuid),
          client.getBankAccounts(),
        ]);
        setRental(rentalRes.data ?? null);
        setBankAccounts(banksRes.data ?? []);
        if (banksRes.data && banksRes.data.length > 0) {
          setSelectedBank(banksRes.data[0] || null);
        }
      } catch (e) {
        setError("Gagal memuat data pembayaran");
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [uuid, token, client]);

  const dpAmount = useMemo(() => {
    if (!rental) return 0;
    return Math.ceil(rental.grand_total * DP_PERCENTAGE);
  }, [rental]);

  const handlePayment = async () => {
    if (!rental || !selectedBank) {
      setError("Silahkan isi semua data pembayaran");
      return;
    }
    if (!proofFile) {
      setError("Silahkan upload bukti pembayaran");
      return;
    }

    try {
      setError(null);
      setSubmitting(true);
      const payload = {
        rental_uuid: rental.uuid,
        bank_account_uuid: selectedBank.uuid,
        amount_paid: dpAmount,
        method: "bank_transfer",
        payment_reference: notes,
        proof_of_payment: proofFile,
      };
      const res = await client.createPayment(payload);
      if (res.success) {
        navigate(`/payment/confirmation/${res.data.uuid}`);
      } else {
        setError("Pembayaran gagal. Silahkan coba lagi.");
      }
    } catch (e) {
      console.error(e);
      setError("Terjadi kesalahan saat memproses pembayaran");
    } finally {
      setSubmitting(false);
    }
  };

  if (!token) {
    return (
      <div className="w-full bg-base-100">
        <section className="py-10 bg-base-100">
          <Container>
            <div className="text-center py-20">
              <p className="text-error mb-4">Silahkan login terlebih dahulu</p>
              <button className="btn btn-primary" onClick={() => navigate("/login")}>
                Login
              </button>
            </div>
          </Container>
        </section>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-base-100 flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (error && !rental) {
    return (
      <div className="w-full bg-base-100">
        <section className="py-10 bg-base-100">
          <Container>
            <div className="text-center py-20">
              <p className="text-error mb-4">{error}</p>
              <button className="btn btn-primary" onClick={() => navigate("/rental")}>
                Kembali ke Sewa
              </button>
            </div>
          </Container>
        </section>
      </div>
    );
  }

  if (!rental) return null;

  return (
    <div className="w-full bg-base-100">
      {/* Hero Section */}
      <section className="bg-black text-white py-12">
        <Container>
          <div className="flex flex-col gap-3">
            <h1 className="text-4xl font-bold">Pembayaran</h1>
            <p className="text-lg text-white/80">Kode Pesanan: {rental.rental_code}</p>
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <section className="py-10 bg-base-100">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Kolom 1: Order Summary */}
            <div className="space-y-6">
              {/* Order Details */}
              <Card className="p-6 space-y-4">
                <h2 className="text-2xl font-bold">Ringkasan Pesanan</h2>
                
                <div className="border-b border-base-200 pb-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-base-content/70">Kode Pesanan</span>
                    <span className="font-semibold">{rental.rental_code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-base-content/70">Tanggal Sewa</span>
                    <span className="font-semibold">{formatDate(rental.rental_date)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-base-content/70">Tanggal Kembali</span>
                    <span className="font-semibold">{formatDate(rental.return_due_date)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-base-content/70">Status</span>
                    <Badge
                      text={rental.status}
                      variant={rental.status === "pending" ? "warning" : "success"}
                    />
                  </div>
                </div>

                {/* Items */}
                {rental.rentalItems && rental.rentalItems.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="font-semibold border-b border-base-200 pb-2">Barang yang Dipesan:</h3>
                    <div className="space-y-3">
                      {rental.rentalItems.map((ri) => (
                        <div key={ri.id} className="bg-base-200 p-4 rounded space-y-2">
                          <div className="flex justify-between items-start gap-2">
                            <div className="flex-1">
                              <p className="font-semibold">{ri.item?.name}</p>
                              {ri.item?.brand && (
                                <p className="text-xs text-base-content/60">Brand: {ri.item.brand.name}</p>
                              )}
                              {ri.item?.category && (
                                <p className="text-xs text-base-content/60">Kategori: {ri.item.category.name}</p>
                              )}
                              <p className="text-xs text-base-content/60 mt-1">Jumlah: {ri.quantity}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-base-content/60">Harga/hari</p>
                              <p className="font-bold">{formatPrice(ri.price_per_day)}</p>
                              <p className="text-xs text-base-content/60 mt-1">Total</p>
                              <p className="font-bold">{formatPrice(ri.total_price)}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Price Summary */}
                <div className="border-t border-base-200 pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-base-content/70">Subtotal</span>
                    <span>{formatPrice(rental.total_price)}</span>
                  </div>
                  {rental.discount_total > 0 && (
                    <div className="flex justify-between text-success">
                      <span>Diskon</span>
                      <span>-{formatPrice(rental.discount_total)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-bold border-t border-base-200 pt-2">
                    <span>Total</span>
                    <span>{formatPrice(rental.grand_total)}</span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Kolom 2: Payment Information */}
            <div className="space-y-6">
              <Card className="p-6 space-y-4">
                <h2 className="text-2xl font-bold">Info Pembayaran</h2>
                
                {/* DP Info */}
                <div className="alert alert-info">
                  <div>
                    <p className="font-semibold mb-1">Pembayaran DP Wajib</p>
                    <p className="text-sm">
                      Anda harus membayar minimal {DP_PERCENTAGE * 100}% dari total pesanan sebagai DP (Down Payment).
                    </p>
                  </div>
                </div>

                {/* DP Amount Display */}
                <div className="bg-primary/10 rounded p-4 space-y-2">
                  <p className="text-sm text-base-content/70">Minimum DP (50%)</p>
                  <p className="text-3xl font-bold text-primary">{formatPrice(dpAmount)}</p>
                </div>

                {/* Bank Selection */}
                <div className="space-y-2">
                  <label className="text-sm font-bold">Pilih Bank untuk Pembayaran</label>
                  <select
                    className="select select-bordered w-full rounded-none"
                    value={selectedBank?.id || ""}
                    onChange={(e) => {
                      const bank = bankAccounts.find((b) => b.id === Number(e.target.value));
                      setSelectedBank(bank || null);
                    }}
                  >
                    <option value="">Pilih Bank</option>
                    {bankAccounts.map((bank) => (
                      <option key={bank.id} value={bank.id}>
                        {bank.bank_name} - {bank.account_number}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Bank Details Display */}
                {selectedBank && (
                  <div className="bg-base-200 p-4 rounded space-y-3">
                    <h4 className="font-semibold">Rekening Tujuan</h4>
                    <div>
                      <p className="text-xs text-base-content/70">Bank</p>
                      <p className="font-bold">{selectedBank.bank_name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-base-content/70">Atas Nama</p>
                      <p className="font-bold">{selectedBank.account_name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-base-content/70">Nomor Rekening</p>
                      <p className="font-mono font-bold text-lg">{selectedBank.account_number}</p>
                    </div>
                  </div>
                )}

                {/* Notes */}
                <div className="space-y-2">
                  <label className="text-sm font-bold">Catatan (Opsional)</label>
                  <textarea
                    className="textarea textarea-bordered w-full rounded-none"
                    rows={3}
                    placeholder="Catatan tambahan untuk pembayaran..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                {/* Proof of Payment Upload */}
                <div className="space-y-2">
                  <label className="text-sm font-bold">Bukti Pembayaran *</label>
                  <p className="text-xs text-base-content/60">
                    Upload screenshot atau foto bukti transfer (JPG, PNG, PDF - Max 5MB)
                  </p>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,application/pdf"
                    className="file-input file-input-bordered w-full rounded-none"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        if (file.size > 5 * 1024 * 1024) {
                          setError("Ukuran file maksimal 5MB");
                          e.target.value = "";
                          return;
                        }
                        setProofFile(file);
                        setError(null);
                      }
                    }}
                  />
                  {proofFile && (
                    <p className="text-xs text-success">
                      ✓ File terpilih: {proofFile.name}
                    </p>
                  )}
                </div>

                {error && (
                  <div className="alert alert-error">
                    <span>{error}</span>
                  </div>
                )}

                <button
                  className="btn btn-primary w-full text-lg"
                  disabled={submitting || !selectedBank}
                  onClick={handlePayment}
                >
                  {submitting ? (
                    <>
                      <span className="loading loading-spinner"></span>
                      Memproses...
                    </>
                  ) : (
                    <>Lanjutkan Pembayaran</>
                  )}
                </button>
              </Card>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
