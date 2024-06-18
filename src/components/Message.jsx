import { Box, Typography } from "@mui/material";
import { format } from "date-fns";

export default function Message({ message, created_at }) {
  return (
    <Box
      sx={{
        minWidth: "250px",
        maxWidth: "1000px",
        p: 2,
        backgroundColor: (theme) => theme.palette.secondary.light,
        borderRadius: (theme) => theme.spacing(2),
      }}
    >
      <Typography
        sx={{
          whiteSpace: "pre-line",
          wordBreak: "break-word",
          color: (theme) => theme.palette.secondary.contrastText,
          mb: 2,
          display: "block",
          fontSize: "14px"
        }}
      >
        {message}
      </Typography>
      {created_at ? (
        <Typography
          sx={{
            color: (theme) => theme.palette.secondary.contrastText,
            fontSize: "10px",
            textAlign: "right",
            opacity: "0.5"
          }}
        >
          {format(new Date(created_at), "dd-MMM-yyyy HH:mm")}
        </Typography>
      ) : null}
    </Box>
  );
}
