import { scrollChatBoxToBottom } from "@/libs/scrollChatBoxToBottom";
import useChatStore from "@/store/chat";
import useMessageStore from "@/store/message";
import useSessionStore from "@/store/session";
import { Send } from "@mui/icons-material";
import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import { useMemo, useState } from "react";
import Knowledges from "./Knowledges";
import useKnowledgeStore from "@/store/knowledge";

export default function InputChat() {
  const [inputChat, setInputChat] = useState("");
  const { user } = useSessionStore();
  const {
    data: chats,
    loading: loadingChat,
    selected: selectedChatId,
    createData: createChat,
    setTitle,
  } = useChatStore();
  const { loading: loadingMessage, createData: sendMessage } =
    useMessageStore();
  const { getResponse } = useKnowledgeStore();

  const selectedChat = useMemo(
    () => chats.find((c) => c.id === selectedChatId),
    [chats, selectedChatId]
  );

  const onSubmitInput = async (e) => {
    e.preventDefault();

    if (loadingChat || loadingMessage || !user?.id || !inputChat) return;
    const inquiry = inputChat;
    try {
      let selectedId = selectedChatId;
      if (!selectedId) selectedId = await createChat(user.id, inquiry);
      else if (selectedId && !selectedChat.title)
        await setTitle(user.id, null, inquiry);

      await sendMessage(user.id, selectedId, inquiry);
      setInputChat("");

      const answer = await getResponse(inquiry, selectedChat.knowledges || []);
      if (answer)
        await sendMessage(null, selectedId, answer);

      scrollChatBoxToBottom();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box
        component="form"
        onSubmit={onSubmitInput}
        sx={{
          p: 3,
          borderRadius: (theme) => theme.spacing(5),
          backgroundColor: (theme) => theme.palette.divider,
        }}
      >
        <Knowledges />

        <Stack sx={{ flexDirection: "row", alignItems: "flex-end", gap: 3 }}>
          <TextField
            disabled={
              !selectedChat || (selectedChat.knowledges || []).length <= 0
            }
            multiline
            minRows={2}
            maxRows={10}
            sx={{
              flex: 1,
              "& .MuiOutlinedInput-notchedOutline": { border: "none" },
              ml: -1.5,
            }}
            value={inputChat}
            label={
              !selectedChat || (selectedChat.knowledges || []).length <= 0
                ? "Select one or more knowledges before start"
                : "Write Something ..."
            }
            onChange={(e) => setInputChat(e.target.value)}
            InputLabelProps={{ sx: { fontSize: "12px" } }}
          />
          <Button
            disabled={
              !user?.id ||
              !selectedChat ||
              (selectedChat.knowledges || []).length <= 0 ||
              loadingChat ||
              loadingMessage ||
              !inputChat
            }
            variant="contained"
            size="large"
            sx={{
              textTransform: "none",
              px: 4,
              borderRadius: (theme) => theme.spacing(5),
            }}
            startIcon={<Send />}
            onClick={onSubmitInput}
          >
            <Typography sx={{ fontSize: "12px" }}>Send</Typography>
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
