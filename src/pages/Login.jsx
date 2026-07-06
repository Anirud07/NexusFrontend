import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';

const NexusLogo = ({ size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="48" height="48" rx="14" fill="#2563EB"/>
    <path d="M10 14C10 12.3431 11.3431 11 13 11H27C28.6569 11 30 12.3431 30 14V23C30 24.6569 28.6569 26 27 26H20L14 31V26H13C11.3431 26 10 24.6569 10 23V14Z" fill="white" fillOpacity="0.35"/>
    <path d="M18 21C18 19.3431 19.3431 18 21 18H35C36.6569 18 38 19.3431 38 21V30C38 31.6569 36.6569 33 35 33H34V38L28 33H21C19.3431 33 18 31.6569 18 30V21Z" fill="white"/>
  </svg>
);

export default function Login() {
  const { login } = useStore();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      return toast.error('Please fill in all fields');
    }

    setIsSubmitting(true);
    const success = await login(email, password);
    setIsSubmitting(false);

    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-between items-center py-8 px-4 font-sans">
      <div className="flex-grow flex items-center justify-center w-full max-w-[480px]">
        <div className="w-full flex flex-col items-center">
          {/* Logo */}
          <div className="mb-4">
            <NexusLogo size={44} />
          </div>
          
          <h2 className="text-2xl font-bold text-text mb-1 tracking-tight">Nexus</h2>
          <p className="text-sm text-secondaryText mb-8">Welcome back. Sign in to your workspace.</p>

          {/* Form Card */}
          <div className="w-full bg-white border border-border rounded-2xl p-5 sm:p-8 shadow-premium">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Email Address */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#374151]" htmlFor="email">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-secondaryText">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-border rounded-xl text-sm text-text placeholder:text-[#9CA3AF] focus:outline-none focus:border-primary transition-slate"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-semibold text-[#374151]" htmlFor="password">
                    Password
                  </label>
                  <a href="#" className="text-xs font-semibold text-primary hover:text-primary-hover transition-slate">
                    Forgot?
                  </a>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-secondaryText">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-3 border border-border rounded-xl text-sm text-text placeholder:text-[#9CA3AF] focus:outline-none focus:border-primary transition-slate"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-secondaryText hover:text-text"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 px-4 bg-primary hover:bg-primary-hover text-white text-sm font-semibold rounded-xl shadow-sm transition-slate flex items-center justify-center gap-1.5 disabled:opacity-75 disabled:cursor-not-allowed mt-2"
              >
                {isSubmitting ? 'Signing In...' : 'Sign In'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="w-full border-t border-border my-5" />

            <p className="text-center text-xs text-secondaryText">
              Don't have an account?{' '}
              <Link to="/register" className="font-semibold text-primary hover:text-primary-hover transition-slate">
                Create one.
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex gap-6 text-xs text-secondaryText">
        <a href="#" className="hover:text-text transition-slate">Help Center</a>
        <a href="#" className="hover:text-text transition-slate">Privacy Policy</a>
        <a href="#" className="hover:text-text transition-slate">Terms of Service</a>
      </div>
    </div>
  );
}
