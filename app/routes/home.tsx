import { useState } from "react";
import type { Route } from "./+types/home";
import { marked } from "marked";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Markdown Previewer" },
    { name: "description", content: "Markdown Previewer" },
  ];
}

export default function Home() {
  const defaultContent = `
# This is Heading 1
## This is Heading 2
This is a [hyperlink](https://www.freecodecamp.org)

Inline Code \`<div>Hello World!</div>\`

\`\`\`
function greet() {
  console.log("Hello World!")
}
\`\`\`

- This is a list item
> This is a blockquote

![This is an image](https://design-style-guide.freecodecamp.org/img/fcc_primary_large.svg)

This is *italic* text.
This is **bold** text.
This is ~~strikethrough~~ text.
`;

  const [value, setValue] = useState(defaultContent);
  const rawMarkup = marked(value, { breaks: true }) as string;
  return (
    <main>
      <textarea
        id="editor"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="w-full h-64 bg-slate-800 text-white px-8 outline-none"
      />
      <div
        id="preview"
        className="prose prose-invert max-w-none bg-slate-800 p-8"
        dangerouslySetInnerHTML={{ __html: rawMarkup }}
      />
    </main>
  );
}
