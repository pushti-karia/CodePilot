import Editor from "@monaco-editor/react";
import { LANGUAGES } from "../constants";

// Maps our language values to Monaco's language identifiers
const MONACO_LANG_MAP = {
  javascript: "javascript",
  python: "python",
  java: "java",
  "c++": "cpp",
  typescript: "typescript",
};

const CodeEditor = ({ code, language, onCodeChange, onLanguageChange }) => {
  return (
    <div className="flex flex-col h-full">
      {/* Editor toolbar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-gray-900 border-b border-white/10 rounded-t-xl">
        <div className="flex items-center gap-2">
          {/* Traffic light dots */}
          <span className="w-3 h-3 rounded-full bg-red-500/70" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <span className="w-3 h-3 rounded-full bg-green-500/70" />
        </div>
        {/* Language selector */}
        <select
          value={language}
          onChange={(e) => onLanguageChange(e.target.value)}
          className="bg-gray-800 text-gray-300 text-xs px-3 py-1.5 rounded-lg border border-white/10 focus:outline-none focus:border-violet-500 cursor-pointer transition-colors"
        >
          {LANGUAGES.map((lang) => (
            <option key={lang.value} value={lang.value}>
              {lang.label}
            </option>
          ))}
        </select>
      </div>

      {/* Monaco Editor */}
      <div className="flex-1 rounded-b-xl overflow-hidden border border-t-0 border-white/10">
        <Editor
          height="100%"
          language={MONACO_LANG_MAP[language] || "javascript"}
          value={code}
          onChange={(val) => onCodeChange(val || "")}
          theme="vs-dark"
          options={{
            fontSize: 14,
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            padding: { top: 16, bottom: 16 },
            lineNumbers: "on",
            renderLineHighlight: "line",
            smoothScrolling: true,
            cursorBlinking: "smooth",
            wordWrap: "on",
          }}
        />
      </div>
    </div>
  );
};

export default CodeEditor;
