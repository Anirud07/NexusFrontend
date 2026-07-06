import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { ArrowRight, Shield, EyeOff, Zap } from 'lucide-react';

const NexusLogo = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="48" height="48" rx="14" fill="#2563EB"/>
    <path d="M10 14C10 12.3431 11.3431 11 13 11H27C28.6569 11 30 12.3431 30 14V23C30 24.6569 28.6569 26 27 26H20L14 31V26H13C11.3431 26 10 24.6569 10 23V14Z" fill="white" fillOpacity="0.35"/>
    <path d="M18 21C18 19.3431 19.3431 18 21 18H35C36.6569 18 38 19.3431 38 21V30C38 31.6569 36.6569 33 35 33H34V38L28 33H21C19.3431 33 18 31.6569 18 30V21Z" fill="white"/>
  </svg>
);

export default function LandingPage() {
  const { user } = useStore();

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">

      {/* ── Navbar ── */}
      <header className="h-20 border-b border-border bg-surface px-4 sm:px-8 flex items-center justify-between sticky top-0 z-50 shadow-sm">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <NexusLogo size={36} />
          <span className="font-bold text-lg sm:text-xl text-text tracking-tight">Nexus</span>
        </div>

        {/* Nav actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          {user ? (
            <span className="text-sm font-medium text-text flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-semibold text-xs flex-shrink-0">
                {user.username?.charAt(0).toUpperCase()}
              </span>
              <span className="hidden sm:inline">{user.username}</span>
            </span>
          ) : (
            <Link to="/login" className="text-sm font-medium text-secondaryText hover:text-text transition-slate hidden sm:block">
              Sign In
            </Link>
          )}
          <Link
            to={user ? '/dashboard' : '/register'}
            className="h-9 sm:h-10 px-3 sm:px-5 bg-primary hover:bg-primary-hover text-white text-sm font-semibold rounded-xl shadow-sm transition-slate flex items-center gap-1.5 whitespace-nowrap"
          >
            {user ? 'Dashboard' : 'Get Started'}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* ── Hero ── */}
      <main className="flex-grow flex flex-col">
        <section className="px-4 sm:px-8 py-14 sm:py-24 md:py-32 flex flex-col items-center text-center max-w-4xl mx-auto w-full">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-surface text-xs font-medium text-secondaryText mb-6 sm:mb-8 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
            Nexus · Private Messaging, Reimagined
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-text leading-tight mb-4 sm:mb-6">
            A minimalist workspace for{' '}
            <span className="text-primary">private conversations.</span>
          </h1>

          {/* Subtext */}
          <p className="text-base sm:text-lg text-secondaryText max-w-2xl mb-8 sm:mb-10 leading-relaxed px-2">
            No communities. No stories. No typing indicators. Just pure, focus-aligned one-to-one messaging.
          </p>

          {/* CTA buttons — stacked on mobile, row on sm+ */}
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <Link
              to={user ? '/dashboard' : '/register'}
              className="w-full sm:w-auto px-6 py-3.5 bg-primary hover:bg-primary-hover text-white text-sm sm:text-base font-semibold rounded-xl shadow-premium transition-slate flex items-center justify-center gap-2"
            >
              Start Chatting Now
              <ArrowRight className="w-4 h-4" />
            </Link>
            {!user && (
              <Link
                to="/login"
                className="w-full sm:w-auto px-6 py-3.5 border border-border hover:bg-surface text-text text-sm sm:text-base font-medium rounded-xl transition-slate flex items-center justify-center gap-1.5"
              >
                Sign in to your workspace
              </Link>
            )}
          </div>
        </section>

        {/* ── Feature Grid ── */}
        <section className="border-t border-border bg-surface py-14 sm:py-20 px-4 sm:px-8">
          <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12">
            <div className="flex flex-col gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-1">
                <EyeOff className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-base sm:text-lg text-text">Distraction-Free Focus</h3>
              <p className="text-secondaryText text-sm leading-relaxed">
                Stripped of stories, calls, and read receipts. A space built for clear thinking and aligned communication.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-50 border border-green-100 flex items-center justify-center mb-1">
                <Shield className="w-5 h-5 text-success" />
              </div>
              <h3 className="font-semibold text-base sm:text-lg text-text">Absolute Privacy</h3>
              <p className="text-secondaryText text-sm leading-relaxed">
                Direct one-to-one relationships. Conversations are private and sandboxed from social feeds.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center mb-1">
                <Zap className="w-5 h-5 text-orange-500" />
              </div>
              <h3 className="font-semibold text-base sm:text-lg text-text">Real-time Transmission</h3>
              <p className="text-secondaryText text-sm leading-relaxed">
                Instant delivery powered by WebSockets. Fluid, layout-stable rendering on every device.
              </p>
            </div>
          </div>
        </section>

        {/* ── Bottom CTA card ── */}
        <section className="bg-background py-14 sm:py-20 px-4 sm:px-8 flex justify-center">
          <div className="max-w-3xl w-full border border-border bg-surface rounded-2xl p-6 sm:p-10 shadow-premium text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary mb-3 block">Built for deep work</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-text mb-3 sm:mb-4 tracking-tight">
              Inspired by Linear & Notion
            </h2>
            <p className="text-secondaryText text-sm leading-relaxed mb-6 max-w-xl mx-auto">
              Flat surfaces, sharp typography, comfortable padding, and micro-interactions that feel instant.
            </p>
            <Link
              to={user ? '/dashboard' : '/register'}
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-hover text-white text-sm font-semibold rounded-xl shadow-md transition-slate"
            >
              {user ? 'Open Dashboard' : 'Create free account'}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-border bg-surface px-4 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-secondaryText">
        <span>© {new Date().getFullYear()} Nexus Inc. All rights reserved.</span>
        <div className="flex gap-5">
          <a href="#" className="hover:text-text transition-slate">Help Center</a>
          <a href="#" className="hover:text-text transition-slate">Privacy Policy</a>
          <a href="#" className="hover:text-text transition-slate">Terms of Service</a>
        </div>
      </footer>
    </div>
  );
}
