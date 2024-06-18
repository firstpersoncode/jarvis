import useGlobalStore from "@/store/global";
import useSessionStore from "@/store/session";
import { DarkMode, LightMode, Logout } from "@mui/icons-material";
import {
  IconButton,
  Tooltip,
  Stack,
  Box,
  Avatar,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import { useMemo, useState } from "react";

export default function Account() {
  const [anchorElUser, setAnchorElUser] = useState(null);
  const { user, logout } = useSessionStore();
  const { theme, toggleTheme } = useGlobalStore();

  const profile = useMemo(() => user?.user_metadata, [user?.user_metadata]);

  return (
    <>
      <Tooltip title={profile.name} placement="left">
        <IconButton
          sx={{ m: 0, p: 0 }}
          onClick={(e) => setAnchorElUser(e.currentTarget)}
        >
          <Avatar alt={profile.name} src={profile.picture} />
        </IconButton>
      </Tooltip>

      <Menu
        anchorEl={anchorElUser}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        open={Boolean(anchorElUser)}
        onClose={() => setAnchorElUser(null)}
      >
        <MenuItem onClick={toggleTheme}>
          <Stack sx={{ flexDirection: "row", alignItems: "center", gap: 2 }}>
            {theme === "dark" ? (
              <LightMode sx={{ fontSize: "16px" }} />
            ) : (
              <DarkMode sx={{ fontSize: "16px" }} />
            )}
            <Typography sx={{ fontSize: "12px" }}>
              {theme === "dark" ? "Light" : "Dark"}
            </Typography>
          </Stack>
        </MenuItem>

        <MenuItem onClick={logout}>
          <Stack sx={{ flexDirection: "row", alignItems: "center", gap: 2 }}>
            <Logout sx={{ fontSize: "16px" }} />
            <Typography sx={{ fontSize: "12px" }}>Logout</Typography>
          </Stack>
        </MenuItem>
      </Menu>
    </>
  );
}
