import React from "react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { github as lightThemeConfig } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { anOldHope as darkThemeConfig } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { useDarkMode } from "@/shared/hooks/use-dark-mode.ts";

interface CodeBlockProps {
  code: string;
}

export function CodeBlock({ code }: CodeBlockProps) {
  const darkMode = useDarkMode();

  return (
    <SyntaxHighlighter language="JavaScript" style={darkMode ? darkThemeConfig : lightThemeConfig}>
      {code}
    </SyntaxHighlighter>
  );
}
