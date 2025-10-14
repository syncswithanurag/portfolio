import React from "react";
import Main from "./components/layouts/Main";
import AllProviders from "./provider/AllProviders";
import Home from "./pages/home";

const App: React.FC = () => {
  return (
    <AllProviders>
      <Main>
        <Home/>
      </Main>
    </AllProviders>
  );
};

export default App;
