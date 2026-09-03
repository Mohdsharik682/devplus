
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Repositories() {

  const [repos, setRepos] = useState([]);

  useEffect(() => {

    fetch("http://localhost:4000/user/github/repos", {
      credentials: "include",
    })
      .then((response) => response.json())
      .then((data) => {
        setRepos(data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, []);

  return (
    <div>

      <h1 className="text-3xl font-bold mb-6">
        Repositories
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {repos.map((repo) => (

          <Link
            key={repo.id}
            to={`/repository/${repo.id}`}
            className="block bg-slate-900 border border-white/10 rounded-2xl p-6 shadow-lg hover:border-indigo-500 transition"
          >

            <h2 className="text-xl font-bold text-white">
              {repo.name}
            </h2>

            <p className="text-slate-400 mt-2">
              {repo.description || "No description available"}
            </p>

            <div className="flex gap-5 mt-5 text-sm text-slate-300">

              <span>
                Star:- {repo.stargazers_count}
              </span>

              <span>
                Froks:- {repo.forks_count}
              </span>

              <span>
                Language:-{repo.language || "Unknown"}
              </span>

            </div>

            <span className="inline-block mt-5 text-indigo-400">
              View Repository →
            </span>

          </Link>

        ))}

      </div>

    </div>
  );
}

export default Repositories;

