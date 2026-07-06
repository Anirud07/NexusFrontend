import React from 'react';
import { useStore } from '../store/useStore';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Check, Trash2, Clock, Inbox, Send } from 'lucide-react';

export default function FriendDrawer() {
  const { 
    isDrawerOpen, 
    setDrawerOpen, 
    pendingRequests, 
    acceptFriendRequest, 
    declineFriendRequest 
  } = useStore();

  const handleDecline = (requestId) => {
    declineFriendRequest(requestId);
  };

  const handleAccept = (requestId) => {
    acceptFriendRequest(requestId);
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-text z-40"
          />

          {/* Slide-over panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-[360px] bg-surface shadow-drawer border-l border-border z-50 flex flex-col font-sans"
          >
            {/* Header */}
            <div className="p-6 border-b border-border flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg text-text">Friend Requests</h3>
                <p className="text-xs text-secondaryText">Manage your private chat invites</p>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="p-1.5 rounded-lg border border-border hover:bg-background text-secondaryText hover:text-text transition-slate"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable list */}
            <div className="flex-grow overflow-y-auto p-6 flex flex-col gap-6">
              {/* Incoming Requests */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 text-xs font-bold text-secondaryText uppercase tracking-wider">
                  <Inbox className="w-4 h-4" />
                  Incoming ({pendingRequests.incoming?.length || 0})
                </div>

                {pendingRequests.incoming?.length === 0 ? (
                  <div className="text-center py-6 border border-dashed border-border rounded-xl text-xs text-secondaryText font-medium">
                    No incoming invitations
                  </div>
                ) : (
                  <div className="flex flex-col gap-2.5">
                    {pendingRequests.incoming.map((req) => {
                      const user = req.sender;
                      const initials = user.username.slice(0, 2).toUpperCase();
                      return (
                        <div
                          key={req._id}
                          className="p-3 border border-border rounded-xl bg-[#F8FAFC] flex flex-col gap-3"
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
                              <div className="text-xs text-secondaryText truncate max-w-[180px]">
                                {user.bio || 'Wants to chat'}
                              </div>
                            </div>
                          </div>

                           <div className="flex gap-2">
                            <button
                              onClick={() => handleAccept(req._id)}
                              className="flex-grow flex items-center justify-center gap-1 py-1.5 bg-primary hover:bg-primary-hover text-white text-xs font-semibold rounded-lg shadow-sm transition-slate"
                            >
                              <Check className="w-4 h-4" />
                              Accept
                            </button>
                            <button
                              onClick={() => handleDecline(req._id)}
                              className="flex-grow flex items-center justify-center gap-1 py-1.5 border border-border bg-white hover:bg-background text-danger hover:border-danger/20 text-xs font-semibold rounded-lg transition-slate"
                            >
                              <X className="w-4 h-4" />
                              Decline
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Divider */}
              <div className="border-t border-border" />

              {/* Outgoing Requests */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 text-xs font-bold text-secondaryText uppercase tracking-wider">
                  <Send className="w-4 h-4" />
                  Outgoing ({pendingRequests.outgoing?.length || 0})
                </div>

                {pendingRequests.outgoing?.length === 0 ? (
                  <div className="text-center py-6 border border-dashed border-border rounded-xl text-xs text-secondaryText font-medium">
                    No pending sent invitations
                  </div>
                ) : (
                  <div className="flex flex-col gap-2.5">
                    {pendingRequests.outgoing.map((req) => {
                      const user = req.receiver;
                      const initials = user.username.slice(0, 2).toUpperCase();
                      return (
                        <div
                          key={req._id}
                          className="p-3 border border-border rounded-xl bg-surface flex items-center justify-between"
                        >
                          <div className="flex items-center gap-3">
                            {user.avatar ? (
                              <img
                                src={user.avatar}
                                alt={user.username}
                                className="w-8 h-8 rounded-full object-cover border border-border"
                              />
                            ) : (
                              <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center text-xs font-bold">
                                {initials}
                              </div>
                            )}
                            <div>
                              <div className="text-xs font-semibold text-text">{user.username}</div>
                              <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-secondaryText bg-background border border-border px-1.5 py-0.5 rounded-md mt-0.5 select-none">
                                <Clock className="w-4 h-4" />
                                Pending
                              </span>
                            </div>
                          </div>

                          <button
                            onClick={() => handleDecline(req._id)}
                            title="Cancel Request"
                            className="p-1.5 rounded-lg border border-border hover:bg-background text-secondaryText hover:text-danger transition-slate"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
