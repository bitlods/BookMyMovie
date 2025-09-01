import React, { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import toast from "react-hot-toast";
import {
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { serverUrl } from "../utils/Infos";

const ForgetPasswordSchema = z
  .object({
    email: z.string().email("Invalid email"),
    phoneNo: z.string().min(10, "Phone number must be 10 digits"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Confirm password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default function ForgetPassword() {
  const navigate = useNavigate();
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    watch,
    reset,
  } = useForm({
    resolver: zodResolver(ForgetPasswordSchema),
    mode: "onChange",
    defaultValues: { email: "", phoneNo: "", password: "", confirmPassword: "" },
  });

  const passwordValue = watch("password");

  // simple password strength heuristic
  const strength = useMemo(() => {
    if (!passwordValue) return 0;
    let score = 0;
    if (passwordValue.length >= 8) score++;
    if (/[A-Z]/.test(passwordValue)) score++;
    if (/[a-z]/.test(passwordValue)) score++;
    if (/\d/.test(passwordValue)) score++;
    if (/[^A-Za-z0-9]/.test(passwordValue)) score++;
    return score; // 0 - 5
  }, [passwordValue]);

  const strengthLabel = ["Very Weak", "Weak", "Okay", "Good", "Strong", "Elite"][strength];
  const strengthWidth = `${(strength / 5) * 100}%`;

  const onSubmit = async (data) => {
    try {
      // Backend expects: email, phoneNo, password
      const payload = {
        email: data.email.trim(),
        phoneNo: data.phoneNo.trim(),
        password: data.password.trim(),
      };

      
      await axios.post(`${serverUrl}auth/forget`, payload);

      toast.success("Password reset successful 🎉 Please log in.");
      reset();
      navigate("/login");
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data ||
        "Unable to reset password. Please verify email/phone and try again.";
      toast.error(msg);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 flex items-center justify-center px-4">
      {/* Glass Card */}
      <div className="w-full max-w-md bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-6 md:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition"
          >
            <ArrowLeft size={18} />
            Back to Login
          </Link>
          <div className="flex items-center gap-2 text-indigo-300">
            <ShieldCheck size={20} />
            <span className="text-sm">Secure Reset</span>
          </div>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
          Forgot your password?
        </h1>
        <p className="text-slate-300 mb-6">
          Enter your <span className="font-medium text-white">email</span> and{" "}
          <span className="font-medium text-white">phone number</span> to verify your identity, then set a new password.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Email */}
          <div>
            <label className="text-sm text-slate-200 mb-2 block">Email</label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2">
                <Mail className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="email"
                placeholder="you@example.com"
                className={`w-full pl-10 pr-3 py-3 rounded-xl bg-slate-900/80 border ${
                  errors.email ? "border-red-500" : "border-slate-700"
                } text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/80`}
                {...register("email")}
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="text-sm text-slate-200 mb-2 block">Phone Number</label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2">
                <Phone className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="tel"
                placeholder="10-digit phone number"
                className={`w-full pl-10 pr-3 py-3 rounded-xl bg-slate-900/80 border ${
                  errors.phoneNo ? "border-red-500" : "border-slate-700"
                } text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/80`}
                {...register("phoneNo")}
              />
            </div>
            {errors.phoneNo && (
              <p className="mt-1 text-sm text-red-400">{errors.phoneNo.message}</p>
            )}
          </div>

          {/* New Password */}
          <div>
            <label className="text-sm text-slate-200 mb-2 block">New Password</label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2">
                <Lock className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type={showPwd ? "text" : "password"}
                placeholder="Create a strong password"
                className={`w-full pl-10 pr-10 py-3 rounded-xl bg-slate-900/80 border ${
                  errors.password ? "border-red-500" : "border-slate-700"
                } text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/80`}
                {...register("password")}
              />
              <button
                type="button"
                aria-label="Toggle password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                onClick={() => setShowPwd((v) => !v)}
              >
                {showPwd ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-sm text-red-400">{errors.password.message}</p>
            )}

            {/* Strength Meter */}
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs text-slate-300 mb-1">
                <span>Password Strength</span>
                <span className="font-medium">{strengthLabel}</span>
              </div>
              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all`}
                  style={{
                    width: strengthWidth,
                    background:
                      strength <= 2
                        ? "#ef4444" // red
                        : strength === 3
                        ? "#f59e0b" // amber
                        : "#22c55e", // green
                  }}
                />
              </div>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="text-sm text-slate-200 mb-2 block">Confirm Password</label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2">
                <Lock className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type={showConfirmPwd ? "text" : "password"}
                placeholder="Re-enter your new password"
                className={`w-full pl-10 pr-10 py-3 rounded-xl bg-slate-900/80 border ${
                  errors.confirmPassword ? "border-red-500" : "border-slate-700"
                } text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/80`}
                {...register("confirmPassword")}
              />
              <button
                type="button"
                aria-label="Toggle password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                onClick={() => setShowConfirmPwd((v) => !v)}
              >
                {showConfirmPwd ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="mt-1 text-sm text-red-400">{errors.confirmPassword.message}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting || !isValid}
            className={`w-full py-3 rounded-xl font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500/80 ${
              isSubmitting || !isValid
                ? "bg-indigo-600/50 text-white/70 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700 text-white"
            }`}
          >
            {isSubmitting ? "Resetting..." : "Reset Password"}
          </button>

          {/* Footer helper */}
          <p className="text-center text-slate-300 text-sm mt-3">
            Remembered your password?{" "}
            <Link to="/login" className="text-indigo-300 hover:text-white underline">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
