import React from "react";
import AllProviders from "./provider/AllProviders";
import MainRoutes from "./routes/MainRoutes";

const App: React.FC = () => {
  return (
    <AllProviders>
      <MainRoutes />
    </AllProviders>
  );
};

export default App;
