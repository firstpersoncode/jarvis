import useChatStore from "@/store/chat";
import useMessageStore from "@/store/message";
import useSessionStore from "@/store/session";
import {
  Box,
  CircularProgress,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import Knowledges from "./Knowledges";
import Account from "./Account";
import Message from "./Message";
import { scrollChatBoxToBottom } from "@/libs/scrollChatBoxToBottom";

export default function ChatBox() {
  const [chatTitle, setChatTitle] = useState("Untitled");

  const { user } = useSessionStore();
  const { data: chats, selected: selectedChatId, setTitle } = useChatStore();
  const { loading, fetched, data: messages } = useMessageStore();

  const selectedChat = useMemo(
    () => chats.find((c) => c.id === selectedChatId),
    [chats, selectedChatId]
  );

  useEffect(() => {
    if (fetched) scrollChatBoxToBottom();
  }, [fetched]);

  useEffect(() => {
    setChatTitle(selectedChat?.title || "Untitled");
  }, [selectedChat?.title]);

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
        <TextField
          size="small"
          sx={{
            "& .MuiOutlinedInput-notchedOutline": { border: "none" },
            ml: -1,
            mb: 1,
            mt: -1,
            flex: 0.5,
          }}
          InputProps={{
            sx: {
              color: (theme) => theme.palette.text.primary,
              opacity: chatTitle !== "Untitled" ? "1" : "0.5",
              resize: "horizontal",
            },
          }}
          value={chatTitle}
          onFocus={() => {
            chatTitle === "Untitled" && setChatTitle("");
          }}
          onBlur={() => {
            if (!chatTitle) setChatTitle(selectedChat?.title || "Untitled");
            else if (chatTitle !== selectedChat?.title && user?.id)
              setTitle(user.id, chatTitle);
          }}
          onChange={(e) => setChatTitle(e.target.value)}
        />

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
