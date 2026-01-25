export function getApiBaseUrl(): string {
  const url = process.env.BUN_PUBLIC_API_BASE_URL;
  if (!url || typeof url !== "string" || url.trim().length === 0) {
    throw new Error("Missing BUN_PUBLIC_API_BASE_URL. Set it in your environment.");
  }
  return url.replace(/\/$/, "");
}
