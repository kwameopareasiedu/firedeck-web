import React from "react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { anOldHope as themeConfig } from "react-syntax-highlighter/dist/esm/styles/hljs";

interface CodeBlockProps {
  code: string;
}

export function CodeBlock({ code }: CodeBlockProps) {
  return (
    <SyntaxHighlighter language="JavaScript" style={themeConfig}>
      {code}
    </SyntaxHighlighter>
  );
}
