import React, { useState } from "react";
import { createRoot } from "react-dom/client";
// import Brochure from "./Brochure.jsx";
// import Zine2024 from "./Zine2024.jsx";
// import Ohana from './Ohana2025.jsx';
import CS from "./CorporateSponsorship";
import './index.css';

const root = createRoot(document.getElementById("root"));


function App() {

  return <div className={"center"}>
    <CS />
  </div >;
};

root.render(<App />);
