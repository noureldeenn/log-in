const API_BASE_URL = "https://api-yeshtery.dev.meetusvr.com/v1";

export interface LoginResponse {
  token: string;
  refresh: string;
  [key: string]: any;
}

export interface UserInfoResponse {
  id: string;
  name: string;
  [key: string]: any;
}

export async function loginUser(
  email: string,
  password: string
): Promise<LoginResponse> {
  const response = await fetch("/api/yeshtery/token", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, isEmployee: true }),
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Invalid credentials");
  }

  // Parse token manually from JSON
  return response.json();
}


export async function getUserInfo(
  token?: string,
  email?: string,
  password?: string
): Promise<UserInfoResponse> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  // Only add Authorization if token exists
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch("/api/user/info", {
    method: "GET",
    headers,
    credentials: "include", // allow cookie to be sent
    body: !token
      ? JSON.stringify({ email, password, isEmployee: true })
      : undefined,
  });

  const data = await response.json();

  if (!response.ok || data?.success === false) {
    throw new Error(data?.message || "Failed to fetch user info");
  }

  return data;
}
