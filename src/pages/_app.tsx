import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { useRouter } from "next/router";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ThemeProvider } from "@/lib/theme";

export default function App({ Component, pageProps }: AppProps) {
  const { pathname } = useRouter();
  const isPost =
    pathname === "/blog/[slug]" || pathname === "/work/[projectId]";

  return (
    <ThemeProvider>
      <Header showProgress={isPost} />
      <Component {...pageProps} />
      <Footer />
    </ThemeProvider>
  );
}
