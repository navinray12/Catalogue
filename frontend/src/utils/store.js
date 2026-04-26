import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authApi } from '../utils/api';

// ── Wishlist Store ─────────────────────────────────────────
export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],

      add: (item) => {
        const exists = get().items.find((i) => i._id === item._id);
        if (!exists) set((state) => ({ items: [...state.items, item] }));
      },

      remove: (id) =>
        set((state) => ({ items: state.items.filter((i) => i._id !== id) })),

      toggle: (item) => {
        const exists = get().items.find((i) => i._id === item._id);
        if (exists) get().remove(item._id);
        else get().add(item);
        return !exists;
      },

      isWishlisted: (id) => !!get().items.find((i) => i._id === id),

      count: () => get().items.length,
    }),
    {
      name: 'shagun_wishlist',
    }
  )
);

// ── Admin Auth Store ───────────────────────────────────────
export const useAuthStore = create((set) => ({
  token: localStorage.getItem('shagun_admin_token') || null,
  admin: null,
  isLoading: false,
  error: null,

  login: async (username, password) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await authApi.login({ username, password });
      localStorage.setItem('shagun_admin_token', data.token);
      set({ token: data.token, admin: data.admin, isLoading: false });
      return true;
    } catch (err) {
      set({
        error: err.response?.data?.message || 'Login failed',
        isLoading: false,
      });
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem('shagun_admin_token');
    set({ token: null, admin: null });
  },

  fetchMe: async () => {
    try {
      const { data } = await authApi.getMe();
      set({ admin: data.admin });
    } catch {
      localStorage.removeItem('shagun_admin_token');
      set({ token: null, admin: null });
    }
  },

  isAuthenticated: () => !!localStorage.getItem('shagun_admin_token'),
}));
