import SideBar from "@/components/SideBar";
import useChatStore from "@/store/chat";
import useGlobalStore from "@/store/global";
import useKnowledgeStore from "@/store/knowledge";
import useSessionStore from "@/store/session";
import { Box } from "@mui/material";
import { useEffect, useState } from "react";

export default function Layout({ children }) {
  const [isReady, setIsReady] = useState(false);

  const { initialTheme } = useGlobalStore();
  const { user, getSession, fetched: fetchedSession } = useSessionStore();
  const { getData: getChats, fetched: fetchedChats } = useChatStore();
  const { getData: getKnowledges, fetched: fetchedKnowledges } =
    useKnowledgeStore();

  useEffect(() => {
    setIsReady(true);
    initialTheme();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        if (isReady && !fetchedSession) await getSession();
      } catch (err) {
        console.error(err);
      }
    })();
  }, [isReady, getSession, fetchedSession]);

  useEffect(() => {
    (async () => {
      try {
        if (isReady && user?.id && !fetchedChats) await getChats(user.id);
      } catch (err) {
        console.error(err);
      }
    })();
  }, [isReady, user?.id, getChats, fetchedChats]);

  useEffect(() => {
    (async () => {
      try {
        if (isReady && user?.id && !fetchedKnowledges)
          await getKnowledges(user.id);
      } catch (err) {
        console.error(err);
      }
    })();
  }, [isReady, user?.id, getKnowledges, fetchedKnowledges]);

  if (!isReady) return null;

  return (
    <Box
      sx={{
        display: "flex",
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        backgroundColor: (theme) => theme.palette.background.paper,
      }}
    >
      <SideBar />
      <Box
        sx={{
          flex: 1,
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
