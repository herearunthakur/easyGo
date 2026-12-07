import { apiUrl } from "@/config/api";

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(apiUrl(path));
  if (!res.ok) {
    throw new ApiError(`Request failed (${res.status})`, res.status);
  }
  const data = (await res.json()) as T;
  if (data && typeof data === "object" && "error" in data && (data as { error?: string }).error) {
    throw new ApiError((data as { error: string }).error, res.status);
  }
  return data;
}

export async function postJson<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(apiUrl(path), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string; message?: string };
  if (!res.ok) {
    throw new ApiError(data.error || data.message || `Request failed (${res.status})`, res.status);
  }
  return data;
}

export async function postFormData<T>(path: string, body: FormData): Promise<T> {
  const res = await fetch(apiUrl(path), { method: "POST", body });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string; message?: string };
  if (!res.ok) {
    throw new ApiError(data.error || data.message || `Request failed (${res.status})`, res.status);
  }
  return data;
}