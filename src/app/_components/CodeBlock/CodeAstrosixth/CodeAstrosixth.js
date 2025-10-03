import { useState } from "react";

export default function Home() {
  const sampleCode = `
---
// Using slots for injecting page-specific content
const { title } = Astro.props;
---

<html>
  <head>
    <title>{title}</title>
  </head>
  <body>
    <header>
      <h1>My Astro App</h1>
    </header>
    <main>
      <slot />
    </main>
    <footer>
      <p>&copy; 2024 My Astro App</p>
    </footer>
  </body>
</html>



  `;

  const [isCopied, setIsCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(sampleCode);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000); // Reset after 2 seconds
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  // Split code into lines
  const codeLines = sampleCode.trim().split("\n");

  return (
    <div className="bg-gray-900 text-white">
      {/* <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-4">
        Dark Themed Code Block Example
      </h1> */}
      <div className="relative bg-gray-900 text-white rounded-lg shadow-lg ">
        <button
          onClick={copyToClipboard}
          className="absolute top-3 right-2 bg-gray-800 hover:bg-gray-700 text-white text-xs font-medium py-1 px-2 rounded"
        >
          {isCopied ? "Copied!" : "Copy"}
        </button>
        <pre className="p-4 overflow-x-auto text-sm leading-normal">
          <code className="whitespace-pre-wrap">
            {codeLines.map((line, index) => (
              <div key={index} className="flex">
                <span className="text-gray-400 mr-4">{index + 1}</span>{" "}
                {/* Line number */}
                <span>{line}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
