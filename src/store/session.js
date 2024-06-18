import getUrlParams from "@/libs/getUrlParams";
import supabaseClient from "@/libs/supabaseClient";
import { create } from "zustand";

export const useSessionStore = create((set) => ({
  loading: false,
  fetched: false,
  error: null,
  user: null,

  getSession: async () => {
    try {
      set({ loading: true, error: null });
      const {
        data: { session },
        error,
      } = await supabaseClient.auth.getSession();
      if (error) throw error;
      if (session) {
        const { data, error: _error } = await supabaseClient.auth.getUser();
        if (_error) throw _error;
        if (data?.user) set({ user: data.user, loading: false, fetched: true });
      } else set({ loading: false, fetched: true });
    } catch (err) {
      set({ loading: false, error: err, fetched: true });
      throw err;
    }
  },
  login: async () => {
    set({ loading: true, error: null });
    try {
      const _SUPABASE_AUTH_URI = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/authorize`;
      const _PROVIDER = "google";

      const urlParams = getUrlParams();
      const _REDIRECT_TO = Boolean(urlParams.get("origin_url"))
        ? decodeURIComponent(urlParams.get("origin_url"))
        : `${process.env.NEXT_PUBLIC_URL}/user`;

      window.location.href = `${_SUPABASE_AUTH_URI}?provider=${_PROVIDER}&redirect_to=${_REDIRECT_TO}`;
    } catch (err) {
      set({ loading: false, error: err });
      throw err;
    }
  },
  logout: async () => {
    set({ loading: true, error: null });
    try {
      await supabaseClient.auth.signOut();
      set({ user: null, loading: false });
    } catch (err) {
      set({ loading: false, error: err });
      throw err;
    }
  },
}));

export default useSessionStore;
