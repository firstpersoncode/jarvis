import useChatStore from "@/store/chat";
import useMessageStore from "@/store/message";
import useSessionStore from "@/store/session";
import { Send } from "@mui/icons-material";
import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import { useState } from "react";

export default function InputChat() {
  const [inputChat, setInputChat] = useState("");
  const { user } = useSessionStore();
  const {
    loading: loadingChat,
    selected: selectedChatId,
    createData: createChat,
  } = useChatStore();
  const { loading: loadingMessage, createData: sendMessage } =
    useMessageStore();

  const onSubmitInput = async (e) => {
    e.preventDefault();
    if (loadingChat || loadingMessage || !user?.id || !inputChat) return;
    try {
      let selectedId = selectedChatId;
      if (!selectedId) selectedId = await createChat(user.id, inputChat);
      await sendMessage(user.id, selectedId, inputChat);
      setInputChat("");
      const chatBox = document.getElementById("chat-box");
      const chatStack = document.getElementById("chat-stack");
      if (chatBox && chatStack) chatBox.scrollTo(0, chatStack.offsetHeight);
    } catch (err) {}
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
        <Stack sx={{ flexDirection: "row", alignItems: "flex-end", gap: 3 }}>
          <TextField
            multiline
            minRows={2}
            maxRows={10}
            sx={{
              flex: 1,
              "& .MuiOutlinedInput-notchedOutline": { border: "none" },
            }}
            value={inputChat}
            label="Write Something ..."
            onChange={(e) => setInputChat(e.target.value)}
          />
          <Button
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
