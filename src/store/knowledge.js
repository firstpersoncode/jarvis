import supabaseClient from "@/libs/supabaseClient";
import { WebPDFLoader } from "@langchain/community/document_loaders/web/pdf";
import { SupabaseVectorStore } from "@langchain/community/vectorstores/supabase";
import { OpenAIEmbeddings } from "@langchain/openai";
import { create } from "zustand";

export const useKnowledgeStore = create((set, get) => ({
  loading: false,
  fetched: false,
  error: null,
  data: [],

  getData: async (ownerId) => {
    try {
      set({ loading: true, error: null });
      const { data, error } = await supabaseClient
        .from("knowledges")
        .select()
        .eq("owner", ownerId);
      if (error) throw error;
      set({ data, loading: false, fetched: true });
    } catch (err) {
      set({ loading: false, error: err, fetched: true });
      throw err;
    }
  },

  createData: async (ownerId, knowledge, file) => {
    try {
      set({ loading: true, error: null });
      const { data, error } = await supabaseClient
        .from("knowledges")
        .insert({ ...knowledge, owner: ownerId })
        .select();
      if (error) throw error;
      const newKnowledge = data[0];
      const loader = new WebPDFLoader(file);
      const output = await loader.load();
      const docs = output.map((d) => ({
        ...d,
        metadata: { ...d.metadata, knowledge_id: newKnowledge.id },
      }));

      await SupabaseVectorStore.fromDocuments(
        docs,
        new OpenAIEmbeddings(
          {
            openAIApiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
          },
          { maxRetries: 0 }
        ),
        {
          client: supabaseClient,
          tableName: "documents",
          queryName: "match_documents",
        }
      );

      set({
        data: [newKnowledge, ...get().data],
        loading: false,
      });
    } catch (err) {
      set({ loading: false, error: err });
      throw err;
    }
  },
}));

export default useKnowledgeStore;
