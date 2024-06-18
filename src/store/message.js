import supabaseClient from "@/libs/supabaseClient";
import { create } from "zustand";

export const useMessageStore = create((set, get) => ({
  loading: false,
  fetched: false,
  error: null,
  data: [],

  getData: async (chatId) => {
    if (!chatId) return set({ data: [] });
    try {
      set({ fetched: false, loading: true, error: null });
      const { data, error } = await supabaseClient
        .from("messages")
        .select()
        .eq("chat", chatId)
        .order("created_at", { ascending: true });
      if (error) throw error;
      set({ data, loading: false, fetched: true });
    } catch (err) {
      set({ loading: false, error: err, fetched: true });
      throw err;
    }
  },

  createData: async (ownerId, chatId, message) => {
    try {
      set({ loading: true, error: null });
      const { data, error } = await supabaseClient
        .from("messages")
        .insert({ message, owner: ownerId, chat: chatId })
        .select();
      if (error) throw error;
      const newMessage = data[0];
      set({
        data: [...get().data, newMessage],
        loading: false,
      });
    } catch (err) {
      set({ loading: false, error: err });
      throw err;
    }
  },
}));

export default useMessageStore;
