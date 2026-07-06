import { create } from 'zustand';
import axios from 'axios';
import io from 'socket.io-client';
import toast from 'react-hot-toast';

const API_URL = import.meta.env.VITE_API_URL;
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL;

// Create Axios Instance with Credentials
export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

// Attach Bearer token from localStorage to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const useStore = create((set, get) => ({
  user: null,
  friends: [],
  pendingRequests: { incoming: [], outgoing: [] },
  activeFriend: null,
  messages: [],
  socket: null,
  isDrawerOpen: false,
  searchQuery: '',
  searchResults: [],
  isLoadingUser: true,

  // Initialize socket connection
  initSocket: (userId) => {
    const existingSocket = get().socket;
    if (existingSocket) return;

    const socket = io(SOCKET_URL, {
      withCredentials: true,
    });

    socket.emit('setup', userId);

    socket.on('newMessage', (message) => {
      const { activeFriend, friends, loadMessages } = get();

      // If the message is from our active chat, append it
      if (activeFriend && (message.sender._id === activeFriend._id || message.receiver._id === activeFriend._id)) {
        set((state) => ({
          messages: [...state.messages, message],
        }));
      } else {
        // Otherwise, show a toast notification
        toast.success(`New message from ${message.sender.username}: ${message.text.substring(0, 30)}...`);
      }

      // Refresh friends list to update previews
      get().fetchFriends();
    });

    socket.on('friendRequestReceived', (request) => {
      get().fetchPendingRequests();
      toast.success(`${request.sender.username} sent you a friend request!`);
    });

    socket.on('friendRequestAccepted', () => {
      get().fetchFriends();
      get().fetchPendingRequests();
      toast.success(`Friend request accepted. You can now chat!`);
    });

    socket.on('friendRequestDeclined', () => {
      get().fetchPendingRequests();
    });

    set({ socket });
  },

  disconnectSocket: () => {
    const { socket } = get();
    if (socket) {
      socket.disconnect();
      set({ socket: null });
    }
  },

  // Auth actions
  setUser: (user) => set({ user }),

  fetchProfile: async () => {
    try {
      set({ isLoadingUser: true });
      const res = await api.get('/auth/profile');
      set({ user: res.data, isLoadingUser: false });
      get().initSocket(res.data._id);
      get().fetchFriends();
      get().fetchPendingRequests();
    } catch (error) {
      set({ user: null, isLoadingUser: false });
    }
  },

  register: async (username, email, password) => {
    try {
      const res = await api.post('/auth/register', { username, email, password });
      if (res.data.token) localStorage.setItem('token', res.data.token);
      set({ user: res.data });
      get().initSocket(res.data._id);
      toast.success('Account created successfully');
      return true;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Registration failed';
      toast.error(msg);
      return false;
    }
  },

  login: async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      if (res.data.token) localStorage.setItem('token', res.data.token);
      set({ user: res.data });
      get().initSocket(res.data._id);
      get().fetchFriends();
      get().fetchPendingRequests();
      toast.success('Signed in successfully');
      return true;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Invalid credentials';
      toast.error(msg);
      return false;
    }
  },

  logout: async () => {
    try {
      await api.post('/auth/logout');
      localStorage.removeItem('token');
      get().disconnectSocket();
      set({
        user: null,
        friends: [],
        pendingRequests: { incoming: [], outgoing: [] },
        activeFriend: null,
        messages: [],
        searchResults: [],
        searchQuery: '',
      });
      toast.success('Signed out successfully');
    } catch (error) {
      localStorage.removeItem('token');
      toast.error('Logout failed');
    }
  },

  updateProfile: async (profileData) => {
    try {
      const res = await api.put('/auth/profile', profileData);
      set({ user: res.data });
      toast.success('Profile updated');
      return true;
    } catch (error) {
      toast.error('Failed to update profile');
      return false;
    }
  },

  // Friends Actions
  fetchFriends: async () => {
    try {
      const res = await api.get('/friends/list');
      // For each friend, fetch their last message if any to show previews
      const friendsWithPreview = await Promise.all(
        res.data.map(async (friend) => {
          try {
            const msgRes = await api.get(`/messages/${friend._id}`);
            const lastMsg = msgRes.data[msgRes.data.length - 1];
            return {
              ...friend,
              lastMessage: lastMsg ? lastMsg.text : 'No messages yet',
              lastMessageTime: lastMsg ? new Date(lastMsg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '',
              lastMessageTimestamp: lastMsg ? new Date(lastMsg.createdAt) : new Date(0),
            };
          } catch (e) {
            return { ...friend, lastMessage: '', lastMessageTime: '', lastMessageTimestamp: new Date(0) };
          }
        })
      );

      // Sort friends by last message timestamp (most recent first)
      friendsWithPreview.sort((a, b) => b.lastMessageTimestamp - a.lastMessageTimestamp);

      set({ friends: friendsWithPreview });
    } catch (error) {
      console.error('Fetch friends failed', error);
    }
  },

  fetchPendingRequests: async () => {
    try {
      const res = await api.get('/friends/pending');
      set({ pendingRequests: res.data });
    } catch (error) {
      console.error('Fetch pending requests failed', error);
    }
  },

  selectFriend: async (friend) => {
    set({ activeFriend: friend });
    if (friend) {
      get().loadMessages(friend._id);
    } else {
      set({ messages: [] });
    }
  },

  loadMessages: async (friendId) => {
    try {
      const res = await api.get(`/messages/${friendId}`);
      set({ messages: res.data });
    } catch (error) {
      console.error('Load messages failed', error);
    }
  },

  sendMessage: async (text) => {
    const { activeFriend } = get();
    if (!activeFriend) return;
    try {
      const res = await api.post('/messages', {
        receiverId: activeFriend._id,
        text,
      });
      set((state) => ({
        messages: [...state.messages, res.data],
      }));
      get().fetchFriends(); // update left sidebar preview
    } catch (error) {
      toast.error('Failed to send message');
    }
  },

  // Search and Add Friend Actions
  searchUsers: async (query) => {
    set({ searchQuery: query });
    if (!query) {
      set({ searchResults: [] });
      return;
    }
    try {
      const res = await api.get(`/friends/search?q=${query}`);
      set({ searchResults: res.data });
    } catch (error) {
      console.error('Search failed', error);
    }
  },

  sendFriendRequest: async (userId) => {
    try {
      await api.post('/friends/request', { receiverId: userId });
      toast.success('Friend request sent');

      // Update state local list status
      set((state) => ({
        searchResults: state.searchResults.map((user) =>
          user._id === userId ? { ...user, friendshipStatus: 'pending_sent' } : user
        ),
      }));
      get().fetchPendingRequests();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send request');
    }
  },

  acceptFriendRequest: async (requestId) => {
    try {
      await api.put(`/friends/request/${requestId}/accept`);
      toast.success('Request accepted');
      get().fetchPendingRequests();
      get().fetchFriends();
      // Re-trigger search to update status if query exists
      const { searchQuery } = get();
      if (searchQuery) get().searchUsers(searchQuery);
    } catch (error) {
      toast.error('Failed to accept request');
    }
  },

  declineFriendRequest: async (requestId) => {
    try {
      await api.delete(`/friends/request/${requestId}/decline`);
      toast.success('Request declined');
      get().fetchPendingRequests();
      // Re-trigger search to update status if query exists
      const { searchQuery } = get();
      if (searchQuery) get().searchUsers(searchQuery);
    } catch (error) {
      toast.error('Failed to decline request');
    }
  },

  setDrawerOpen: (isOpen) => set({ isDrawerOpen: isOpen }),
}));
