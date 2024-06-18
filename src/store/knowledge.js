import { embeddings, llm } from "@/libs/openAI";
import supabaseClient from "@/libs/supabaseClient";
import { WebPDFLoader } from "@langchain/community/document_loaders/web/pdf";
import { SupabaseVectorStore } from "@langchain/community/vectorstores/supabase";
import { StringOutputParser } from "@langchain/core/output_parsers";
import {
  ChatPromptTemplate,
  HumanMessagePromptTemplate,
  SystemMessagePromptTemplate,
} from "@langchain/core/prompts";
import {
  RunnablePassthrough,
  RunnableSequence,
} from "@langchain/core/runnables";
import { formatDocumentsAsString } from "langchain/util/document";

import { create } from "zustand";

export const useKnowledgeStore = create((set, get) => ({
  loading: false,
  fetched: false,
  error: null,
  data: [],
  // selected: [],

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

      await SupabaseVectorStore.fromDocuments(docs, embeddings, {
        client: supabaseClient,
        tableName: "documents",
        queryName: "match_documents",
      });

      set({
        data: [newKnowledge, ...get().data],
        loading: false,
      });
    } catch (err) {
      set({ loading: false, error: err });
      throw err;
    }
  },

  getResponse: async (inquiry, knowledges) => {
    try {
      set({ loading: true, error: null });
      const vectorStore = await SupabaseVectorStore.fromExistingIndex(
        embeddings,
        {
          client: supabaseClient,
          tableName: "documents",
          queryName: "match_documents",
        }
      );

      const retriever = vectorStore.asRetriever({
        filter: (rpc) =>
          rpc.filter(
            "metadata->>knowledge_id",
            "in",
            `(${knowledges.map((k) => String(k)).join(",")})`
          ),
        k: 2,
      });

      const SYSTEM_TEMPLATE = `Use the following pieces of context to answer the question at the end.
      If you don't know the answer, just say that you don't know, don't try to make up an answer.
      ----------------
      {context}`;

      const messages = [
        SystemMessagePromptTemplate.fromTemplate(SYSTEM_TEMPLATE),
        HumanMessagePromptTemplate.fromTemplate("{question}"),
      ];
      const prompt = ChatPromptTemplate.fromMessages(messages);
      const chain = RunnableSequence.from([
        {
          context: retriever.pipe(formatDocumentsAsString),
          question: new RunnablePassthrough(),
        },
        prompt,
        llm,
        new StringOutputParser(),
      ]);

      const answer = await chain.invoke(inquiry);
      set({ loading: false, error: null });
      return answer;
    } catch (err) {
      set({ loading: false, error: err });
      throw err;
    }
  },

  // setSelected: (ids) => set({ selected: ids }),
}));

export default useKnowledgeStore;
