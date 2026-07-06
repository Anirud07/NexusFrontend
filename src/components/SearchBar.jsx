import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../store/useStore';
import { Search, UserPlus, Check, Clock, MessageSquare, X } from 'lucide-react';

export default function SearchBar() {
  const { 
    searchQuery, 
    searchResults, 
    searchUsers, 
    sendFriendRequest, 
    selectFriend, 
    setDrawerOpen 
  } = useStore();
  
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const val = e.target.value;
    searchUsers(val);
    setIsOpen(true);
  };

  const handleSelectUser = (user) => {
    if (user.friendshipStatus === 'accepted') {
      selectFriend(user);
      setIsOpen(false);
    }
  };

  const clearSearch = () => {
    searchUsers('');
    setIsOpen(false);
  };

  return (
    <div className="relative w-full max-w-md font-sans" ref={dropdownRef}>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9CA3AF]">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          placeholder="Search users..."
          value={searchQuery}
          onChange={handleInputChange}
          onFocus={() => setIsOpen(true)}
          className="w-full pl-10 pr-10 py-2.5 border border-border bg-[#F8FAFC] rounded-xl text-sm text-text placeholder:text-[#9CA3AF] focus:outline-none focus:border-primary focus:bg-white transition-slate shadow-sm"
        />
        {searchQuery && (
          <button 
            onClick={clearSearch}
            className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-secondaryText hover:text-text"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Search results dropdown */}
      {isOpen && searchQuery && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-surface border border-border rounded-xl shadow-premium z-50 py-2 max-h-80 overflow-y-auto">
          {searchResults.length === 0 ? (
            <div className="text-center py-6 text-xs text-secondaryText font-medium">
              No users found matching "{searchQuery}"
            </div>
          ) : (
            <div className="flex flex-col">
              <div className="px-3.5 pb-1.5 pt-0.5 text-[10px] font-bold text-secondaryText uppercase tracking-wider">
                Users Directory
              </div>
              {searchResults.map((user) => {
                // Get initials if no avatar
                const initials = user.username.slice(0, 2).toUpperCase();
                
                return (
                  <div
                    key={user._id}
                    className={`flex items-center justify-between px-3.5 py-2.5 hover:bg-background transition-slate cursor-pointer ${
                      user.friendshipStatus === 'accepted' ? 'hover:bg-background' : ''
                    }`}
                    onClick={() => handleSelectUser(user)}
                  >
                    <div className="flex items-center gap-3">
                      {user.avatar ? (
                        <img
                          src={user.avatar}
                          alt={user.username}
                          className="w-9 h-9 rounded-full object-cover border border-border"
                        />
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center text-xs font-bold">
                          {initials}
                        </div>
                      )}
                      <div>
                        <div className="text-sm font-semibold text-text">{user.username}</div>
                        <div className="text-xs text-secondaryText truncate max-w-[200px]">
                          {user.bio || user.email}
                        </div>
                      </div>
                    </div>

                    {/* Action buttons based on relation state */}
                    <div onClick={(e) => e.stopPropagation()}>
                      {user.friendshipStatus === 'none' && (
                        <button
                          onClick={() => sendFriendRequest(user._id)}
                          className="flex items-center gap-1.5 py-1.5 px-3 bg-primary hover:bg-primary-hover text-white text-xs font-semibold rounded-lg shadow-sm transition-slate"
                        >
                          <UserPlus className="w-4 h-4" />
                          Add Friend
                        </button>
                      )}
                      {user.friendshipStatus === 'pending_sent' && (
                        <span className="flex items-center gap-1 text-[11px] font-semibold text-secondaryText bg-background border border-border px-2.5 py-1.5 rounded-lg select-none">
                          <Clock className="w-4 h-4" />
                          Requested
                        </span>
                      )}
                      {user.friendshipStatus === 'pending_received' && (
                        <button
                          onClick={() => setDrawerOpen(true)}
                          className="flex items-center gap-1 py-1.5 px-2.5 bg-success hover:bg-success/90 text-white text-xs font-semibold rounded-lg shadow-sm transition-slate"
                        >
                          Review Request
                        </button>
                      )}
                      {user.friendshipStatus === 'accepted' && (
                        <span className="flex items-center gap-1 text-[11px] font-semibold text-[#22C55E] bg-[#DCFCE7] border border-[#BBF7D0] px-2.5 py-1.5 rounded-lg select-none">
                          <Check className="w-4 h-4" />
                          Friends
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
