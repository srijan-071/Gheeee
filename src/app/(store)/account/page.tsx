"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { LogOut, Package, User as UserIcon } from "lucide-react";
import { formatINR, formatShortDate } from "@/lib/format";
import {
  IS_STATIC_EXPORT,
  staticGetAccountState,
  staticLoginUser,
  staticLogoutUser,
  staticRegisterUser,
  staticSaveAddress,
} from "@/lib/static-client";

interface AccountUser {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  addressLine1: string | null;
  city: string | null;
  state: string | null;
  pincode: string | null;
}

interface AccountOrder {
  id: string;
  orderNumber: string;
  orderStatus: string;
  paymentMethod: string;
  totalAmount: number;
  createdAt: string;
  items: Array<{
    id: string;
    productName: string;
    variantLabel: string;
    quantity: number;
  }>;
}

const loginSchema = z.object({
  email: z.string().trim().email("Valid email required"),
  password: z.string().min(1, "Password required"),
});

const registerSchema = z.object({
  name: z.string().trim().min(2, "Full name required"),
  email: z.string().trim().email("Valid email required"),
  phone: z.string().trim().optional(),
  password: z.string().min(6, "At least 6 characters"),
});

type LoginValues = z.infer<typeof loginSchema>;
type RegisterValues = z.infer<typeof registerSchema>;

export default function AccountPage() {
  const [user, setUser] = useState<AccountUser | null>(null);
  const [orders, setOrders] = useState<AccountOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [authError, setAuthError] = useState<string | null>(null);
  const [addressSavedMsg, setAddressSavedMsg] = useState<string | null>(null);

  const [addrLine, setAddrLine] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pincode, setPincode] = useState("");

  const loginForm = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });
  const registerForm = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
  });

  const loadAccount = async () => {
    if (IS_STATIC_EXPORT) {
      const data = staticGetAccountState();
      setUser(data.user);
      setOrders(data.orders);
      if (data.user) {
        setAddrLine(data.user.addressLine1 ?? "");
        setCity(data.user.city ?? "");
        setStateName(data.user.state ?? "");
        setPincode(data.user.pincode ?? "");
      }
      setLoading(false);
      return;
    }
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        setOrders(data.orders ?? []);
        if (data.user) {
          setAddrLine(data.user.addressLine1 ?? "");
          setCity(data.user.city ?? "");
          setStateName(data.user.state ?? "");
          setPincode(data.user.pincode ?? "");
        }
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    void (async () => {
      if (IS_STATIC_EXPORT) {
        const data = staticGetAccountState();
        if (active) {
          setUser(data.user);
          setOrders(data.orders);
          if (data.user) {
            setAddrLine(data.user.addressLine1 ?? "");
            setCity(data.user.city ?? "");
            setStateName(data.user.state ?? "");
            setPincode(data.user.pincode ?? "");
          }
          setLoading(false);
        }
        return;
      }
      try {
        const res = await fetch("/api/auth/me", { cache: "no-store" });
        if (res.ok && active) {
          const data = await res.json();
          setUser(data.user);
          setOrders(data.orders ?? []);
          if (data.user) {
            setAddrLine(data.user.addressLine1 ?? "");
            setCity(data.user.city ?? "");
            setStateName(data.user.state ?? "");
            setPincode(data.user.pincode ?? "");
          }
        }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const onLogin = async (values: LoginValues) => {
    setAuthError(null);
    if (IS_STATIC_EXPORT) {
      const res = staticLoginUser(values.email, values.password);
      if (!res.ok) {
        setAuthError(res.error ?? "Login failed.");
        return;
      }
      await loadAccount();
      return;
    }
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json();
    if (!res.ok) {
      setAuthError(data.error ?? "Login failed.");
      return;
    }
    await loadAccount();
  };

  const onRegister = async (values: RegisterValues) => {
    setAuthError(null);
    if (IS_STATIC_EXPORT) {
      const res = staticRegisterUser(values);
      if (!res.ok) {
        setAuthError(res.error ?? "Registration failed.");
        return;
      }
      await loadAccount();
      return;
    }
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json();
    if (!res.ok) {
      setAuthError(data.error ?? "Registration failed.");
      return;
    }
    await loadAccount();
  };

  const onSaveAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddressSavedMsg(null);
    if (IS_STATIC_EXPORT) {
      const res = staticSaveAddress({
        addressLine1: addrLine,
        city,
        state: stateName,
        pincode,
      });
      if (!res.ok) {
        setAddressSavedMsg(res.error ?? "Could not save address.");
        return;
      }
      setAddressSavedMsg("Saved shipping address updated.");
      await loadAccount();
      return;
    }
    const res = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        addressLine1: addrLine,
        city,
        state: stateName,
        pincode,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setAddressSavedMsg(data.error ?? "Could not save address.");
      return;
    }
    setAddressSavedMsg("Saved shipping address updated.");
    await loadAccount();
  };

  const handleLogout = async () => {
    if (IS_STATIC_EXPORT) {
      staticLogoutUser();
      setUser(null);
      setOrders([]);
      return;
    }
    await fetch("/api/auth/me", { method: "DELETE" });
    setUser(null);
    setOrders([]);
  };

  if (loading) {
    return (
      <div className="w-full bg-[#FBF7EF] min-h-[60vh] flex items-center justify-center">
        <p className="text-[15px] text-[#5C6B65]">Loading account...</p>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#FBF7EF] min-h-[70vh] py-12 px-4 lg:px-8">
      <div className="max-w-[960px] mx-auto">
        {!user ? (
          <div className="max-w-[460px] mx-auto rounded-[16px] bg-white border border-[#E7E1D5] p-7 sm:p-8 shadow-sm space-y-6">
            <div className="text-center">
              <h1 className="font-heading text-[30px] font-semibold text-[#1C2B26]">
                {mode === "login" ? "Login" : "Create Account"}
              </h1>
              <p className="text-[14px] text-[#5C6B65] mt-1">
                {mode === "login"
                  ? "Sign in to view your orders and saved delivery address."
                  : "Join Namo Narayana for faster checkout and order tracking."}
              </p>
            </div>

            <div className="grid grid-cols-2 rounded-[10px] bg-[#FAF8F4] p-1 border border-[#E7E1D5]">
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setAuthError(null);
                }}
                className={`py-2 rounded-[8px] text-[13px] font-bold transition-colors cursor-pointer ${
                  mode === "login"
                    ? "bg-[#082617] text-white"
                    : "text-[#5C6B65]"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setAuthError(null);
                }}
                className={`py-2 rounded-[8px] text-[13px] font-bold transition-colors cursor-pointer ${
                  mode === "register"
                    ? "bg-[#082617] text-white"
                    : "text-[#5C6B65]"
                }`}
              >
                Create Account
              </button>
            </div>

            {authError && (
              <div className="rounded-[8px] bg-red-50 border border-red-200 px-3.5 py-2.5 text-[13px] text-red-700">
                {authError}
              </div>
            )}

            {mode === "login" ? (
              <form
                onSubmit={loginForm.handleSubmit(onLogin)}
                className="space-y-4"
              >
                <div>
                  <label className="block text-[13px] font-semibold mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    {...loginForm.register("email")}
                    className="w-full h-[42px] px-3.5 rounded-[10px] border border-[#D8D3C8] text-[14px]"
                  />
                  {loginForm.formState.errors.email && (
                    <p className="text-[12px] text-red-600 mt-1">
                      {loginForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[13px] font-semibold mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    {...loginForm.register("password")}
                    className="w-full h-[42px] px-3.5 rounded-[10px] border border-[#D8D3C8] text-[14px]"
                  />
                  {loginForm.formState.errors.password && (
                    <p className="text-[12px] text-red-600 mt-1">
                      {loginForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loginForm.formState.isSubmitting}
                  className="w-full h-[46px] rounded-full bg-[#082617] hover:bg-[#00584B] text-white font-bold text-[14px] cursor-pointer"
                >
                  {loginForm.formState.isSubmitting ? "Signing in..." : "Sign In"}
                </button>
              </form>
            ) : (
              <form
                onSubmit={registerForm.handleSubmit(onRegister)}
                className="space-y-4"
              >
                <div>
                  <label className="block text-[13px] font-semibold mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    {...registerForm.register("name")}
                    className="w-full h-[42px] px-3.5 rounded-[10px] border border-[#D8D3C8] text-[14px]"
                  />
                  {registerForm.formState.errors.name && (
                    <p className="text-[12px] text-red-600 mt-1">
                      {registerForm.formState.errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[13px] font-semibold mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    {...registerForm.register("email")}
                    className="w-full h-[42px] px-3.5 rounded-[10px] border border-[#D8D3C8] text-[14px]"
                  />
                  {registerForm.formState.errors.email && (
                    <p className="text-[12px] text-red-600 mt-1">
                      {registerForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[13px] font-semibold mb-1">
                    Mobile Number (optional)
                  </label>
                  <input
                    type="tel"
                    {...registerForm.register("phone")}
                    className="w-full h-[42px] px-3.5 rounded-[10px] border border-[#D8D3C8] text-[14px]"
                  />
                </div>

                <div>
                  <label className="block text-[13px] font-semibold mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    {...registerForm.register("password")}
                    className="w-full h-[42px] px-3.5 rounded-[10px] border border-[#D8D3C8] text-[14px]"
                  />
                  {registerForm.formState.errors.password && (
                    <p className="text-[12px] text-red-600 mt-1">
                      {registerForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={registerForm.formState.isSubmitting}
                  className="w-full h-[46px] rounded-full bg-[#082617] hover:bg-[#00584B] text-white font-bold text-[14px] cursor-pointer"
                >
                  {registerForm.formState.isSubmitting
                    ? "Creating account..."
                    : "Create Account"}
                </button>
              </form>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E3DCCC]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#082617] text-white flex items-center justify-center">
                  <UserIcon className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="font-heading text-[28px] font-semibold text-[#1C2B26] leading-tight">
                    Welcome, {user.name}
                  </h1>
                  <p className="text-[13px] text-[#5C6B65]">{user.email}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => void handleLogout()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D8D3C8] bg-white hover:border-[#651E2B] text-[13px] font-semibold text-[#1C2B26] cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Log out</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8">
              {/* Order History */}
              <div className="rounded-[16px] bg-white border border-[#E7E1D5] p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-[#00584B]" />
                  <h2 className="font-heading text-[22px] font-semibold text-[#1C2B26]">
                    Order History
                  </h2>
                </div>

                {orders.length === 0 ? (
                  <div className="py-6 text-[14px] text-[#5C6B65] space-y-3">
                    <p>You haven&apos;t placed any orders yet.</p>
                    <Link
                      href="/collections/all-products"
                      className="inline-block px-5 py-2.5 rounded-full bg-[#082617] text-white text-[13px] font-bold"
                    >
                      Start Shopping
                    </Link>
                  </div>
                ) : (
                  <div className="divide-y divide-[#EFECE6]">
                    {orders.map((ord) => (
                      <div key={ord.id} className="py-4 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-[14px] text-[#1C2B26]">
                            #{ord.orderNumber}
                          </span>
                          <span className="text-[12px] px-2.5 py-0.5 rounded-full bg-[#E4F2E4] text-[#0F4D3A] font-semibold">
                            {ord.orderStatus}
                          </span>
                        </div>
                        <p className="text-[12px] text-[#5C6B65]">
                          {formatShortDate(ord.createdAt)} ·{" "}
                          {ord.items
                            .map((i) => `${i.productName} ×${i.quantity}`)
                            .join(", ")}
                        </p>
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-[14px] font-bold text-[#00584B]">
                            {formatINR(ord.totalAmount)}
                          </span>
                          <Link
                            href={`/pages/track-order?order=${encodeURIComponent(
                              ord.orderNumber
                            )}`}
                            className="text-[12px] font-semibold text-[#00584B] underline"
                          >
                            Track Order →
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Saved Address */}
              <div className="rounded-[16px] bg-white border border-[#E7E1D5] p-6 space-y-4">
                <h2 className="font-heading text-[22px] font-semibold text-[#1C2B26]">
                  Default Delivery Address
                </h2>
                <form onSubmit={onSaveAddress} className="space-y-3">
                  <div>
                    <label className="block text-[12px] font-semibold mb-1">
                      Street / House Address
                    </label>
                    <input
                      type="text"
                      required
                      value={addrLine}
                      onChange={(e) => setAddrLine(e.target.value)}
                      className="w-full h-[40px] px-3 rounded-[8px] border border-[#D8D3C8] text-[13px]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[12px] font-semibold mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full h-[40px] px-3 rounded-[8px] border border-[#D8D3C8] text-[13px]"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold mb-1">
                        State
                      </label>
                      <input
                        type="text"
                        required
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        className="w-full h-[40px] px-3 rounded-[8px] border border-[#D8D3C8] text-[13px]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold mb-1">
                      6-Digit PIN Code
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="w-full h-[40px] px-3 rounded-[8px] border border-[#D8D3C8] text-[13px]"
                    />
                  </div>

                  {addressSavedMsg && (
                    <p className="text-[12px] font-semibold text-[#00584B]">
                      {addressSavedMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="h-[42px] px-6 rounded-full bg-[#235A49] hover:bg-[#1C4A3B] text-white text-[13px] font-bold cursor-pointer"
                  >
                    Save Address
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
