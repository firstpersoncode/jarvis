import { ArrowDropDown } from "@mui/icons-material";
import { Badge, Box, Button, Popover, Stack, Typography } from "@mui/material";
import { useMemo, useState } from "react";
import Uploader from "./Uploader";
import useKnowledgeStore from "@/store/knowledge";
import useChatStore from "@/store/chat";
import useSessionStore from "@/store/session";

export default function Knowledges() {
  const [anchorEl, setAnchorEl] = useState(null);
  const [inputFile, setInputFile] = useState(null);
  const [fileName, setFileName] = useState("");

  const { user } = useSessionStore();
  const { data: knowledges } = useKnowledgeStore();
  const {
    data: chats,
    selected: selectedChatId,
    setKnowledge,
  } = useChatStore();

  const selectedChat = useMemo(
    () => chats.find((c) => c.id === selectedChatId),
    [chats, selectedChatId]
  );

  const handleClose = () => {
    if (inputFile) setInputFile(null);
    if (fileName) setFileName("");
    setAnchorEl(null);
  };

  // console.log(selectedChat);

  return (
    <>
      <Button
        variant="outlined"
        sx={{
          textTransform: "none",
          justifyContent: "space-between",
        }}
        endIcon={<ArrowDropDown />}
        onClick={(e) => setAnchorEl(e.currentTarget)}
      >
        <Typography sx={{ fontSize: "12px", mr: 2 }}>Knowledges</Typography>
        {selectedChat?.knowledges?.length ? (
          <Badge
            badgeContent={selectedChat.knowledges.length}
            color="primary"
            slotProps={{ badge: { sx: { fontSize: "10px" } } }}
          />
        ) : null}
      </Button>

      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        onClose={handleClose}
      >
        <Stack sx={{ flexDirection: "row", gap: 2 }}>
          {knowledges?.length > 0 && (
            <Box
              sx={{
                width: "300px",
                maxHeight: "450px",
                p: 2,
                overflowY: "auto",
                borderRight: (theme) => `1px solid ${theme.palette.divider}`,
              }}
            >
              {knowledges.map((k) => (
                <Button
                  key={k.id}
                  variant={
                    selectedChat?.knowledges?.includes(k.id)
                      ? "contained"
                      : undefined
                  }
                  fullWidth
                  sx={{
                    justifyContent: "flex-start",
                    textTransform: "none",
                    mb: 1,
                  }}
                  onClick={() => user?.id && setKnowledge(user.id, k.id)}
                >
                  <Typography
                    sx={{
                      fontSize: "12px",
                      textAlign: "left",
                      overflow: "hidden",
                      textTransform: "none",
                      whiteSpace: "nowrap",
                      wordBreak: "unset",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {k.name}
                  </Typography>
                </Button>
              ))}
            </Box>
          )}
          <Uploader />
        </Stack>
      </Popover>
    </>
  );
}
