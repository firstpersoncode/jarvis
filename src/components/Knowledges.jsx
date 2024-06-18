import { ArrowRight } from "@mui/icons-material";
import { Box, Button, Chip, Popover, Stack, Typography } from "@mui/material";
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

  const selectedKnowledges = useMemo(
    () =>
      knowledges.filter((k) => (selectedChat?.knowledges || []).includes(k.id)),
    [knowledges, selectedChat?.knowledges]
  );

  const handleClose = () => {
    if (inputFile) setInputFile(null);
    if (fileName) setFileName("");
    setAnchorEl(null);
  };

  return (
    <>
      <Stack
        sx={{
          flexDirection: "row",
          gap: 2,
          mb: 2,
        }}
      >
        <Button
          variant="outlined"
          sx={{
            textTransform: "none",
            justifyContent: "space-between",
          }}
          endIcon={<ArrowRight />}
          onClick={(e) => setAnchorEl(e.currentTarget)}
        >
          <Typography sx={{ fontSize: "12px", mr: 2 }}>Knowledges</Typography>
        </Button>

        <Box sx={{ overflowX: "auto", flex: 1, pb: 1.5 }}>
          <Stack sx={{ flexDirection: "row", gap: 1 }}>
            {selectedKnowledges.map((k) => (
              <Chip
                size="small"
                sx={{ maxWidth: "200px" }}
                key={k.id}
                label={k.name}
                onDelete={() => user?.id && setKnowledge(user.id, k.id)}
              />
            ))}
          </Stack>
        </Box>
      </Stack>

      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        transformOrigin={{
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
