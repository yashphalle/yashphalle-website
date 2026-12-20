import React from "react";
import ReactDOM from "react-dom";

import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";
import App from "./App";
import "./assests/font-awesome/css/all.css";
import { loadContent } from "./contentLoader";

// Pull live content from Supabase first; falls back to portfolio.js.
loadContent().then(() => {
  ReactDOM.render(<App />, document.getElementById("root"));
});
