import Layout from "@/containers/Layout";
import useGlobalStore from "@/store/global";
import "@/styles/globals.css";
import { ThemeProvider, createTheme } from "@mui/material";
import { useRouter } from "next/router";

export default function App({ Component, pageProps }) {
  const { asPath } = useRouter();
  const { theme } = useGlobalStore();

  return (
    <ThemeProvider
      theme={createTheme({
        palette: {
          mode: theme,
        },
      })}
    >
      <Layout>
        <Component key={asPath} {...pageProps} />
      </Layout>
    </ThemeProvider>
  );
}
