import Layout from "@/containers/Layout";
import "@/styles/globals.css";
import { ThemeProvider, createTheme } from "@mui/material";
import { useRouter } from "next/router";

export default function App({ Component, pageProps }) {
  const { asPath } = useRouter();

  return (
    <ThemeProvider
      theme={createTheme({
        palette: {
          mode: "dark",
        },
      })}
    >
      <Layout>
        <Component key={asPath} {...pageProps} />
      </Layout>
    </ThemeProvider>
  );
}
