import React from "react";
import Welcome from "./component/Welcome";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import Link from "./component/Link";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/Lin/*" element={<Link />} /> 
      </Routes>
    </div>
  );
};

export default App;
