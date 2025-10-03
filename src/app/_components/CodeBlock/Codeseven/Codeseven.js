import { useState } from "react";

export default function Home() {
  const sampleCode = `
import { useState } from 'react';

const ContactForm = () => {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border px-4 py-2"
      />
      <button type="submit" className="bg-green-500 text-white px-4 py-2">
        Submit
      </button>
    </form>
  );
};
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
