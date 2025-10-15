import { BrowserRouter } from "react-router-dom";
import { ReactNode, StrictMode } from "react";
import { DynamicThemeProvider } from "./components/DynamicThemeProvider";

type Props = {
  children: ReactNode;
};

export default function AllProviders({ children }: Props) {
  return (
    <StrictMode>
      <BrowserRouter>
        <DynamicThemeProvider>{children}</DynamicThemeProvider>
      </BrowserRouter>
    </StrictMode>
  );
}
