import React from "react";

export const ThemeToggleContext = React.createContext({
  isDark: false,
  toggle: () => {},
});
