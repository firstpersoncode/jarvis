import { Add, Upload } from "@mui/icons-material";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import useSessionStore from "@/store/session";
import useKnowledgeStore from "@/store/knowledge";

export default function Uploader() {
  const [inputFile, setInputFile] = useState(null);
  const [fileName, setFileName] = useState("");

  const [isSuccess, setIsSuccess] = useState(false);

  const { user } = useSessionStore();
  const { loading, error, createData: createKnowledge } = useKnowledgeStore();

  const handleUploadDocument = async () => {
    if (loading || !user?.id) return;
    try {
      await createKnowledge(user.id, { name: fileName }, inputFile);
      setIsSuccess(true);
      setInputFile(null);
      setFileName("");
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (event) => {
    const file = event.target.files[0];
    setInputFile(file);
    setFileName(file.name);
  };

  return (
    <>
      <Box
        sx={{
          p: 3,
          width: "250px",
          borderLeft: (theme) => `1px solid ${theme.palette.divider}`,
        }}
      >
        <Typography sx={{ fontSize: "12px", mb: 3, textAlign: "center" }}>
          Add New Knowledge
        </Typography>
        <Box
          component="label"
          htmlFor="input-file"
          sx={{ width: "100%", mb: 2, display: "block" }}
        >
          <input
            accept="application/pdf"
            id="input-file"
            type="file"
            style={{ display: "none" }}
            onChange={handleChange}
          />
          <Button
            fullWidth
            variant="outlined"
            disabled={loading}
            color="inherit"
            component="span"
          >
            <Typography
              sx={{
                overflow: "hidden",
                textTransform: "none",
                whiteSpace: "nowrap",
                wordBreak: "unset",
                textOverflow: "ellipsis",
                fontSize: "12px",
              }}
            >
              {inputFile ? inputFile.name : "Select File"}
            </Typography>
          </Button>
        </Box>
        <TextField
          fullWidth
          sx={{ mb: 2, fontSize: "12px" }}
          size="small"
          disabled={!inputFile || loading}
          label="Knowledge Name"
          value={fileName}
          onChange={(e) => setFileName(e.target.value)}
          InputProps={{ sx: { fontSize: "12px" } }}
          InputLabelProps={{ sx: { fontSize: "12px" } }}
        />
        <Button
          fullWidth
          variant="contained"
          color="primary"
          size="small"
          endIcon={loading ? <CircularProgress size="20px" /> : <Upload />}
          disabled={!inputFile || loading}
          sx={{
            textTransform: "none",
            borderRadius: (theme) => theme.spacing(5),
          }}
          onClick={handleUploadDocument}
        >
          <Typography sx={{ fontSize: "12px" }}>Upload</Typography>
        </Button>
      </Box>

      <Snackbar open={isSuccess} onClose={() => setIsSuccess(false)}>
        <Alert severity="success">
          <Typography>Document Uploaded.</Typography>
        </Alert>
      </Snackbar>

      <Snackbar open={Boolean(error)} onClose={() => setError(null)}>
        <Alert severity="error">
          <Typography>Something went wrong. Please try again.</Typography>
        </Alert>
      </Snackbar>
    </>
  );
}
