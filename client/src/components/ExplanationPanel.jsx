import ReactMarkdown from "react-markdown";
import toast from "react-hot-toast";
import LoadingSpinner from "./LoadingSpinner";

const ExplanationPanel = ({ explanation, loading, error }) => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(explanation);
    toast.success("Explanation copied!");
  };

  // Empty state
  if (!loading && !explanation && !error) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-3 py-16 text-center">
        <div className="w-14 h-14 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-2xl">
          🤖
        </div>
        <p className="text-gray-300 font-medium">Ready to explain</p>
        <p className="text-gray-500 text-sm max-w-xs">
          Paste your code in the editor and click <span className="text-violet-400">"Explain Code"</span> to get a beginner-friendly breakdown.
        </p>
      </div>
    );
  }

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="m-4 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
        ⚠️ {error}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Panel header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-sm font-medium text-gray-300">AI Explanation</span>
        </div>
        <button
          onClick={copyToClipboard}
          className="text-xs text-gray-400 hover:text-white bg-gray-800 hover:bg-gray-700 px-3 py-1.5 rounded-lg border border-white/10 transition-all flex items-center gap-1.5"
        >
          📋 Copy
        </button>
      </div>

      {/* Markdown content */}
      <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
        <div className="prose prose-invert prose-sm max-w-none
          prose-headings:text-violet-300 prose-headings:font-semibold
          prose-p:text-gray-300 prose-p:leading-relaxed
          prose-code:text-violet-300 prose-code:bg-violet-500/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-xs
          prose-pre:bg-gray-900 prose-pre:border prose-pre:border-white/10 prose-pre:rounded-xl
          prose-strong:text-white
          prose-li:text-gray-300
          prose-ul:space-y-1
          prose-hr:border-white/10">
          <ReactMarkdown>{explanation}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
};

export default ExplanationPanel;
