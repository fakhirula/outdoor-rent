import { useEffect, useRef, useState } from "react";
import { ApiClient, loadToken, saveToken } from "./api";
import { getApiBaseUrl } from "./lib/env";

export function APITester() {
  const responseRef = useRef<HTMLTextAreaElement>(null);
  const [token, setToken] = useState<string | null>(loadToken());
  const [client, setClient] = useState<ApiClient>(() => new ApiClient(getApiBaseUrl(), loadToken()));

  useEffect(() => {
    const c = new ApiClient(getApiBaseUrl(), token);
    setClient(c);
  }, [token]);

  const writeResponse = (data: unknown) => {
    if (responseRef.current) responseRef.current.value = JSON.stringify(data, null, 2);
  };

  const baseUrl = getApiBaseUrl();

  const onLogout = () => {
    setToken(null);
    saveToken(null);
  };

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") || "");
    const password = String(fd.get("password") || "");
    try {
      const data = await client.login(email, password);
      setToken(data.token);
      saveToken(data.token);
      writeResponse(data);
    } catch (err) {
      writeResponse({ error: String(err) });
    }
  };

  const handleGetItemByUuid = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const uuid = String(fd.get("uuid") || "");
    try {
      const data = await client.getItemByUuid(uuid);
      writeResponse(data);
    } catch (err) {
      writeResponse({ error: String(err) });
    }
  };

  const handleGetRentalByUuid = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const uuid = String(fd.get("uuid") || "");
    try {
      const data = await client.getRentalByUuid(uuid);
      writeResponse(data);
    } catch (err) {
      writeResponse({ error: String(err) });
    }
  };

  const handleCreatePayment = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const rental_uuid = String(fd.get("rental_uuid") || "");
    const bank_account_uuid = String(fd.get("bank_account_uuid") || "");
    const method = String(fd.get("method") || "transfer");
    const amount_paid = Number(fd.get("amount_paid") || 0);
    const payment_reference = String(fd.get("payment_reference") || "");
    const proof = (fd.get("proof_of_payment") as File) || undefined;
    try {
      const data = await client.createPayment({
        rental_uuid,
        bank_account_uuid: bank_account_uuid || undefined,
        method,
        amount_paid,
        payment_reference: payment_reference || undefined,
        proof_of_payment: proof && proof.size > 0 ? proof : undefined,
      });
      writeResponse(data);
    } catch (err) {
      writeResponse({ error: String(err) });
    }
  };

  return (
    <div className="card bg-base-100 rounded-none p-4">
      <div className="mb-2 text-sm text-base-content/70">
        <span>Base URL: {baseUrl}</span>
      </div>

      <div className="mb-4">
        <form onSubmit={handleLogin} className="flex flex-wrap items-center gap-2">
          <input className="input input-bordered rounded-none" type="email" name="email" placeholder="email" required />
          <input className="input input-bordered rounded-none" type="password" name="password" placeholder="password" required />
          <button type="submit" className="btn btn-primary rounded-none">Login</button>
          <span className="text-xs text-base-content/70">{token ? `Token: ${token.substring(0, 12)}...` : 'Not logged in'}</span>
          {token && (
            <button type="button" className="btn btn-neutral rounded-none" onClick={onLogout}>
              Logout
            </button>
          )}
        </form>
      </div>

      <h3 className="text-lg font-semibold mb-2">Public: Get Item by UUID</h3>
      <form onSubmit={handleGetItemByUuid} className="flex flex-wrap items-center gap-2 mb-4">
        <input className="input input-bordered rounded-none" type="text" name="uuid" placeholder="item uuid" required />
        <button type="submit" className="btn btn-primary rounded-none">Fetch</button>
      </form>

      <h3 className="text-lg font-semibold mb-2">Protected: Get My Rental by UUID</h3>
      <form onSubmit={handleGetRentalByUuid} className="flex flex-wrap items-center gap-2 mb-4">
        <input className="input input-bordered rounded-none" type="text" name="uuid" placeholder="rental uuid" required />
        <button type="submit" className="btn btn-primary rounded-none">Fetch</button>
      </form>

      <h3 className="text-lg font-semibold mb-2">Protected: Create Payment via UUID</h3>
      <form onSubmit={handleCreatePayment} className="flex flex-col gap-2 mb-4">
        <div className="flex flex-wrap items-center gap-2">
          <input className="input input-bordered rounded-none" type="text" name="rental_uuid" placeholder="rental uuid" required />
          <input className="input input-bordered rounded-none" type="text" name="bank_account_uuid" placeholder="bank account uuid (optional)" />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input className="input input-bordered rounded-none" type="text" name="method" placeholder="method (e.g. transfer)" defaultValue="transfer" />
          <input className="input input-bordered rounded-none" type="number" name="amount_paid" placeholder="amount" required min="0" step="0.01" />
          <input className="input input-bordered rounded-none" type="text" name="payment_reference" placeholder="reference (optional)" />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input className="file-input file-input-bordered rounded-none" type="file" name="proof_of_payment" accept="image/*" />
          <button type="submit" className="btn btn-primary rounded-none">Create Payment</button>
        </div>
      </form>

      <textarea ref={responseRef} readOnly placeholder="Response will appear here..." className="textarea textarea-bordered rounded-none w-full response-area" />
    </div>
  );
}
