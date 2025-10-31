"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store";
import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    if (user) {
      router.push("/dashboard");
    }
  }, [user, router]);

  return (
    <div className="min-h-screen flex bg-linear-to-bl from-pink-100 via-purple-100 to-pink-50">
      <div className="w-full max-w-[1360px] mx-auto px-10 flex justify-between items-center">
        {/* Left side - Login Form */}
        <div className="w-full md:w-[40.73%] px-2 md:px-[87px] flex flex-col items-center justify-center">
          <h1 className="text-[50px] font-normal text-[#1A1A1E] ">
            Welcome back
          </h1>
          <p className="text-[#62626B] text-[18px] leading-relaxed text-center">
            Step into our shopping metaverse for an unforgettable shopping
            experience
          </p>

          <LoginForm />
        </div>

        {/* Right side - Branding */}
        <div className="hidden lg:flex flex-col w-[54%] mt-[-90px] items-center  h-full px-3.5">
          <figure className="relative  w-full pt-[77%]">
            <img
              src="/logo.png"
              className="absolute w-full h-full inset-0 object-cover"
            />
          </figure>

          <img
            src="/logo-01.png"
            className="w-[413px] h-[75px] object-cover"
          />
        </div>
      </div>
    </div>
  );
}
