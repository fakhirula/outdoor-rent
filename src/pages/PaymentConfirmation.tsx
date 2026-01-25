import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Container } from "../components/Common/Container";
import { Card } from "../components/Common/Card";
import { useAuth } from "../hooks/useAuth";
import type { Payment } from "../api";
import { formatPrice, formatDate } from "../lib/utils";

export default function PaymentConfirmationPage() {
  const { client, token } = useAuth();
  const navigate = useNavigate();
  const { uuid } = useParams<{ uuid: string }>();
  const [payment, setPayment] = useState<Payment | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!uuid || !token) return;
    (async () => {
      try {
        setLoading(true);
        const res = await client.getPaymentByUuid(uuid);
        setPayment(res.data ?? null);
      } catch (e) {
        setError("Gagal memuat data pembayaran");
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [uuid, token, client]);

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

  if (error && !payment) {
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

  if (!payment) return null;

  return (
    <div className="w-full bg-base-100">
      {/* Hero Section */}
      <section className="bg-black text-white py-12">
        <Container>
          <div className="flex flex-col gap-3">
            <h1 className="text-4xl font-bold">Konfirmasi Pembayaran</h1>
            <p className="text-lg text-white/80">Terima kasih telah melakukan pembayaran</p>
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <section className="py-10 bg-base-100">
        <Container>
          <div className="max-w-2xl mx-auto">
            {/* Success Message */}
            <Card className="p-8 space-y-6 text-center mb-6">
              <div className="flex justify-center">
                <div className="bg-success/20 rounded-full p-6">
                  <svg
                    className="w-16 h-16 text-success"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-success mb-2">Pembayaran Diterima!</h2>
                <p className="text-base-content/70">
                  Pembayaran Anda telah berhasil diproses. Pesanan Anda akan segera diproses.
                </p>
              </div>

              <div className="alert alert-info">
                <div>
                  <p className="font-semibold">Status Pembayaran</p>
                  <p className="text-sm mt-1">
                    Kami telah menerima bukti pembayaran Anda. Tim kami akan memverifikasi dan mengkonfirmasi pesanan Anda dalam waktu 1-2 jam.
                  </p>
                </div>
              </div>
            </Card>

            {/* Payment Details */}
            <Card className="p-6 space-y-4 mb-6">
              <h3 className="text-xl font-bold">Detail Pembayaran</h3>

              <div className="space-y-3">
                <div className="flex justify-between border-b border-base-200 pb-3">
                  <span className="text-base-content/70">Nomor Pembayaran</span>
                  <span className="font-semibold">{payment.uuid}</span>
                </div>

                <div className="flex justify-between border-b border-base-200 pb-3">
                  <span className="text-base-content/70">Metode Pembayaran</span>
                  <span className="font-semibold">
                    {payment.bank_account?.bank_name} - {payment.bank_account?.account_number}
                  </span>
                </div>

                <div className="flex justify-between border-b border-base-200 pb-3">
                  <span className="text-base-content/70">Jumlah Pembayaran</span>
                  <span className="font-bold text-lg text-primary">
                    {formatPrice(payment.amount_paid)}
                  </span>
                </div>

                <div className="flex justify-between border-b border-base-200 pb-3">
                  <span className="text-base-content/70">Status</span>
                  <span className={`font-semibold px-3 py-1 rounded text-sm ${
                    payment.status === 'confirmed' ? 'bg-success/20 text-success' :
                    payment.status === 'pending' ? 'bg-warning/20 text-warning' :
                    'bg-error/20 text-error'
                  }`}>
                    {payment.status === 'pending' ? 'Menunggu Verifikasi' :
                     payment.status === 'confirmed' ? 'Dikonfirmasi' : 'Ditolak'}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-base-content/70">Tanggal Pembayaran</span>
                  <span className="font-semibold">{formatDate(payment.created_at || new Date().toISOString())}</span>
                </div>
              </div>
            </Card>

            {/* What Happens Next */}
            <Card className="p-6 space-y-4 mb-6">
              <h3 className="text-xl font-bold">Langkah Selanjutnya</h3>

              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-white text-sm font-bold">1</div>
                  </div>
                  <div>
                    <p className="font-semibold">Verifikasi Pembayaran</p>
                    <p className="text-sm text-base-content/60 mt-1">Tim kami akan memverifikasi bukti pembayaran Anda dalam 1-2 jam.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-white text-sm font-bold">2</div>
                  </div>
                  <div>
                    <p className="font-semibold">Konfirmasi Pesanan</p>
                    <p className="text-sm text-base-content/60 mt-1">Setelah verifikasi, Anda akan menerima email konfirmasi dengan detail pesanan.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-white text-sm font-bold">3</div>
                  </div>
                  <div>
                    <p className="font-semibold">Pengiriman</p>
                    <p className="text-sm text-base-content/60 mt-1">Produk akan disiapkan dan dikirimkan sesuai jadwal yang disepakati.</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                className="btn btn-outline"
                onClick={() => navigate("/user/riwayat")}
              >
                Lihat Riwayat Pesanan
              </button>
              <button
                className="btn btn-primary"
                onClick={() => navigate("/rental")}
              >
                Kembali ke Sewa
              </button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
