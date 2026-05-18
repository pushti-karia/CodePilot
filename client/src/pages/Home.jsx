import { useState } from "react";
import toast from "react-hot-toast";
import CodeEditor from "../components/CodeEditor";
import ExplanationPanel from "../components/ExplanationPanel";
import { useExplain } from "../hooks/useExplain";
import { DEFAULT_CODE } from "../constants";

const Home = () => {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [language, setLanguage] = useState("javascript");
  const { explanation, loading, error, explain, clear } = useExplain();

  const handleExplain = () => explain(language, code);

  const handleClear = () => {
    setCode("");
    clear();
    toast("Editor cleared", { icon: "🗑️" });
  };

  return (
    <main className="flex-1 p-4 md:p-6">
      {/* Page heading */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Code Explainer</h1>
        <p className="text-gray-400 text-sm mt-1">
          Paste any code and get a beginner-friendly, line-by-line explanation powered by AI.
        </p>
      </div>

      {/* Two-column layout on desktop, stacked on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-[calc(100vh-220px)] min-h-[500px]">

        {/* Left — Code Editor */}
        <div className="glass rounded-xl flex flex-col overflow-hidden">
          <CodeEditor
            code={code}
            language={language}
            onCodeChange={setCode}
            onLanguageChange={setLanguage}
          />
          {/* Action buttons */}
          <div className="flex items-center gap-3 p-3 border-t border-white/10 bg-gray-900/50">
            <button
              onClick={handleExplain}
              disabled={loading}
              className="flex-1 bg-violet-600 hover:bg-violet-500 disabled:bg-violet-800 disabled:cursor-not-allowed text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-violet-500/20"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>✨ Explain Code</>
              )}
            </button>
            <button
              onClick={handleClear}
              disabled={loading}
              className="px-4 py-2.5 text-sm text-gray-400 hover:text-white bg-gray-800 hover:bg-gray-700 rounded-lg border border-white/10 transition-all disabled:opacity-50"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Right — Explanation Panel */}
        <div className="glass rounded-xl flex flex-col overflow-hidden">
          <ExplanationPanel explanation={explanation} loading={loading} error={error} />
        </div>
      </div>
    </main>
  );
};

export default Home;
