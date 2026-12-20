import React, { useEffect, useState } from "react";
import "./App.css";
import "./dark.css";
import Main from "./containers/Main";
import { ThemeProvider } from "styled-components";
import { chosenTheme, darkTheme } from "./theme";
import { GlobalStyles } from "./global";
import { ThemeToggleContext } from "./themeToggle";

// Dark mode follows the visitor's device setting until they pick one.
function startsDark() {
  const saved = window.localStorage.getItem("theme");
  if (saved) return saved === "dark";
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches || false;
}

function App() {
  const [isDark, setIsDark] = useState(startsDark);
  const theme = isDark ? darkTheme : chosenTheme;

  useEffect(() => {
    document.body.classList.toggle("theme-dark", isDark);
  }, [isDark]);

  const toggle = () => {
    setIsDark((was) => {
      window.localStorage.setItem("theme", was ? "light" : "dark");
      return !was;
    });
  };

  return (
    <ThemeToggleContext.Provider value={{ isDark, toggle }}>
      <ThemeProvider theme={theme}>
        <>
          <GlobalStyles />
          <div>
            <Main theme={theme} />
          </div>
        </>
      </ThemeProvider>
    </ThemeToggleContext.Provider>
  );
}

export default App;
