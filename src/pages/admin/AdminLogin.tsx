import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import {
  LockKeyhole,
  Mail,
  ArrowLeft,
  AlertCircle,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react'

import { adminLogin } from '../../services/authService'

function AdminLogin() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setLoading(true)
    setError('')

    try {
      await adminLogin(email.trim(), password)
      navigate('/admin/dashboard', { replace: true })
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Login failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-white px-4 py-7 sm:px-8 sm:py-12">

      <div className="mx-auto flex min-h-[calc(100vh-56px)] max-w-[1250px] items-center justify-center">

        <div className="grid w-full overflow-hidden rounded-[28px] border border-slate-100 bg-white shadow-[0_25px_90px_rgba(13,39,62,0.10)] lg:min-h-[690px] lg:grid-cols-[1.05fr_0.95fr]">

          {/* =================================
              LEFT BRANDING PANEL
          ================================= */}

          <section className="relative flex min-h-[520px] flex-col overflow-hidden bg-[#0D273E] p-7 text-white sm:p-10 lg:p-12">

            {/* Background Decorations */}
            <div className="pointer-events-none absolute -right-32 -top-32 h-[400px] w-[400px] rounded-full border border-white/10" />

            <div className="pointer-events-none absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full border border-[#D4AF65]/20" />

            <div className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-[#B88E39]/10 blur-[100px]" />

            {/* Back Link */}
            <Link
              to="/"
              className="relative z-10 inline-flex w-fit items-center gap-3 text-sm font-medium text-white/75 transition-colors duration-300 hover:text-[#D4AF65]"
            >
              <ArrowLeft size={18} />
              Back to Website
            </Link>

            {/* Main Heading */}
            <div className="relative z-10 mt-12 sm:mt-16 lg:mt-14">

              <div className="mb-5 flex items-center gap-3">
                <span className="h-[2px] w-9 bg-[#D4AF65]" />

                <span className="text-[10px] font-bold tracking-[0.3em] text-[#D4AF65]">
                  123SIGNART / ADMIN PORTAL
                </span>
              </div>

              <h2 className="max-w-lg text-4xl font-black leading-[1.13] tracking-tight sm:text-5xl">
                Your Business.
                <span className="heading-script block text-[#D4AF65]">
                  Your Control.
                </span>
                One Dashboard.
              </h2>

              <p className="mt-6 max-w-md text-sm leading-7 text-white/60 sm:text-base">
                Manage your website, enquiries and projects
                with one simple and powerful administration
                experience.
              </p>
            </div>

            {/* Signage Visual */}
            <div className="relative z-10 mt-auto pt-12">

              <div className="relative mx-auto max-w-[430px]">

                {/* Back Shadow Layer */}
                <div className="absolute -inset-3 rotate-2 rounded-2xl bg-[#B88E39]/20 blur-sm" />

                {/* Signboard */}
                <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#193A53] to-[#071827] p-6 shadow-2xl sm:p-8">

                  <div className="mb-7 flex items-center justify-between">
                    <span className="text-[9px] font-bold tracking-[0.25em] text-[#D4AF65]">
                      PREMIUM BRANDING
                    </span>

                    <span className="rounded-full border border-[#D4AF65]/30 px-3 py-1 text-[8px] font-bold tracking-widest text-[#D4AF65]">
                      123 / SA
                    </span>
                  </div>

                  {/* 3D Signage Typography */}
                  <div className="relative border-l-[3px] border-[#D4AF65] pl-5">

                    <p className="text-xs font-semibold tracking-[0.35em] text-white/50">
                      YOUR BRAND
                    </p>

                    <h3 className="mt-2 text-4xl font-black tracking-tight text-white sm:text-5xl">
                      SIGN<span className="text-[#D4AF65]">ART</span>
                    </h3>

                    <p className="mt-3 text-[9px] font-medium tracking-[0.24em] text-white/45">
                      DESIGN · PRINT · CREATE
                    </p>
                  </div>

                  {/* Bottom Details */}
                  <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">

                    <div>
                      <p className="text-[8px] tracking-widest text-white/40">
                        ALL WORK
                      </p>

                      <p className="mt-1 text-[10px] font-bold text-white">
                        ADVANCE SOLUTION
                      </p>
                    </div>

                    <ArrowUpRight
                      size={24}
                      className="text-[#D4AF65]"
                    />
                  </div>

                </div>
              </div>

              <p className="mt-6 text-center text-[9px] font-semibold tracking-[0.25em] text-white/35">
                BUILT FOR CREATIVE BUSINESSES
              </p>

            </div>
          </section>

          {/* =================================
              RIGHT LOGIN PANEL
          ================================= */}

          <section className="flex items-center justify-center bg-white px-6 py-12 sm:px-12 lg:px-14 lg:py-16">

            <div className="w-full max-w-[390px]">

              {/* Brand */}
              <div className="mb-9 flex flex-col items-center text-center">

                <div className="mb-4 flex items-center justify-center gap-2">
                  <span className="text-2xl font-black tracking-tighter text-[#0D273E]">
                    <span className="text-[#B88E39]">123</span>SIGNART
                  </span>
                </div>

                <div className="mb-7 h-[3px] w-12 rounded-full bg-[#B88E39]" />

                <h1 className="text-3xl font-black tracking-tight text-[#0D273E] sm:text-4xl">
                  Welcome Back
                </h1>

                <p className="mt-3 text-sm text-slate-400">
                  Please login to your account
                </p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleLogin} className="space-y-5">

                {/* Email */}
                <div>
                  <label
                    htmlFor="admin-email"
                    className="mb-2 block text-xs font-bold text-[#0D273E]"
                  >
                    Email Address
                  </label>

                  <div className="group relative">

                    <Mail
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors duration-300 group-focus-within:text-[#B88E39]"
                    />

                    <input
                      id="admin-email"
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="Enter your email address"
                      required
                      autoComplete="username"
                      className="h-[58px] w-full rounded-xl border border-transparent bg-[#F4F6F9] pl-12 pr-4 text-sm text-[#0D273E] outline-none transition-all duration-300 placeholder:text-slate-400 hover:bg-[#F0F2F6] focus:border-[#B88E39] focus:bg-white focus:ring-4 focus:ring-[#B88E39]/10"
                    />

                  </div>
                </div>

                {/* Password */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="admin-password"
                      className="text-xs font-bold text-[#0D273E]"
                    >
                      Password
                    </label>
                  </div>

                  <div className="group relative">

                    <LockKeyhole
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors duration-300 group-focus-within:text-[#B88E39]"
                    />

                    <input
                      id="admin-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Enter your password"
                      required
                      autoComplete="current-password"
                      className="h-[58px] w-full rounded-xl border border-transparent bg-[#F4F6F9] pl-12 pr-12 text-sm text-[#0D273E] outline-none transition-all duration-300 placeholder:text-slate-400 hover:bg-[#F0F2F6] focus:border-[#B88E39] focus:bg-white focus:ring-4 focus:ring-[#B88E39]/10"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors duration-300 hover:text-[#B88E39]"
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>

                  </div>
                </div>

                {/* Error */}
                {error && (
                  <div className="flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
                    <AlertCircle size={18} className="mt-0.5 shrink-0" />

                    <p className="leading-6">{error}</p>
                  </div>
                )}

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group flex h-[58px] w-full items-center justify-center gap-3 rounded-xl bg-[#B88E39] text-sm font-bold text-white shadow-lg shadow-[#B88E39]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0D273E] hover:shadow-[#0D273E]/20 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? 'SIGNING IN...' : 'LOGIN TO DASHBOARD'}

                  {!loading && (
                    <ArrowUpRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  )}
                </button>

              </form>

              {/* Security */}
              <div className="mt-9 flex items-center justify-center gap-2 border-t border-slate-100 pt-6">
                <ShieldCheck
                  size={16}
                  className="text-[#B88E39]"
                />

                <p className="text-xs text-slate-400">
                  Secure login · Authorised access only
                </p>
              </div>

            </div>
          </section>

        </div>
      </div>
    </main>
  )
}

export default AdminLogin