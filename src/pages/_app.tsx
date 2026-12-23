import * as React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { AppProps } from "next/app";
import Head from "next/head";

import { AppContainer } from "../components/AppContainer";
import { ThemeProvider } from "../components/Theme/ThemeProvider";
import { useAppTheme } from "../hooks/useAppTheme";
import "../styles/global.css";

const queryClientOptions = {
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
      refetchOnMount: true,
    },
    mutations: {
      retry: 1,
    },
  },
};

export default function App(props: AppProps): React.ReactElement {
  const { Component, pageProps } = props;
  const [queryClient] = React.useState(() => new QueryClient(queryClientOptions));
  const { theme, setTheme } = useAppTheme();

  return (
    <>
      <Head>
        <title>Book Cook</title>
        <meta
          name="description"
          content="Save your favorite recipes, make ingredient checklists, and plan the week's meals in your own digital cookbook."
        />
      </Head>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={theme} setTheme={setTheme}>
          <AppContainer>
            <Component {...pageProps} />
          </AppContainer>
        </ThemeProvider>
      </QueryClientProvider>
    </>
  );
}
