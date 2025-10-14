import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import AppWrapper from "./components/layout/AppWrapper";

function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}

export default App;
