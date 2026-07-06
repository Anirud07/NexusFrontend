import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { ArrowLeft, MapPin, Link as LinkIcon, Edit3, Check, X, LogOut, Mail } from 'lucide-react';

const NexusLogo = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="48" height="48" rx="14" fill="#2563EB"/>
    <path d="M10 14C10 12.3431 11.3431 11 13 11H27C28.6569 11 30 12.3431 30 14V23C30 24.6569 28.6569 26 27 26H20L14 31V26H13C11.3431 26 10 24.6569 10 23V14Z" fill="white" fillOpacity="0.35"/>
    <path d="M18 21C18 19.3431 19.3431 18 21 18H35C36.6569 18 38 19.3431 38 21V30C38 31.6569 36.6569 33 35 33H34V38L28 33H21C19.3431 33 18 31.6569 18 30V21Z" fill="white"/>
  </svg>
);

export default function Profile() {
  const { user, updateProfile, logout } = useStore();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [username, setUsername] = useState(user?.username || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [location, setLocation] = useState(user?.location || '');
  const [website, setWebsite] = useState(user?.website || '');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    const success = await updateProfile({ username, bio, location, website });
    setIsSaving(false);
    if (success) setIsEditing(false);
  };

  const handleCancel = () => {
    setUsername(user?.username || '');
    setBio(user?.bio || '');
    setLocation(user?.location || '');
    setWebsite(user?.website || '');
    setIsEditing(false);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const initials = user?.username?.slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen bg-[#F0F4F8] flex flex-col font-sans">

      {/* ── Navbar ── */}
      <nav className="h-20 border-b border-border bg-white px-5 sm:px-10 flex items-center justify-between flex-shrink-0 shadow-sm">
        <Link to="/dashboard" className="flex items-center gap-3">
          <NexusLogo size={36} />
          <span className="font-bold text-xl text-text tracking-tight">Nexus</span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl border border-border bg-white hover:bg-[#F8FAFC] text-sm font-semibold text-text shadow-sm transition-slate"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back to Chat</span>
          </Link>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-sm font-semibold text-red-600 shadow-sm transition-slate"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </nav>

      {/* ── Page body ── */}
      <main className="flex-grow flex items-center justify-center px-4 py-10 sm:py-16">
        <div className="w-full max-w-sm sm:max-w-md">

          {!isEditing ? (
            /* ──────────── VIEW MODE ──────────── */
            <div className="bg-white rounded-3xl shadow-xl border border-border overflow-hidden">

              {/* Gradient header */}
              <div className="bg-gradient-to-br from-primary to-blue-500 px-6 pt-10 pb-16 flex flex-col items-center text-center">
                {/* Avatar */}
                <div className="relative mb-4">
                  {user?.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.username}
                      className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-lg"
                    />
                  ) : (
                    <div className="w-28 h-28 rounded-full bg-white/20 border-4 border-white shadow-lg flex items-center justify-center text-white text-4xl font-bold">
                      {initials}
                    </div>
                  )}
                </div>

                {/* Name & email */}
                <h1 className="text-2xl font-bold text-white tracking-tight">{user?.username}</h1>
                <p className="text-blue-100 text-sm mt-1 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" />
                  {user?.email}
                </p>
              </div>

              {/* White details section */}
              <div className="px-6 -mt-8 pb-6 flex flex-col gap-5">
                {/* Bio card floating over gradient */}
                <div className="bg-white rounded-2xl border border-border shadow-md p-4">
                  {user?.bio ? (
                    <p className="text-sm text-text leading-relaxed text-center">{user.bio}</p>
                  ) : (
                    <p className="text-sm text-secondaryText text-center italic">No bio yet — add one!</p>
                  )}
                </div>

                {/* Location & Website */}
                {(user?.location || user?.website) && (
                  <div className="flex flex-col gap-2">
                    {user?.location && (
                      <div className="flex items-center gap-2.5 text-sm text-secondaryText">
                        <span className="w-8 h-8 rounded-lg bg-[#F0F4F8] flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-4 h-4 text-primary" />
                        </span>
                        {user.location}
                      </div>
                    )}
                    {user?.website && (
                      <a
                        href={`https://${user.website}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2.5 text-sm text-primary hover:text-primary-hover transition-slate"
                      >
                        <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <LinkIcon className="w-4 h-4 text-primary" />
                        </span>
                        {user.website}
                      </a>
                    )}
                  </div>
                )}

                {/* Edit button */}
                <button
                  onClick={() => setIsEditing(true)}
                  className="w-full flex items-center justify-center gap-2 h-11 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-semibold shadow-md transition-slate"
                >
                  <Edit3 className="w-4 h-4" />
                  Edit Profile
                </button>
              </div>
            </div>

          ) : (
            /* ──────────── EDIT MODE ──────────── */
            <div className="bg-white rounded-3xl shadow-xl border border-border overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-br from-primary to-blue-500 px-6 py-6 flex items-center justify-between">
                <h2 className="text-lg font-bold text-white">Edit Profile</h2>
                <button
                  onClick={handleCancel}
                  className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-slate"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSave} className="p-5 sm:p-6 flex flex-col gap-4">

                {/* Username */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-secondaryText uppercase tracking-widest">Username</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-4 py-3 border border-border rounded-xl text-sm text-text bg-[#F0F4F8] focus:outline-none focus:border-primary focus:bg-white transition-slate"
                    required
                  />
                </div>

                {/* Bio */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-secondaryText uppercase tracking-widest">Bio</label>
                  <textarea
                    placeholder="Tell people a little about yourself…"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 border border-border rounded-xl text-sm text-text bg-[#F0F4F8] focus:outline-none focus:border-primary focus:bg-white transition-slate resize-none"
                  />
                </div>

                {/* Location */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-secondaryText uppercase tracking-widest">Location</label>
                  <input
                    type="text"
                    placeholder="City, Country"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-4 py-3 border border-border rounded-xl text-sm text-text bg-[#F0F4F8] focus:outline-none focus:border-primary focus:bg-white transition-slate"
                  />
                </div>

                {/* Website */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-secondaryText uppercase tracking-widest">Website</label>
                  <input
                    type="text"
                    placeholder="yoursite.com"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="w-full px-4 py-3 border border-border rounded-xl text-sm text-text bg-[#F0F4F8] focus:outline-none focus:border-primary focus:bg-white transition-slate"
                  />
                </div>

                {/* Buttons */}
                <div className="flex gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="flex-1 h-11 rounded-xl border border-border bg-[#F0F4F8] hover:bg-[#E8EEF4] text-sm font-semibold text-secondaryText transition-slate"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="flex-1 h-11 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-semibold shadow-md transition-slate disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    <Check className="w-4 h-4" />
                    {isSaving ? 'Saving…' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
