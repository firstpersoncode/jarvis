import { ArrowDropDown } from "@mui/icons-material";
import { Box, Button, Popover, Stack, Typography } from "@mui/material";
import { useState } from "react";
import Uploader from "./Uploader";
import useKnowledgeStore from "@/store/knowledge";

export default function Knowledges() {
  const [anchorEl, setAnchorEl] = useState(null);
  const [inputFile, setInputFile] = useState(null);
  const [fileName, setFileName] = useState("");

  const { data: knowledges } = useKnowledgeStore();

  const handleClose = () => {
    if (inputFile) setInputFile(null);
    if (fileName) setFileName("");
    setAnchorEl(null);
  };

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
        <Typography sx={{ fontSize: "12px" }}>Knowledges</Typography>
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
        <Stack sx={{ flexDirection: "row", alignItems: "flex-start", gap: 2 }}>
          <Box
            sx={{ width: "300px", maxHeight: "450px", p: 2, overflowY: "auto" }}
          >
            {knowledges.map((k) => (
              <Button
                key={k.id}
                fullWidth
                sx={{ justifyContent: "flex-start", textTransform: "none" }}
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
          <Uploader />
        </Stack>
      </Popover>
    </>
  );
}
