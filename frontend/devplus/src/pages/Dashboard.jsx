import React, { useEffect, useState } from "react";

function Dashboard() {
  const [repos, setRepos] = useState([]);
  const [githubConnected, setGithubConnected] = useState(false);
  const [loading, setLoading] = useState(true);

  const checkGithubConnection = async () => {
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:4000/user/github/repos",
        {
          credentials: "include",
        }
      );

      const data = await response.json();

      if (response.ok) {
        // GitHub connected
        setGithubConnected(true);
        setRepos(Array.isArray(data) ? data : []);
      } else {
        // GitHub not connected
        setGithubConnected(false);
        setRepos([]);
      }
    } catch (error) {
      console.log("GitHub connection error:", error);

      setGithubConnected(false);
      setRepos([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkGithubConnection();
  }, []);

  const connectGithub = () => {
    window.location.href =
      "http://localhost:4000/user/github";
  };

  const disconnectGithub = () => {
    // For now remove frontend GitHub status
    // Actual backend session disconnect route
    // can be added later.
    setGithubConnected(false);
    setRepos([]);
  };

  return (
    <div className="space-y-6">

      {/* ================= HEADER ================= */}
      <div>
        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome to DevPulse. Monitor your GitHub development activity.
        </p>
      </div>


      {/* ================= GITHUB CONNECTION ================= */}
      <div className="card bg-base-200 shadow-md">
        <div className="card-body">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

            <div>
              <h2 className="card-title">
                GitHub Connection
              </h2>

              <p className="text-gray-500 mt-1">
                {githubConnected
                  ? "Your GitHub account is connected."
                  : "Connect GitHub to analyze your repositories."}
              </p>
            </div>


            {/* Status */}
            <div className="flex items-center gap-3">

              {loading ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : githubConnected ? (
                <>
                  <div className="badge badge-success gap-2 p-3">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    Connected
                  </div>

                  <button
                    onClick={disconnectGithub}
                    className="btn btn-error btn-sm"
                  >
                    Disconnect
                  </button>
                </>
              ) : (
                <>
                  <div className="badge badge-error gap-2 p-3">
                    <span className="w-2 h-2 rounded-full bg-red-500"></span>
                    Disconnected
                  </div>

                  <button
                    onClick={connectGithub}
                    className="btn btn-primary btn-sm"
                  >
                    Connect GitHub
                  </button>
                </>
              )}

            </div>

          </div>

        </div>
      </div>


      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Repositories */}
        <div className="card bg-base-200 shadow-md">
          <div className="card-body">

            <h2 className="text-gray-500">
              Repositories
            </h2>

            <p className="text-3xl font-bold">
              {githubConnected ? repos.length : 0}
            </p>

          </div>
        </div>


        {/* GitHub Status */}
        <div className="card bg-base-200 shadow-md">
          <div className="card-body">

            <h2 className="text-gray-500">
              GitHub Status
            </h2>

            <p className="text-2xl font-bold">
              {githubConnected
                ? "Connected"
                : "Disconnected"}
            </p>

          </div>
        </div>


        {/* AI Analysis */}
        <div className="card bg-base-200 shadow-md">
          <div className="card-body">

            <h2 className="text-gray-500">
              AI Analysis
            </h2>

            <p className="text-2xl font-bold">
              Ready
            </p>

          </div>
        </div>

      </div>


      {/* ================= REPOSITORIES ================= */}
      <div className="card bg-base-200 shadow-md">

        <div className="card-body">

          <div className="flex justify-between items-center">

            <div>
              <h2 className="card-title">
                Recent Repositories
              </h2>

              <p className="text-gray-500">
                Your latest GitHub repositories.
              </p>
            </div>

          </div>


          {/* Loading */}
          {loading && (
            <div className="flex justify-center py-10">
              <span className="loading loading-spinner loading-lg"></span>
            </div>
          )}


          {/* Disconnected */}
          {!loading && !githubConnected && (
            <div className="text-center py-10">

              <div className="text-5xl mb-4">
                
              </div>

              <h3 className="text-xl font-semibold">
                GitHub is not connected
              </h3>

              <p className="text-gray-500 mt-2 mb-4">
                Connect your GitHub account to see your repositories.
              </p>

              <button
                onClick={connectGithub}
                className="btn btn-primary"
              >
                Connect GitHub
              </button>

            </div>
          )}


          {/* No repositories */}
          {!loading &&
            githubConnected &&
            repos.length === 0 && (
              <div className="text-center py-10">

                <h3 className="text-xl font-semibold">
                  No repositories found
                </h3>

                <p className="text-gray-500 mt-2">
                  No GitHub repositories are available.
                </p>

              </div>
            )}


          {/* Repository List */}
          {!loading &&
            githubConnected &&
            repos.length > 0 && (
              <div className="space-y-3 mt-4">

                {repos.slice(0, 5).map((repo) => (
                  <div
                    key={repo.id}
                    className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-4 bg-base-100 rounded-lg"
                  >

                    <div>

                      <h3 className="font-semibold">
                        {repo.name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        {repo.description ||
                          "No description"}
                      </p>

                    </div>


                    <div className="flex items-center gap-2">

                      <span className="badge badge-outline">
                        {repo.language || "Unknown"}
                      </span>

                      <span className="badge badge-outline">
                         {repo.stargazers_count || 0}
                      </span>

                    </div>

                  </div>
                ))}

              </div>
            )}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;