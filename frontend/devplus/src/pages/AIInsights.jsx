import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";

function AIInsights() {
  const { id } = useParams();

  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ==========================================
  // GENERATE AI INSIGHTS
  // ==========================================

  const generateInsights = async () => {
    if (!id) {
      setError("Repository ID is missing.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setInsights(null);

      console.log("Generating AI insights for:", id);

      // IMPORTANT:
      // Backend route is /ai-insights
      const response = await fetch(
        `http://localhost:4000/user/github/repos/${id}/ai-insights`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      console.log("AI INSIGHTS RESPONSE:", data);

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to generate AI insights"
        );
      }

      setInsights(data);

    } catch (error) {
      console.error("AI INSIGHTS ERROR:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // NO REPOSITORY ID
  // ==========================================

  if (!id) {
    return (
      <div className="min-h-screen">

        <h1 className="text-3xl font-bold">
           AI Insights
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
  // MAIN PAGE
  // ==========================================

  return (
    <div className="min-h-screen">

      {/* HEADER */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold">
             AI Insights
          </h1>

          <p className="mt-2 text-base-content/70">
            Get AI-powered insights about your repository.
          </p>
        </div>

        <div className="flex gap-3">

          <Link
            to={`/analysis/${id}`}
            className="btn btn-outline"
          >
            Code Analysis
          </Link>

          <Link
            to="/repositories"
            className="btn btn-ghost"
          >
            Repositories
          </Link>

        </div>

      </div>

      {/* REPOSITORY ID */}

      <div className="alert alert-info mt-6">

        <span>
          Repository ID:
          <strong className="ml-2">
            {id}
          </strong>
        </span>

      </div>

      {/* ERROR */}

      {error && (
        <div className="alert alert-error mt-6">

          <span>
             {error}
          </span>

        </div>
      )}

      {/* GENERATE BUTTON */}

      {!insights && (
        <div className="card bg-base-200 shadow-lg mt-6">

          <div className="card-body">

            <h2 className="card-title">
              Generate Repository Insights
            </h2>

            <p className="text-base-content/70 mt-2">
              AI will analyze your repository structure,
              code quality, readability, security,
              performance and maintainability.
            </p>

            <button
              onClick={generateInsights}
              disabled={loading}
              className="btn btn-primary mt-4"
            >
              {loading
                ? " AI is analyzing..."
                : " Generate AI Insights"}
            </button>

          </div>

        </div>
      )}

      {/* ==========================================
          AI RESULTS
      ========================================== */}

      {insights && (
        <div className="space-y-6 mt-6">

          {/* SCORE */}

          <div className="card bg-base-200 shadow-lg">

            <div className="card-body">

              <h2 className="card-title">
                Project Score
              </h2>

              <div className="text-5xl font-bold mt-4">
                {insights.score ?? 0}
                <span className="text-2xl ml-1">
                  /100
                </span>
              </div>

            </div>

          </div>

          {/* SUMMARY */}

          <div className="card bg-base-200 shadow-lg">

            <div className="card-body">

              <h2 className="card-title">
                Project Summary
              </h2>

              <p className="mt-3 leading-7">
                {insights.summary ||
                  "No summary available."}
              </p>

            </div>

          </div>

          {/* STRENGTHS */}

          <div className="card bg-base-200 shadow-lg">

            <div className="card-body">

              <h2 className="card-title">
                Strengths
              </h2>

              {Array.isArray(insights.strengths) &&
              insights.strengths.length > 0 ? (
                <ul className="list-disc ml-6 mt-3 space-y-2">

                  {insights.strengths.map(
                    (strength, index) => (
                      <li key={index}>
                        {strength}
                      </li>
                    )
                  )}

                </ul>
              ) : (
                <p className="mt-3">
                  No strengths available.
                </p>
              )}

            </div>

          </div>

          {/* ISSUES */}

          <div className="card bg-base-200 shadow-lg">

            <div className="card-body">

              <h2 className="card-title">
                Issues
              </h2>

              {Array.isArray(insights.issues) &&
              insights.issues.length > 0 ? (
                <ul className="list-disc ml-6 mt-3 space-y-2">

                  {insights.issues.map(
                    (issue, index) => (
                      <li key={index}>
                        {issue}
                      </li>
                    )
                  )}

                </ul>
              ) : (
                <p className="mt-3">
                  No major issues found.
                </p>
              )}

            </div>

          </div>

          {/* SUGGESTIONS */}

          <div className="card bg-base-200 shadow-lg">

            <div className="card-body">

              <h2 className="card-title">
                Suggestions
              </h2>

              {Array.isArray(insights.suggestions) &&
              insights.suggestions.length > 0 ? (
                <ul className="list-disc ml-6 mt-3 space-y-2">

                  {insights.suggestions.map(
                    (suggestion, index) => (
                      <li key={index}>
                        {suggestion}
                      </li>
                    )
                  )}

                </ul>
              ) : (
                <p className="mt-3">
                  No suggestions available.
                </p>
              )}

            </div>

          </div>

          {/* GENERATE AGAIN */}

          <button
            onClick={generateInsights}
            disabled={loading}
            className="btn btn-primary"
          >
            {loading
              ? "Analyzing..."
              : " Generate Again"}
          </button>

        </div>
      )}

    </div>
  );
}

export default AIInsights;