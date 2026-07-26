import React from "react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

interface CodeBlockProps {
  code: string;
}

export function CodeBlock({ code }: CodeBlockProps) {
  return (
    <SyntaxHighlighter language="JavaScript" style={vscDarkPlus}>
      {code}
    </SyntaxHighlighter>
  );
}
