import { useState } from "react";
import { explainCode } from "../services/api";

/**
 * Manages all state and logic for the code explanation feature.
 */
export const useExplain = () => {
  const [explanation, setExplanation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const explain = async (language, code) => {
    if (!code.trim()) {
      setError("Please enter some code first.");
      return;
    }
    setLoading(true);
    setError("");
    setExplanation("");
    try {
      const result = await explainCode(language, code);
      setExplanation(result);
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const clear = () => {
    setExplanation("");
    setError("");
  };

  return { explanation, loading, error, explain, clear };
};
