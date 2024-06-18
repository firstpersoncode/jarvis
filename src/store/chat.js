import supabaseClient from "@/libs/supabaseClient";
import OpenAI from "openai";
import { create } from "zustand";

export const useChatStore = create((set, get) => ({
  loading: false,
  fetched: false,
  error: null,
  selected: null,
  data: [],

  getData: async (ownerId) => {
    try {
      set({ fetched: false, loading: true, error: null });
      const { data, error } = await supabaseClient
        .from("chats")
        .select()
        .eq("owner", ownerId)
        .order("created_at", { ascending: false });
      if (error) throw error;
      set({ data, loading: false, fetched: true });
    } catch (err) {
      set({ loading: false, error: err, fetched: true });
      throw err;
    }
  },

  createData: async (ownerId, inputChat) => {
    try {
      set({ loading: true, error: null });

      let title = "";

      if (inputChat.length > 20) {
        const openai = new OpenAI({
          dangerouslyAllowBrowser: true,
          apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
        });

        const response = await openai.chat.completions.create({
          model: "gpt-3.5-turbo",
          messages: [
            {
              role: "user",
              content: `Provide a title from this text: ${inputChat}`,
            },
            {
              role: "user",
              content: "Title should no more than 20 characters long.",
            },
          ],
          max_tokens: 50,
        });

        title = response?.choices?.[0]?.message?.content?.trim();
      } else title = inputChat;

      const { data, error } = await supabaseClient
        .from("chats")
        .insert({
          title,
          owner: ownerId,
        })
        .select();
      if (error) throw error;
      const newChat = data[0];
      set({
        data: [newChat, ...get().data],
        loading: false,
        selected: newChat.id,
      });

      return newChat.id;
    } catch (err) {
      set({ loading: false, error: err });
      throw err;
    }
  },

  setTitle: async (ownerId, title, inputChat) => {
    try {
      set({ loading: true, error: null });
      const selectedChatId = get().selected;
      if (selectedChatId) {
        if (!title) {
          const openai = new OpenAI({
            dangerouslyAllowBrowser: true,
            apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
          });

          const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
              {
                role: "user",
                content: `Provide a title from this text: ${inputChat}`,
              },
              {
                role: "user",
                content: "Title should no more than 20 characters long.",
              },
            ],
            max_tokens: 50,
          });

          title = response?.choices?.[0]?.message?.content?.trim();
        }

        const { data, error } = await supabaseClient
          .from("chats")
          .update({
            title,
          })
          .eq("id", selectedChatId)
          .select();
        if (error) throw error;
        const updatedChat = data[0];
        let currChats = [...get().data].map((c) => {
          if (c.id === updatedChat.id) {
            c = { ...c, ...updatedChat };
          }
          return c;
        });

        set({
          data: currChats,
          loading: false,
        });
      } else {
        const { data, error } = await supabaseClient
          .from("chats")
          .insert({
            title,
            owner: ownerId,
          })
          .select();
        if (error) throw error;
        const newChat = data[0];
        set({
          data: [newChat, ...get().data],
          loading: false,
          selected: newChat.id,
        });
      }
    } catch (err) {
      set({ loading: false, error: err });
      console.error(err);
      throw err;
    }
  },

  setKnowledge: async (ownerId, knowledgeId) => {
    try {
      const selectedChatId = get().selected;
      if (selectedChatId) {
        let currChats = [...get().data];
        const selectedChat = currChats.find((c) => c.id === selectedChatId);
        const hasKnowledgeAlready =
          selectedChat.knowledges?.includes(knowledgeId);
        const { data, error } = await supabaseClient
          .from("chats")
          .update({
            knowledges: hasKnowledgeAlready
              ? selectedChat.knowledges.filter((k) => k !== knowledgeId)
              : [...(selectedChat.knowledges || []), knowledgeId],
          })
          .eq("id", selectedChatId)
          .select();
        if (error) throw error;
        const updatedChat = data[0];
        currChats = currChats.map((c) => {
          if (c.id === updatedChat.id) {
            c = { ...c, ...updatedChat };
          }
          return c;
        });

        set({
          data: currChats,
          loading: false,
        });
      } else {
        const { data, error } = await supabaseClient
          .from("chats")
          .insert({
            knowledges: [knowledgeId],
            owner: ownerId,
          })
          .select();
        if (error) throw error;
        const newChat = data[0];
        set({
          data: [newChat, ...get().data],
          loading: false,
          selected: newChat.id,
        });
      }
    } catch (err) {
      set({ loading: false, error: err });
      throw err;
    }
  },

  setSelected: (id) => set({ selected: id }),
}));

export default useChatStore;
