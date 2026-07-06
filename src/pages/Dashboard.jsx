import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import SearchBar from '../components/SearchBar';
import FriendDrawer from '../components/FriendDrawer';
import {
  MessageSquare,
  Bell,
  LogOut,
  User,
  Send,
  Paperclip,
  Menu,
  Search,
  ChevronDown,
  ArrowLeft
} from 'lucide-react';
import toast from 'react-hot-toast';

const NexusLogo = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="48" height="48" rx="14" fill="#2563EB"/>
    <path d="M10 14C10 12.3431 11.3431 11 13 11H27C28.6569 11 30 12.3431 30 14V23C30 24.6569 28.6569 26 27 26H20L14 31V26H13C11.3431 26 10 24.6569 10 23V14Z" fill="white" fillOpacity="0.35"/>
    <path d="M18 21C18 19.3431 19.3431 18 21 18H35C36.6569 18 38 19.3431 38 21V30C38 31.6569 36.6569 33 35 33H34V38L28 33H21C19.3431 33 18 31.6569 18 30V21Z" fill="white"/>
  </svg>
);

export default function Dashboard() {
  const {
    user,
    logout,
    friends,
    fetchFriends,
    activeFriend,
    selectFriend,
    messages,
    sendMessage,
    pendingRequests,
    fetchPendingRequests,
    setDrawerOpen,
    isDrawerOpen,
    searchResults,
    searchUsers,
    sendFriendRequest,
    acceptFriendRequest,
    declineFriendRequest
  } = useStore();

  const navigate = useNavigate();
  const [friendSearchText, setFriendSearchText] = useState('');
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [typedMessage, setTypedMessage] = useState('');

  const dropdownRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Search user directory when sidebar search query changes
  useEffect(() => {
    searchUsers(friendSearchText);
  }, [friendSearchText, searchUsers]);

  // Close profile dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Poll friends list periodically to keep last message previews up to date
  useEffect(() => {
    fetchFriends();
    fetchPendingRequests();

    const interval = setInterval(() => {
      fetchFriends();
      fetchPendingRequests();
    }, 10000); // 10s poll for preview updates

    return () => clearInterval(interval);
  }, [fetchFriends, fetchPendingRequests]);

  // Scroll messages viewport to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!typedMessage.trim()) return;

    await sendMessage(typedMessage.trim());
    setTypedMessage('');
  };

  // Filter friend list based on sidebar friend search
  const filteredFriends = friends.filter((friend) =>
    friend.username.toLowerCase().includes(friendSearchText.toLowerCase())
  );

  // Calculate notifications count
  const notificationCount = pendingRequests.incoming?.length || 0;

  return (
    <div className="h-screen flex flex-col bg-[#F8FAFC] font-sans overflow-hidden">
      {/* Top Navbar */}
      <nav className="h-20 border-b border-border bg-surface px-8 flex items-center justify-between flex-shrink-0 z-30 shadow-sm">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
          <NexusLogo size={38} />
          <span className="font-bold text-lg text-text tracking-tight hidden sm:block">Nexus</span>
        </Link>

        {/* Global Search Users Input */}
        <div className="flex-grow max-w-xs md:max-w-md mx-4">
          <SearchBar />
        </div>

        {/* Action Widgets */}
        <div className="flex items-center gap-4">
          {/* Notification Button */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="relative p-2.5 rounded-xl border border-border bg-white hover:bg-background text-secondaryText hover:text-text transition-slate cursor-pointer"
          >
            <Bell className="w-5 h-5" />
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center shadow-sm border-2 border-white animate-pulse">
                {notificationCount}
              </span>
            )}
          </button>

          {/* Profile Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="flex items-center gap-2.5 p-2 rounded-xl border border-border bg-white hover:bg-background transition-slate cursor-pointer"
            >
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.username}
                  className="w-8 h-8 rounded-full object-cover border border-border flex-shrink-0"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {user?.username?.slice(0, 2).toUpperCase()}
                </div>
              )}
              <span className="text-sm font-semibold text-text max-w-[100px] truncate hidden md:block">{user?.username}</span>
              <ChevronDown className="w-4 h-4 text-secondaryText flex-shrink-0" />
            </button>

            {profileDropdownOpen && (
              <div className="absolute right-0 mt-1.5 w-44 bg-surface border border-border rounded-xl shadow-premium z-50 py-1.5 flex flex-col">
                <Link
                  to="/profile"
                  className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-text hover:bg-background transition-slate"
                  onClick={() => setProfileDropdownOpen(false)}
                >
                  <User className="w-4 h-4 text-secondaryText" />
                  View Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-danger hover:bg-red-50 transition-slate w-full text-left"
                >
                  <LogOut className="w-4 h-4 text-danger" />
                  Log Out
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <div className="flex-grow flex overflow-hidden">
        {/* Left Sidebar */}
        <aside className={`w-full md:w-[320px] bg-surface border-r border-border flex flex-col flex-shrink-0 z-20 transition-slate ${activeFriend ? 'hidden md:flex' : 'flex'}`}>
          {/* Sidebar Header & Local Friends Filter */}
          <div className="p-4 border-b border-border flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-secondaryText uppercase tracking-wider">Friends List</span>
              <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                {friends.length}
              </span>
            </div>

            {/* Search Friends input */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9CA3AF]">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="Search friends..."
                value={friendSearchText}
                onChange={(e) => setFriendSearchText(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-border bg-[#F8FAFC] rounded-xl text-sm text-text placeholder:text-[#9CA3AF] focus:outline-none focus:border-primary focus:bg-white transition-slate shadow-sm"
              />
            </div>
          </div>

          {/* Friends List Container */}
          <div className="flex-grow overflow-y-auto p-2 flex flex-col gap-4">
            {/* Friends Section */}
            <div className="flex flex-col gap-1">
              {friendSearchText && (
                <div className="px-2 pb-1 text-[10px] font-bold text-secondaryText uppercase tracking-wider">
                  Friends
                </div>
              )}
              {filteredFriends.length === 0 ? (
                friendSearchText ? (
                  <div className="text-center py-4 text-xs text-secondaryText">
                    No friends match query
                  </div>
                ) : (
                  <div className="text-center py-10 px-4 text-xs text-secondaryText leading-relaxed">
                    No friends added yet.<br />
                    Search users below to get started!
                  </div>
                )
              ) : (
                filteredFriends.map((friend) => {
                  const isActive = activeFriend?._id === friend._id;
                  const initials = friend.username.slice(0, 2).toUpperCase();

                  return (
                    <div
                      key={friend._id}
                      onClick={() => selectFriend(friend)}
                      className={`flex items-center gap-3.5 p-3.5 rounded-premium cursor-pointer transition-slate select-none border ${isActive
                        ? 'bg-primary/5 border-primary/20 text-primary font-medium'
                        : 'border-transparent hover:bg-background hover:border-border'
                        }`}
                    >
                      {/* circular avatar */}
                      {friend.avatar ? (
                        <img
                          src={friend.avatar}
                          alt={friend.username}
                          className="w-11 h-11 rounded-full object-cover border border-border flex-shrink-0"
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center text-sm font-bold flex-shrink-0">
                          {initials}
                        </div>
                      )}

                      {/* user details */}
                      <div className="flex-grow min-w-0">
                        <div className="flex justify-between items-baseline mb-0.5">
                          <span className={`text-sm font-bold truncate ${isActive ? 'text-primary' : 'text-text'}`}>
                            {friend.username}
                          </span>
                          <span className="text-[10px] text-secondaryText flex-shrink-0 font-semibold">
                            {friend.lastMessageTime}
                          </span>
                        </div>
                        <p className="text-xs text-secondaryText truncate leading-normal">
                          {friend.lastMessage}
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Global Directory Search Section */}
            {friendSearchText && (
              <div className="flex flex-col gap-2.5 border-t border-border pt-3 mt-1">
                <div className="px-2 pb-1 text-[10px] font-bold text-secondaryText uppercase tracking-wider">
                  Global Directory
                </div>
                {searchResults.filter(u => !friends.some(f => f._id === u._id)).length === 0 ? (
                  <div className="text-center py-4 text-xs text-secondaryText">
                    No directory matches
                  </div>
                ) : (
                  searchResults
                    .filter(u => !friends.some(f => f._id === u._id))
                    .map((item) => {
                      const initials = item.username.slice(0, 2).toUpperCase();
                      return (
                        <div
                          key={item._id}
                          className="flex items-center justify-between p-2 rounded-premium border border-border bg-surface shadow-sm"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {item.avatar ? (
                              <img
                                src={item.avatar}
                                alt={item.username}
                                className="w-8 h-8 rounded-full object-cover border border-border flex-shrink-0"
                              />
                            ) : (
                              <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center text-[10px] font-bold flex-shrink-0">
                                {initials}
                              </div>
                            )}
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-text truncate">{item.username}</div>
                              <div className="text-[10px] text-secondaryText truncate max-w-[120px]">{item.bio || item.email}</div>
                            </div>
                          </div>

                          <div className="flex-shrink-0">
                            {item.friendshipStatus === 'none' && (
                              <button
                                onClick={() => sendFriendRequest(item._id)}
                                className="py-1 px-2.5 bg-primary hover:bg-primary-hover text-white text-[10px] font-bold rounded-lg shadow-sm transition-slate"
                              >
                                Add
                              </button>
                            )}
                            {item.friendshipStatus === 'pending_sent' && (
                              <span className="text-[9px] font-semibold text-secondaryText bg-background border border-border px-2 py-1 rounded-md select-none">
                                Sent
                              </span>
                            )}
                            {item.friendshipStatus === 'pending_received' && (
                              <div className="flex gap-1">
                                <button
                                  onClick={() => acceptFriendRequest(item.requestId)}
                                  className="py-1 px-1.5 bg-success hover:bg-success/90 text-white text-[9px] font-bold rounded-lg shadow-sm transition-slate"
                                  title="Accept Request"
                                >
                                  ✓
                                </button>
                                <button
                                  onClick={() => declineFriendRequest(item.requestId)}
                                  className="py-1 px-1.5 border border-border bg-white hover:bg-background text-danger hover:border-danger/20 text-[9px] font-bold rounded-lg transition-slate"
                                  title="Decline Request"
                                >
                                  ✗
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })
                )}
              </div>
            )}
          </div>
        </aside>

        {/* Right Content Area */}
        <main className={`flex-grow flex flex-col bg-[#F8FAFC] z-10 overflow-hidden relative ${activeFriend ? 'flex' : 'hidden md:flex'}`}>
          {activeFriend ? (
            // Chat Opened
            <div className="flex-grow flex flex-col overflow-hidden bg-white">
              {/* Chat Header */}
              <div className="h-20 border-b border-border bg-surface px-8 flex items-center justify-between flex-shrink-0 shadow-sm">
                <div className="flex items-center gap-3.5">
                  {/* Mobile Back Button */}
                  <button
                    onClick={() => selectFriend(null)}
                    className="p-2 mr-1.5 rounded-xl border border-border bg-white hover:bg-background text-secondaryText hover:text-text transition-slate md:hidden cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  {activeFriend.avatar ? (
                    <img
                      src={activeFriend.avatar}
                      alt={activeFriend.username}
                      className="w-10 h-10 rounded-full object-cover border border-border flex-shrink-0"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {activeFriend.username.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <h4 className="text-sm font-extrabold text-text tracking-tight">{activeFriend.username}</h4>
                    <p className="text-[11px] text-secondaryText truncate max-w-[180px] sm:max-w-[300px]">
                      {activeFriend.bio || 'Wants to communicate'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Conversation Area */}
              <div className="flex-grow overflow-y-auto p-6 space-y-4 bg-background">
                {messages.length === 0 ? (
                  <div className="flex h-full items-center justify-center">
                    <p className="text-xs font-medium text-secondaryText">No messages yet. Start the conversation!</p>
                  </div>
                ) : (
                  messages.map((msg, index) => {
                    const isOutgoing = msg.sender._id === user?._id;
                    const dateStr = new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

                    return (
                      <div
                        key={msg._id || index}
                        className={`flex ${isOutgoing ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[70%] flex flex-col gap-1 ${isOutgoing ? 'items-end' : 'items-start'
                            }`}
                        >
                          <div
                            className={`p-3 text-sm leading-relaxed rounded-premium shadow-sm ${isOutgoing
                              ? 'bg-primary text-white rounded-tr-none'
                              : 'bg-surface border border-border text-text rounded-tl-none'
                              }`}
                          >
                            {msg.text}
                          </div>
                          <span className="text-[9px] text-secondaryText font-medium px-1">
                            {dateStr}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Bottom Rounded Message Input */}
              <div className="p-3 sm:p-4 border-t border-border bg-surface flex-shrink-0">
                <form
                  onSubmit={handleSendMessage}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={typedMessage}
                    onChange={(e) => setTypedMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 min-w-0 py-2.5 sm:py-3 px-3 sm:px-4 border border-border rounded-premium text-sm sm:text-base placeholder:text-[#9CA3AF] text-text focus:outline-none focus:border-primary transition-slate bg-[#F8FAFC] focus:bg-white"
                  />

                  <button
                    type="submit"
                    className="flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 bg-primary hover:bg-primary-hover text-white rounded-premium shadow-sm transition-slate flex items-center justify-center"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </form>
              </div>
            </div>
          ) : (
            // Beautiful Empty State
            <div className="flex-grow flex flex-col items-center justify-center p-8 text-center bg-white">
              {/* Illustration / Icon Box */}
              <div className="w-20 h-20 rounded-2xl bg-slate-50 border border-border flex items-center justify-center mb-6 shadow-sm">
                <MessageSquare className="w-10 h-10 text-primary stroke-[1.5]" />
              </div>
              <h3 className="text-xl font-bold text-text tracking-tight mb-2">Select a friend</h3>
              <p className="text-sm text-secondaryText max-w-sm leading-relaxed">
                Choose someone from your friends list or use the global directory search above to start chatting.
              </p>
            </div>
          )}
        </main>
      </div>

      {/* Friend Request slide-over drawer */}
      <FriendDrawer />
    </div>
  );
}
