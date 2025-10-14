import { BrowserRouter } from "react-router-dom";
import { ReactNode, StrictMode } from "react";

type Props = {
  children: ReactNode;
};

export default function AllProviders({ children }: Props) {
  return (
    <StrictMode>
      <BrowserRouter>{children}</BrowserRouter>
    </StrictMode>
  );
}
