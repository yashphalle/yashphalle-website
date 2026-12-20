import React from "react";
import ReactDOM from "react-dom";
import { BaseProvider, LightTheme } from "baseui";
import { Provider as StyletronProvider } from "styletron-react";
import { Client as Styletron } from "styletron-engine-atomic";

import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";
import App from "./App";
import "./assests/font-awesome/css/all.css";
import { loadContent } from "./contentLoader";

const engine = new Styletron();

// Pull live content from Supabase first; falls back to portfolio.js.
loadContent().then(() => {
  ReactDOM.render(
    <StyletronProvider value={engine}>
      <BaseProvider theme={LightTheme}>
        <App />
      </BaseProvider>
    </StyletronProvider>,
    document.getElementById("root")
  );
});
