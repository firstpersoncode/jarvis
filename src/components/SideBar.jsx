import useChatStore from "@/store/chat";
import useSessionStore from "@/store/session";
import { Add, Circle } from "@mui/icons-material";
import {
  Box,
  Button,
  Divider,
  LinearProgress,
  Typography,
} from "@mui/material";
import { format } from "date-fns";
import Link from "next/link";

export default function SideBar() {
  const { user } = useSessionStore();
  const {
    loading,
    data: chats,
    selected: selectedChatId,
    setSelected,
  } = useChatStore();

  return (
    <Box
      sx={{
        width: "300px",
        borderRight: (theme) => `1px solid ${theme.palette.divider}`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Button
        color="inherit"
        sx={{
          textTransform: "none",
          fontSize: "18px",
          justifyContent: "flex-start",
          p: 3,
        }}
        LinkComponent={Link}
        href="/"
        size="large"
      >
        <Typography
          sx={{
            color: (theme) => theme.palette.text.primary,
            textAlign: "left",
          }}
        >
          Jarvis 1.0
        </Typography>
      </Button>

      {user && (
        <>
          <Divider sx={{ mb: 3 }} />
          <Box sx={{ px: 3, mb: 3 }}>
            <Button
              fullWidth
              variant="contained"
              size="large"
              sx={{
                textTransform: "none",
                justifyContent: "space-between",
                borderRadius: (theme) => theme.spacing(5),
              }}
              endIcon={<Add />}
              onClick={() => setSelected(null)}
            >
              <Typography sx={{ fontSize: "12px" }}>New Chat</Typography>
            </Button>
          </Box>
        </>
      )}
      {loading && <LinearProgress />}
      <Box sx={{ px: 3, flex: 1, overflowY: "auto" }}>
        {user &&
          chats.map((c) => (
            <Button
              fullWidth
              sx={{
                textTransform: "none",
                justifyContent: "flex-start",
                py: 1,
                ml: -0.5,
              }}
              key={c.id}
              onClick={() => setSelected(c.id)}
              startIcon={
                selectedChatId === c.id ? (
                  <Circle sx={{ width: "10px", height: "10px" }} />
                ) : undefined
              }
            >
              <Typography
                sx={{
                  color: (theme) =>
                    selectedChatId === c.id
                      ? theme.palette.primary.main
                      : theme.palette.text.primary,
                  textAlign: "left",
                  overflow: "hidden",
                  textTransform: "none",
                  whiteSpace: "nowrap",
                  wordBreak: "unset",
                  textOverflow: "ellipsis",
                  fontSize: "12px",
                  opacity: c.title ? 1 : 0.5,
                }}
              >
                {c.title || "Untitled"}
              </Typography>
            </Button>
          ))}
      </Box>

      <Box sx={{ p: 3 }}>
        <Typography
          sx={{
            fontSize: "10px",
            color: (theme) => theme.palette.text.primary,
            opacity: "0.5",
          }}
        >
          © {format(new Date(), "yyyy")} Jarvis. All Rights Reserved.
        </Typography>
      </Box>
    </Box>
  );
}
