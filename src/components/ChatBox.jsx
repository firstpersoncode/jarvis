import useChatStore from "@/store/chat";
import useMessageStore from "@/store/message";
import useSessionStore from "@/store/session";
import { Box, CircularProgress, Stack, Typography } from "@mui/material";
import { format } from "date-fns";
import { useMemo } from "react";
import Knowledges from "./Knowledges";
import Account from "./Account";
import Message from "./Message";

export default function ChatBox() {
  const { user } = useSessionStore();
  const { data: chats, selected: selectedChatId } = useChatStore();
  const { loading, data: messages } = useMessageStore();

  const selectedChat = useMemo(
    () => chats.find((c) => c.id === selectedChatId),
    [chats, selectedChatId]
  );

  return (
    <>
      <Stack
        sx={{
          flexDirection: "row",
          justifyContent: "space-between",
          gap: 2,
          p: 3,
          pb: 0,
        }}
      >
        <Typography
          sx={{
            color: (theme) => theme.palette.text.primary,
            opacity: selectedChat?.title ? "1" : "0.5",
          }}
        >
          {selectedChat?.title ? selectedChat.title : "Untitled"}
        </Typography>

        {user && <Account />}
      </Stack>

      <Box
        sx={{
          px: 3,
          pb: 2,
        }}
      >
        <Knowledges />
      </Box>

      <Box id="chat-box" sx={{ flex: 1, overflowY: "auto", p: 3 }}>
        {loading && (
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              pointerEvents: "none",
            }}
          >
            <CircularProgress />
          </Box>
        )}
        <Stack id="chat-stack" sx={{ justifyContent: "flex-end" }}>
          {messages.map((message, i) => (
            <Box
              sx={{
                display: "flex",
                justifyContent:
                  message.owner === user?.id ? "flex-end" : undefined,
                mb: 3,
              }}
              key={i}
            >
              <Message {...message} />
            </Box>
          ))}
        </Stack>
      </Box>
    </>
  );
}
