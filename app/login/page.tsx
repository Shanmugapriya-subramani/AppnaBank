"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();

  // Form Client States
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);

  const handleRequestOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (phoneNumber.trim().length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOtpSent(true);
    }, 1200);
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (otpCode.trim().length < 4) {
      setErrorMsg('Please enter the 4-digit validation code.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);

      // Redirect to home dashboard
      setTimeout(() => {
        router.push('/');
      }, 1000);
    }, 1500);
  };

  return (
    <main className="bg-mesh min-h-screen font-body text-on-surface antialiased flex flex-col justify-center items-center relative overflow-hidden px-6 py-12">

      {/* Dynamic Success Alert Banner */}
      {success && (
        <div className="fixed top-8 z-50 bg-secondary text-white px-6 py-3.5 rounded-full shadow-2xl font-bold text-sm flex items-center gap-2 animate-bounce">
          <span className="material-symbols-outlined text-white">verified</span>
          Login Successful! Redirecting to dashboard...
        </div>
      )}

      {/* Floating particles background layout */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute w-12 h-12 left-[10%] bottom-[-5%] bg-secondary/15 rounded-full animate-float"></div>
        <div className="absolute w-24 h-24 left-[30%] bottom-[-10%] bg-primary/10 rounded-full animate-float [animation-delay:1.5s]"></div>
        <div className="absolute w-16 h-16 left-[60%] bottom-[-8%] bg-secondary/10 rounded-full animate-float [animation-delay:0.5s]"></div>
        <div className="absolute w-32 h-32 left-[85%] bottom-[-12%] bg-primary/15 rounded-full animate-float [animation-delay:2.5s]"></div>
      </div>

      {/* Internal Navigation Header */}
      <header className="absolute top-0 left-0 right-0 h-20 bg-white/80 backdrop-blur-md border-b border-outline-variant/30 z-30">
        <div className="flex justify-between items-center w-full px-6 max-w-[1200px] mx-auto h-full">
          <Link href="/" className="flex items-center gap-2">
            {/* <span className="material-symbols-outlined text-secondary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              account_balance
            </span> */}
            <span className="font-display text-2xl font-bold text-primary tracking-tight">
              Appna <span className="text-secondary">Bank</span>
            </span>
          </Link>
          <Link
            href="/"
            className="flex items-center gap-1.5 text-sm font-bold text-primary hover:text-secondary transition-colors"
          >
            <span className="material-symbols-outlined text-lg">arrow_back</span>
            Back to Home
          </Link>
        </div>
      </header>

      {/* Content Form Shell */}
      <div className="w-full max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10 mt-12 md:mt-20">

        {/* Left Side: Trust Vectors */}
        <div className="hidden lg:flex flex-col space-y-8 animate-fade-up">
          <div className="space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-lg bg-secondary-container text-on-secondary-container font-bold text-xs uppercase tracking-wider">
              Secure Access
            </span>
            <h1 className="font-display text-4xl lg:text-5xl font-bold leading-tight text-primary">
              Empowering Your Financial Journey with Appna Bank.
            </h1>
            <p className="text-base text-on-surface-variant max-w-md">
              Secure, accessible, and designed for the next generation of India's workforce.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 max-w-md">
            <div className="flex items-start gap-4 p-5 bg-white/60 backdrop-blur-md rounded-2xl border border-white hover:bg-white/80 transition-all cursor-default">
              <div className="bg-secondary-container text-on-secondary-container p-3 rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">verified_user</span>
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-sm font-bold text-on-surface">Bank-Grade Security</h3>
                <p className="text-[11px] text-on-surface-variant leading-relaxed">Your hard-earned money is protected with world-class encryption.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 bg-white/60 backdrop-blur-md rounded-2xl border border-white hover:bg-white/80 transition-all cursor-default">
              <div className="bg-primary-container text-on-primary-container p-3 rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">trending_up</span>
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-sm font-bold text-on-surface">Smart Savings</h3>
                <p className="text-[11px] text-on-surface-variant leading-relaxed">Grow your Gullak with automated savings goals and financial tips.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Login card details */}
        <div className="flex justify-center lg:justify-end animate-fade-up [animation-delay:0.1s]">
          <div className="login-card bg-white w-full max-w-md rounded-3xl p-6 md:p-8 space-y-8 shadow-2xl border border-outline-variant/30">
            <div className="text-center md:text-left space-y-2">
              <h2 className="font-display text-3xl font-bold text-primary">Welcome Back</h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Log in to manage your savings and explore new opportunities.
              </p>
            </div>

            {/* Error notifications */}
            {errorMsg && (
              <div className="bg-error/5 text-error border border-error/20 p-3 rounded-xl text-xs font-semibold">
                {errorMsg}
              </div>
            )}

            <div className="space-y-6">
              {/* Oauth Section */}
              <button
                onClick={() => {
                  setSuccess(true);
                  setTimeout(() => router.push('/'), 1200);
                }}
                className="w-full flex items-center justify-center gap-3 py-3.5 px-6 bg-white border border-outline-variant rounded-full text-sm font-semibold hover:bg-slate-50 transition-all cursor-pointer shadow-sm active:scale-98"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                </svg>
                <span>Continue with Google</span>
              </button>

              <div className="flex items-center gap-4">
                <hr className="flex-grow border-outline-variant/30" />
                <span className="text-[10px] text-outline font-extrabold uppercase tracking-widest">or</span>
                <hr className="flex-grow border-outline-variant/30" />
              </div>

              {/* Dynamic Telephone / OTP Interactive forms */}
              {!otpSent ? (
                <form onSubmit={handleRequestOTP} className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-on-surface px-1">Phone Number</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-xl">
                        phone_iphone
                      </span>
                      <input
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        className="w-full pl-12 pr-4 py-4 bg-surface rounded-2xl border border-outline-variant/40 focus:border-primary focus:ring-4 focus:ring-primary/5 text-sm transition-all outline-none"
                        placeholder="Enter 10-digit phone number"
                        type="tel"
                        required
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-primary text-white rounded-full font-bold text-sm shadow-lg shadow-primary/20 hover:bg-primary-container active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    ) : (
                      'Request OTP'
                    )}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOTP} className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-on-surface px-1">Enter 4-Digit OTP Code</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-xl">
                        key
                      </span>
                      <input
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 4))}
                        className="w-full pl-12 pr-4 py-4 bg-surface rounded-2xl border border-outline-variant/40 focus:border-primary focus:ring-4 focus:ring-primary/5 text-sm tracking-[1em] font-extrabold text-center transition-all outline-none"
                        placeholder="••••"
                        type="text"
                        maxLength={4}
                        required
                      />
                    </div>
                    <div className="flex justify-between items-center px-1 text-[11px] font-semibold text-on-surface-variant">
                      <span className="text-secondary font-bold">OTP sent successfully!</span>
                      <button
                        type="button"
                        onClick={() => setOtpSent(false)}
                        className="text-primary hover:underline cursor-pointer"
                      >
                        Change phone
                      </button>
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-secondary text-white rounded-full font-bold text-sm shadow-lg shadow-secondary/20 hover:bg-on-secondary-container active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    ) : (
                      'Verify OTP'
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Form Footer links */}
            <div className="text-center space-y-4 pt-6 border-t border-outline-variant/20">
              <p className="text-xs text-on-surface-variant font-medium">
                New to Appna Bank? <a className="text-primary font-bold hover:underline" href="#">Create an Account</a>
              </p>
              <div className="flex justify-center gap-4 text-xs font-semibold text-outline">
                <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
                <span>•</span>
                <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
