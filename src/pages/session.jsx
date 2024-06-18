import useSessionStore from "@/store/session";
import { Google } from "@mui/icons-material";
import { Box, Button } from "@mui/material";

export default function Session() {
  const { login } = useSessionStore();
  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Button
        variant="outlined"
        onClick={login}
        startIcon={<Google />}
        size="large"
        sx={{ textTransform: "unset" }}
      >
        Signin with Google
      </Button>
    </Box>
  );
}
