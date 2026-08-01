import { BrowserRouter } from "react-router-dom";
import { ReactNode, StrictMode } from "react";
import { HelmetProvider } from "react-helmet-async";
import { DynamicThemeProvider } from "./components/DynamicThemeProvider";
import PageMeta from "../seo/PageMeta";
import GoogleAnalytics from "../seo/GoogleAnalytics";

type Props = {
  children: ReactNode;
};

export default function AllProviders({ children }: Props) {
  return (
    <StrictMode>
      <HelmetProvider>
        <BrowserRouter>
          <PageMeta />
          <GoogleAnalytics />
          <DynamicThemeProvider>{children}</DynamicThemeProvider>
        </BrowserRouter>
      </HelmetProvider>
    </StrictMode>
  );
}
