
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function RepositoryDetails() {

  const { id } = useParams();

  const [repo, setRepo] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {

    fetch(`http://localhost:4000/user/github/repos/${id}`, {
      credentials: "include",
    })
      .then((response) => response.json())
      .then((data) => {
        setRepo(data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, [id]);

  const handleAnalysis = async () => {

    setLoading(true);

    try {

      const response = await fetch(
        `http://localhost:4000/user/github/repos/${id}/analyze`,
        {
          credentials: "include",
        }
      );

      const data = await response.json();

      setAnalysis(data);

    } catch (error) {

      console.log(error);

    }

    setLoading(false);
  };

  if (!repo) {
    return (
      <div className="text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-4xl">

      {/* Repository Header */}
      <div className="bg-slate-900 border border-white/10 rounded-2xl p-8 shadow-lg">

        <h1 className="text-3xl font-bold text-white">
          {repo.name}
        </h1>

        <p className="text-slate-400 mt-3">
          {repo.description || "No description available"}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-8">

          <div className="bg-slate-800 rounded-xl p-4">
            <p className="text-slate-400 text-sm">
              Stars
            </p>

            <p className="text-white text-xl font-bold mt-1">
               {repo.stargazers_count}
            </p>
          </div>

          <div className="bg-slate-800 rounded-xl p-4">
            <p className="text-slate-400 text-sm">
              Forks
            </p>

            <p className="text-white text-xl font-bold mt-1">
              {repo.forks_count}
            </p>
          </div>

          <div className="bg-slate-800 rounded-xl p-4">
            <p className="text-slate-400 text-sm">
              Language
            </p>

            <p className="text-white text-xl font-bold mt-1">
               {repo.language || "Unknown"}
            </p>
          </div>

        </div>

        {/* Buttons */}
        <div className="mt-8 flex gap-3 flex-wrap">

          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl transition"
          >
            View on GitHub →
          </a>

          <Link
            to={`/analysis/${id}`}
            className="bg-slate-700 hover:bg-slate-600 text-white px-6 py-3 rounded-xl transition"
          >
            Open Code Analysis →
          </Link>

        </div>

      </div>

      {/* Analysis Section */}
      <div className="bg-slate-900 border border-white/10 rounded-2xl p-8 shadow-lg mt-6">

        <h2 className="text-2xl font-bold text-white">
          Repository Analysis
        </h2>

        <p className="text-slate-400 mt-2">
          Analyze this repository to get basic project insights.
        </p>

        <button
          onClick={handleAnalysis}
          className="mt-6 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl transition"
        >
          {loading ? "Analyzing..." : "Analyze Repository"}
        </button>

        {/* Analysis Result */}
        {analysis && (
          <div className="mt-6 bg-slate-800 rounded-xl p-5 text-white">

            <h3 className="text-xl font-bold mb-4">
              Analysis Result
            </h3>

            <p>
              Language: {analysis.language || "Unknown"}
            </p>

            <p className="mt-2">
               Stars: {analysis.stars}
            </p>

            <p className="mt-2">
              Forks: {analysis.forks}
            </p>

            <p className="mt-2">
               Repository Size: {analysis.size || 0} KB
            </p>

          </div>
        )}

      </div>

    </div>
  );
}

export default RepositoryDetails;
