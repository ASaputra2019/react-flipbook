import React, { useState } from "react";
import { createRoot } from "react-dom/client";
// import Brochure from "./Brochure";
import Zine2024 from "./Zine2024";
import './index.css';

const root = createRoot(document.getElementById("root"));


function App() {

  return <div className={"center"}>
    <Zine2024 />
  </div >;
};

root.render(<App />);
