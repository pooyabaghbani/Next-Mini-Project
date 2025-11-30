"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import Button from "./Button";

function Toggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  useEffect(() => {
    setMounted(() => true);
  }, []);
  if (!mounted) {
    return null;
  }
  return (
    <Button
      onClick={() => {
        if (theme === "light") {
          return setTheme("dark");
        }
        return setTheme("light");
      }}
      type="button"
      size="sm"
      className=""
    >
      Toggle to {theme === "light" ? "dark" : "light"} theme
    </Button>
  );
}

export default Toggle;
