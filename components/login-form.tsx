"use client";

import type React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store";
import { loginUser, getUserInfo } from "@/lib/api";
import { validateLoginForm, type ValidationErrors } from "@/lib/validation";
import { Button } from "@/components/ui/button";

export function LoginForm() {
  const router = useRouter();
  const { setUser, setToken, setLoading, setError, error, isLoading } =
    useAuthStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<ValidationErrors>({});

  // ✅ Handle input changes and clear specific field errors dynamically
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: undefined }));
    }
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (errors.password) {
      setErrors((prev) => ({ ...prev, password: undefined }));
    }
  };

  // ✅ Updated handleSubmit with validation and business logic
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Step 1: Validate form inputs before API calls
    const validationErrors = validateLoginForm(email, password);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      // Don’t submit if there are validation errors
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Step 2: Attempt to fetch user info directly (if token/cookie exists)
      let userInfo;
      try {
        userInfo = await getUserInfo(undefined, email, password);
      } catch {
        // Step 3: If that fails, perform login first
        const loginResponse = await loginUser(email, password);
        const token = loginResponse?.token || "";
        setToken(token);

        // Fetch user info again with token
        userInfo = await getUserInfo(token, email, password);
      }

      // Step 4: Store user info
      setUser({
        id: userInfo.id,
        name: userInfo.name,
        email,
      });

      // Step 5: Redirect to dashboard
      router.push("/dashboard");
    } catch (err: any) {
      console.error("❌ Login failed:", err);
      setError(err?.message || "Login failed, please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Business rule: disable login button if inputs invalid
  const isFormValid =
    email.length > 0 &&
    password.length > 0 &&
    Object.keys(validateLoginForm(email, password)).length === 0;

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full flex flex-col items-center justify-start gap-5 mt-9"
    >
      {/* Email Field */}
      <div className="w-full">
        <div className="flex items-center justify-self-start gap-2 h-[57px] p-4 rounded-xl bg-[#FFFFFF66] border border-white focus-within:border-purple-500 focus-within:ring-1 focus-within:ring-purple-500 transition-all">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M17 21.25H7C3.35 21.25 1.25 19.15 1.25 15.5V8.5C1.25 4.85 3.35 2.75 7 2.75H17C20.65 2.75 22.75 4.85 22.75 8.5V15.5C22.75 19.15 20.65 21.25 17 21.25ZM7 4.25C4.14 4.25 2.75 5.64 2.75 8.5V15.5C2.75 18.36 4.14 19.75 7 19.75H17C19.86 19.75 21.25 18.36 21.25 15.5V8.5C21.25 5.64 19.86 4.25 17 4.25H7Z"
              fill="#1A1A1E"
            />
            <path
              d="M11.9998 12.87C11.1598 12.87 10.3098 12.61 9.65978 12.08L6.52978 9.57997C6.20978 9.31997 6.14978 8.84997 6.40978 8.52997C6.66978 8.20997 7.13978 8.14997 7.45978 8.40997L10.5898 10.91C11.3498 11.52 12.6398 11.52 13.3998 10.91L16.5298 8.40997C16.8498 8.14997 17.3298 8.19997 17.5798 8.52997C17.8398 8.84997 17.7898 9.32997 17.4598 9.57997L14.3298 12.08C13.6898 12.61 12.8398 12.87 11.9998 12.87Z"
              fill="#1A1A1E"
            />
          </svg>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={handleEmailChange}
            disabled={isLoading}
            className="flex-1 bg-transparent outline-none text-gray-900 placeholder-gray-400 text-sm"
          />
        </div>
        {errors.email && (
          <p className="text-sm text-red-500 px-4">{errors.email}</p>
        )}
      </div>

      {/* Password Field */}
      <div className="w-full">
        <div className="flex items-center justify-self-start gap-2 h-[57px] p-4 rounded-xl bg-[#FFFFFF66] border border-white focus-within:border-purple-500 focus-within:ring-1 focus-within:ring-purple-500 transition-all">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M18 10.75C17.59 10.75 17.25 10.41 17.25 10V8C17.25 4.85 16.36 2.75 12 2.75C7.64 2.75 6.75 4.85 6.75 8V10C6.75 10.41 6.41 10.75 6 10.75C5.59 10.75 5.25 10.41 5.25 10V8C5.25 5.1 5.95 1.25 12 1.25C18.05 1.25 18.75 5.1 18.75 8V10C18.75 10.41 18.41 10.75 18 10.75Z"
              fill="#1A1A1E"
            />
            <path
              d="M12 19.25C10.21 19.25 8.75 17.79 8.75 16C8.75 14.21 10.21 12.75 12 12.75C13.79 12.75 15.25 14.21 15.25 16C15.25 17.79 13.79 19.25 12 19.25ZM12 14.25C11.04 14.25 10.25 15.04 10.25 16C10.25 16.96 11.04 17.75 12 17.75C12.96 17.75 13.75 16.96 13.75 16C13.75 15.04 12.96 14.25 12 14.25Z"
              fill="#1A1A1E"
            />
            <path
              d="M17 22.75H7C2.59 22.75 1.25 21.41 1.25 17V15C1.25 10.59 2.59 9.25 7 9.25H17C21.41 9.25 22.75 10.59 22.75 15V17C22.75 21.41 21.41 22.75 17 22.75ZM7 10.75C3.42 10.75 2.75 11.43 2.75 15V17C2.75 20.57 3.42 21.25 7 21.25H17C20.58 21.25 21.25 20.57 21.25 17V15C21.25 11.43 20.58 10.75 17 10.75H7Z"
              fill="#1A1A1E"
            />
          </svg>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={handlePasswordChange}
            disabled={isLoading}
            className="flex-1 bg-transparent outline-none text-gray-900 placeholder-gray-400 text-sm"
          />
        </div>
        {errors.password && (
          <p className="text-sm text-red-500 px-4">{errors.password}</p>
        )}
      </div>

      {/* Error message */}
      {error && (
        <div className="rounded-md bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Login button */}
      <Button
        type="submit"
        disabled={!isFormValid || isLoading}
        className="w-full bg-[#9414FF] h-[47px] mt-4 text-white font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? "Logging in..." : "Login"}
      </Button>

      <p className="text-center text-sm text-[#62626B]">
        Don't have an account?{" "}
        <a
          href="#"
          className="text-sm text-[#62626B]"
        >
          Sign up
        </a>
      </p>
    </form>
  );
}
