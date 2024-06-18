import { useAuthentication } from "@/hooks/useAuthentication";
import useChatStore from "@/store/chat";
import useMessageStore from "@/store/message";
import useSessionStore from "@/store/session";
import { Box } from "@mui/material";
import { useEffect } from "react";
import ChatBox from "@/components/ChatBox";
import InputChat from "@/components/InputChat";

export default function Home() {
  const isReady = useAuthentication();

  const { user } = useSessionStore();
  const { selected: selectedChatId } = useChatStore();
  const { getData: getMessages } = useMessageStore();

  useEffect(() => {
    (async () => {
      try {
        if (isReady) await getMessages(selectedChatId);
      } catch (err) {
        console.error(err);
      }
    })();
  }, [isReady, selectedChatId, getMessages]);

  if (!isReady || !user) return null;

  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden"
      }}
    >
      <ChatBox />
      <InputChat />
    </Box>
  );
}
