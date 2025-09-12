import React, { useState } from "react";
import { createRoot } from "react-dom/client";
// import Brochure from "./Brochure.jsx";
// import Zine2024 from "./Zine2024.jsx";
import Ohana from './Ohana2025.jsx';
import './index.css';

const root = createRoot(document.getElementById("root"));


function App() {

  return <div className={"center"}>
    <Ohana />
  </div >;
};

root.render(<App />);
