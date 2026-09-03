import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function CodeAnalysis() {
  const { id } = useParams();

  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState("");
  const [code, setCode] = useState("");

  const [analysis, setAnalysis] = useState(null);

  const [loadingFiles, setLoadingFiles] = useState(false);
  const [loadingCode, setLoadingCode] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  const [error, setError] = useState("");

  // ==========================================
  // FETCH REPOSITORY FILES
  // ==========================================

  useEffect(() => {
    if (!id) {
      console.log("No repository ID found");
      return;
    }

    const fetchFiles = async () => {
      try {
        setLoadingFiles(true);
        setError("");

        console.log("Repository ID:", id);

        const response = await fetch(
          `http://localhost:4000/user/github/repos/${id}/files`,
          {
            credentials: "include",
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to fetch repository files"
          );
        }

        if (!Array.isArray(data)) {
          throw new Error("Repository files response is not an array");
        }

        setFiles(data);
      } catch (error) {
        console.error("FETCH FILES ERROR:", error);
        setError(error.message);
      } finally {
        setLoadingFiles(false);
      }
    };

    fetchFiles();
  }, [id]);

  // ==========================================
  // FETCH SELECTED FILE CODE
  // ==========================================

  const handleFileChange = async (event) => {
    const path = event.target.value;

    setSelectedFile(path);
    setCode("");
    setAnalysis(null);
    setError("");

    if (!path || !id) {
      return;
    }

    try {
      setLoadingCode(true);

      const response = await fetch(
        `http://localhost:4000/user/github/repos/${id}/file?path=${encodeURIComponent(
          path
        )}`,
        {
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to fetch file code"
        );
      }

      setCode(data.content || "");
    } catch (error) {
      console.error("FETCH CODE ERROR:", error);
      setError(error.message);
    } finally {
      setLoadingCode(false);
    }
  };

  // ==========================================
  // AI CODE ANALYSIS
  // ==========================================

  const handleAIAnalysis = async () => {
    if (!id) {
      setError("Repository ID is missing.");
      return;
    }

    if (!code.trim()) {
      setError("Please select a file first.");
      return;
    }

    try {
      setAnalyzing(true);
      setError("");
      setAnalysis(null);

      const response = await fetch(
        `http://localhost:4000/user/github/repos/${id}/ai-analysis`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          credentials: "include",

          body: JSON.stringify({
            code: code,
            filename: selectedFile,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "AI analysis failed"
        );
      }

      setAnalysis(data);

      console.log("AI ANALYSIS:", data);
    } catch (error) {
      console.error("AI ANALYSIS ERROR:", error);
      setError(error.message);
    } finally {
      setAnalyzing(false);
    }
  };

  // ==========================================
  // NO REPOSITORY ID
  // ==========================================

  if (!id) {
    return (
      <div className="min-h-screen">
        <h1 className="text-3xl font-bold">
          Code Analysis
        </h1>

        <p className="mt-3 text-base-content/70">
          Please select a repository first.
        </p>

        <Link
          to="/repositories"
          className="btn btn-primary mt-6"
        >
          Go to Repositories
        </Link>
      </div>
    );
  }

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="min-h-screen">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">

        <div>
          <h1 className="text-3xl font-bold">
            Code Analysis
          </h1>

          <p className="mt-2 text-base-content/70">
            Analyze your repository files using AI.
          </p>
        </div>

        <Link
          to={`/insights/${id}`}
          className="btn btn-secondary"
        >
          AI Insights
        </Link>

      </div>

      {/* ERROR */}
      {error && (
        <div className="alert alert-error mb-6">
          <span>{error}</span>
        </div>
      )}

      {/* REPOSITORY ID */}
      <div className="alert alert-info mb-6">
        <span>
          Repository ID: <strong>{id}</strong>
        </span>
      </div>

      {/* FILE SELECT */}
      <div className="card bg-base-200 shadow">
        <div className="card-body">

          <h2 className="card-title">
            Select File
          </h2>

          {loadingFiles ? (
            <p>Loading repository files...</p>
          ) : files.length === 0 ? (
            <p>
              No source files found in this repository.
            </p>
          ) : (
            <select
              className="select select-bordered w-full"
              value={selectedFile}
              onChange={handleFileChange}
            >
              <option value="">
                Select a file
              </option>

              {files.map((file, index) => (
                <option
                  key={file.sha || file.path || index}
                  value={file.path}
                >
                  {file.path}
                </option>
              ))}
            </select>
          )}

        </div>
      </div>

      {/* CODE */}
      {selectedFile && (
        <div className="card bg-base-200 shadow mt-6">

          <div className="card-body">

            <h2 className="card-title">
              {selectedFile}
            </h2>

            {loadingCode ? (
              <p>Loading code...</p>
            ) : (
              <textarea
                className="textarea textarea-bordered w-full h-96 font-mono"
                value={code}
                readOnly
              />
            )}

            <button
              className="btn btn-primary mt-4"
              onClick={handleAIAnalysis}
              disabled={analyzing || !code}
            >
              {analyzing
                ? "Analyzing..."
                : " Analyze with AI"}
            </button>

          </div>
        </div>
      )}

      {/* AI RESULT */}
      {analysis && (
        <div className="card bg-base-200 shadow mt-6">

          <div className="card-body">

            <h2 className="card-title">
              AI Analysis
            </h2>

            {analysis.summary && (
              <div className="mt-4">
                <h3 className="font-bold text-lg">
                  Summary
                </h3>

                <p className="mt-2">
                  {analysis.summary}
                </p>
              </div>
            )}

            {analysis.issues && (
              <div className="mt-6">

                <h3 className="font-bold text-lg">
                  Issues
                </h3>

                <ul className="list-disc ml-6 mt-2">

                  {Array.isArray(analysis.issues)
                    ? analysis.issues.map((issue, index) => (
                        <li key={index}>
                          {issue}
                        </li>
                      ))
                    : (
                        <li>{analysis.issues}</li>
                      )}

                </ul>

              </div>
            )}

            {analysis.suggestions && (
              <div className="mt-6">

                <h3 className="font-bold text-lg">
                  Suggestions
                </h3>

                <ul className="list-disc ml-6 mt-2">

                  {Array.isArray(analysis.suggestions)
                    ? analysis.suggestions.map(
                        (suggestion, index) => (
                          <li key={index}>
                            {suggestion}
                          </li>
                        )
                      )
                    : (
                        <li>{analysis.suggestions}</li>
                      )}

                </ul>

              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

export default CodeAnalysis;