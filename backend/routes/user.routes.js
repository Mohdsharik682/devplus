
const express = require("express");
const passport = require("passport");
const axios = require("axios");
const Groq = require("groq-sdk");


const {
  signup,
  login,
} = require("../controllers/user.controller");

const router = express.Router();


// =====================================================
// GROQ AI
// =====================================================

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});


// =====================================================
// COMMON GITHUB HEADERS
// =====================================================

const getGithubHeaders = (token) => ({
  Authorization: `Bearer ${token}`,
  Accept: "application/vnd.github+json",
});


// =====================================================
// GITHUB LOGIN
// =====================================================

router.get(
  "/github",
  passport.authenticate("github", {
    scope: ["repo"],
  })
);


// =====================================================
// GITHUB CALLBACK
// =====================================================

router.get(
  "/github/callback",
  passport.authenticate("github", {
    failureRedirect: "/login",
  }),
  (req, res) => {
    res.redirect("http://localhost:5173/");
  }
);


// =====================================================
// NORMAL AUTH
// =====================================================

router.post("/signup", signup);

router.post("/login", login);


// =====================================================
// GET ALL GITHUB REPOSITORIES
// =====================================================

router.get("/github/repos", async (req, res) => {
  try {

    if (!req.user) {
      return res.status(401).json({
        message: "Please login with GitHub",
      });
    }

    const response = await axios.get(
      "https://api.github.com/user/repos",
      {
        headers: getGithubHeaders(
          req.user.githubAccessToken
        ),
        params: {
          per_page: 100,
          sort: "updated",
        },
      }
    );

    res.json(response.data);

  } catch (error) {

    console.log(
      "GITHUB REPOSITORIES ERROR:",
      error.response?.data || error.message
    );

    res.status(
      error.response?.status || 500
    ).json({
      message:
        "Failed to fetch repositories",
    });
  }
});


// =====================================================
// GET SINGLE REPOSITORY
// =====================================================

router.get(
  "/github/repos/:id",
  async (req, res) => {

    try {

      if (!req.user) {
        return res.status(401).json({
          message: "Please login with GitHub",
        });
      }

      const response = await axios.get(
        `https://api.github.com/repositories/${req.params.id}`,
        {
          headers: getGithubHeaders(
            req.user.githubAccessToken
          ),
        }
      );

      res.json(response.data);

    } catch (error) {

      console.log(
        "REPOSITORY DETAILS ERROR:",
        error.response?.data || error.message
      );

      res.status(
        error.response?.status || 500
      ).json({
        message:
          "Failed to fetch repository details",
      });
    }
  }
);


// =====================================================
// BASIC REPOSITORY ANALYSIS
// =====================================================

router.get(
  "/github/repos/:id/analyze",
  async (req, res) => {

    try {

      if (!req.user) {
        return res.status(401).json({
          message: "Please login with GitHub",
        });
      }

      const response = await axios.get(
        `https://api.github.com/repositories/${req.params.id}`,
        {
          headers: getGithubHeaders(
            req.user.githubAccessToken
          ),
        }
      );

      const repo = response.data;

      res.json({

        name:
          repo.name,

        language:
          repo.language || "Unknown",

        stars:
          repo.stargazers_count || 0,

        forks:
          repo.forks_count || 0,

        size:
          repo.size || 0,

        default_branch:
          repo.default_branch,

        description:
          repo.description || "No description",

        html_url:
          repo.html_url,

      });

    } catch (error) {

      console.log(
        "BASIC ANALYSIS ERROR:",
        error.response?.data || error.message
      );

      res.status(
        error.response?.status || 500
      ).json({
        message:
          "Repository analysis failed",
      });
    }
  }
);


// =====================================================
// GET REPOSITORY FILES
// =====================================================

router.get(
  "/github/repos/:id/files",
  async (req, res) => {

    try {

      if (!req.user) {
        return res.status(401).json({
          message: "Please login with GitHub",
        });
      }

      const headers = getGithubHeaders(
        req.user.githubAccessToken
      );


      // -----------------------------------------------
      // Get repository information
      // -----------------------------------------------

      const repoResponse = await axios.get(
        `https://api.github.com/repositories/${req.params.id}`,
        {
          headers,
        }
      );

      const repo = repoResponse.data;

      const owner =
        repo.owner.login;

      const repoName =
        repo.name;

      const defaultBranch =
        repo.default_branch;


      console.log(
        "OWNER:",
        owner
      );

      console.log(
        "REPOSITORY:",
        repoName
      );

      console.log(
        "BRANCH:",
        defaultBranch
      );


      // -----------------------------------------------
      // Get repository tree
      // -----------------------------------------------

      const treeResponse = await axios.get(
        `https://api.github.com/repos/${owner}/${repoName}/git/trees/${encodeURIComponent(defaultBranch)}?recursive=1`,
        {
          headers,
        }
      );


      const tree =
        treeResponse.data.tree || [];


      // -----------------------------------------------
      // Return only files
      // -----------------------------------------------

      const files =
        tree
          .filter(
            (item) =>
              item.type === "blob"
          )
          .map((item) => ({

            path:
              item.path,

            size:
              item.size || 0,

          }));


      res.json(files);

    } catch (error) {

      console.log(
        "FILES ERROR:",
        error.response?.data ||
        error.message
      );

      res.status(
        error.response?.status || 500
      ).json({
        message:
          "Failed to fetch repository files",
      });
    }
  }
);


// =====================================================
// GET SINGLE FILE CONTENT
// =====================================================

router.get(
  "/github/repos/:id/file",
  async (req, res) => {

    try {

      if (!req.user) {
        return res.status(401).json({
          message: "Please login with GitHub",
        });
      }


      const {
        path,
      } = req.query;


      if (!path) {
        return res.status(400).json({
          message:
            "File path is required",
        });
      }


      const response = await axios.get(
        `https://api.github.com/repositories/${req.params.id}/contents/${path}`,
        {
          headers: getGithubHeaders(
            req.user.githubAccessToken
          ),
        }
      );


      if (
        !response.data.content
      ) {
        return res.status(400).json({
          message:
            "This file cannot be displayed",
        });
      }


      const content =
        Buffer
          .from(
            response.data.content,
            "base64"
          )
          .toString("utf-8");


      res.json({

        name:
          response.data.name,

        path:
          response.data.path,

        content,

      });

    } catch (error) {

      console.log(
        "FILE CONTENT ERROR:",
        error.response?.data ||
        error.message
      );

      res.status(
        error.response?.status || 500
      ).json({
        message:
          "Failed to fetch file content",
      });
    }
  }
);


// =====================================================
// AI ANALYSIS - SINGLE FILE
// =====================================================

router.post(
  "/github/repos/:id/ai-analysis",
  async (req, res) => {

    try {

      if (!req.user) {
        return res.status(401).json({
          message:
            "Please login with GitHub",
        });
      }


      if (!process.env.GROQ_API_KEY) {
        return res.status(500).json({
          message:
            "GROQ_API_KEY is missing in .env",
        });
      }


      const {
        code,
        filename,
      } = req.body;


      if (!code) {
        return res.status(400).json({
          message:
            "Code is required",
        });
      }


      const completion =
        await groq.chat.completions.create({

          model:
            "openai/gpt-oss-20b",

          temperature:
            0.2,
             response_format: {
            type: "json_object",
            },

          messages: [

            {
              role: "system",

              content: `
You are an expert software engineer and code reviewer.

Analyze the provided source code.

Return ONLY valid JSON.

Use exactly:

{
  "score": 0,
  "summary": "",
  "issues": [],
  "suggestions": []
}

Rules:

- score must be between 0 and 100
- issues must contain specific problems
- suggestions must be practical
- summary must be short
- no markdown
- no code fences
- JSON only
`,
            },

            {
              role: "user",

              content: `
Filename:
${filename || "Unknown"}

Source Code:

${code.substring(0, 15000)}
`,
            },

          ],
        });


      const aiText =
        completion
          .choices[0]
          .message
          .content;


      console.log(
        "AI FILE RESPONSE:"
      );

      console.log(
        aiText
      );


      const cleanedText =
        aiText
          .replace(
            /```json/gi,
            ""
          )
          .replace(
            /```/g,
            ""
          )
          .trim();


      let analysis;


      try {

        analysis =
          JSON.parse(
            cleanedText
          );

      } catch (jsonError) {

        console.log(
          "JSON PARSE ERROR:",
          jsonError.message
        );

        return res.status(500).json({
          message:
            "AI returned invalid JSON",
        });
      }


      res.json({

        filename:
          filename || "Unknown",

        score:
          analysis.score ?? 0,

        summary:
          analysis.summary ||
          "No summary available",

        issues:
          Array.isArray(
            analysis.issues
          )
            ? analysis.issues
            : [],

        suggestions:
          Array.isArray(
            analysis.suggestions
          )
            ? analysis.suggestions
            : [],

      });

    } catch (error) {

      console.log(
        "AI ERROR:"
      );

      console.log(
        error.response?.data ||
        error.message
      );

      res.status(500).json({
        message:
          "AI analysis failed",
      });
    }
  }
);


// =====================================================
// DEEP REPOSITORY AI INSIGHTS
// =====================================================

router.post(
  "/github/repos/:id/ai-insights",
  async (req, res) => {

    try {

      // -----------------------------------------------
      // GitHub login
      // -----------------------------------------------

      if (!req.user) {
        return res.status(401).json({
          message:
            "Please login with GitHub",
        });
      }


      // -----------------------------------------------
      // Groq API key
      // -----------------------------------------------

      if (!process.env.GROQ_API_KEY) {
        return res.status(500).json({
          message:
            "GROQ_API_KEY is missing in .env",
        });
      }


      const headers =
        getGithubHeaders(
          req.user.githubAccessToken
        );


      // -----------------------------------------------
      // Get repository information
      // -----------------------------------------------

      const repoResponse =
        await axios.get(
          `https://api.github.com/repositories/${req.params.id}`,
          {
            headers,
          }
        );


      const repo =
        repoResponse.data;


      const owner =
        repo.owner.login;

      const repoName =
        repo.name;

      const branch =
        repo.default_branch;


      console.log(
        "AI INSIGHTS REPOSITORY:",
        owner,
        repoName
      );

      console.log(
        "AI INSIGHTS BRANCH:",
        branch
      );


      // -----------------------------------------------
      // Get repository tree
      // -----------------------------------------------

      const treeResponse =
        await axios.get(
          `https://api.github.com/repos/${owner}/${repoName}/git/trees/${encodeURIComponent(branch)}?recursive=1`,
          {
            headers,
          }
        );


      const tree =
        treeResponse.data.tree || [];


      // -----------------------------------------------
      // Supported source files
      // -----------------------------------------------

      const extensions = [

        ".js",
        ".jsx",

        ".ts",
        ".tsx",

        ".py",

        ".java",

        ".c",
        ".cpp",
        ".h",

        ".html",
        ".css",

        ".json",

      ];


      const ignoredFiles = [

        "package-lock.json",

        "yarn.lock",

        "pnpm-lock.yaml",

      ];


      const sourceFiles =
        tree
          .filter((item) => {

            if (
              item.type !== "blob"
            ) {
              return false;
            }


            if (
              ignoredFiles.includes(
                item.path
              )
            ) {
              return false;
            }


            return extensions.some(
              (extension) =>
                item.path
                  .toLowerCase()
                  .endsWith(extension)
            );

          })
          .slice(0, 10);


      // -----------------------------------------------
      // Read source files
      // -----------------------------------------------

      let combinedCode = "";


      for (
        const file of sourceFiles
      ) {

        try {

          const fileResponse =
            await axios.get(

              `https://api.github.com/repos/${owner}/${repoName}/contents/${file.path}?ref=${encodeURIComponent(branch)}`,

              {
                headers,
              }

            );


          if (
            fileResponse.data &&
            fileResponse.data.content
          ) {

            const content =
              Buffer
                .from(
                  fileResponse.data.content,
                  "base64"
                )
                .toString("utf-8");


            combinedCode += `

==================================================
FILE: ${file.path}
==================================================

${content.substring(0, 7000)}

`;

          }

        } catch (fileError) {

          console.log(
            "FILE READ ERROR:",
            file.path,
            fileError.response?.data ||
            fileError.message
          );

        }
      }


      // -----------------------------------------------
      // Check source files
      // -----------------------------------------------

      if (
        !combinedCode.trim()
      ) {

        return res.status(400).json({
          message:
            "No supported source files found",
        });

      }


      // -----------------------------------------------
      // Limit AI input
      // -----------------------------------------------

      combinedCode =
        combinedCode.substring(
          0,
          45000
        );


      // -----------------------------------------------
      // Groq AI
      // -----------------------------------------------

      const completion =
        await groq.chat.completions.create({

          model:
            "openai/gpt-oss-20b",

          temperature:
            0.2,

          messages: [

            {
              role: "system",

              content: `
You are an expert software engineer,
software architect and code reviewer.

Analyze the GitHub repository.

Evaluate:

1. Code quality
2. Project structure
3. Readability
4. Error handling
5. Security
6. Performance
7. Maintainability
8. Best practices

Return ONLY valid JSON.

Use exactly:

{
  "score": 0,
  "summary": "",
  "strengths": [],
  "issues": [],
  "suggestions": []
}

Rules:

- score must be between 0 and 100
- strengths must contain useful positive observations
- issues must contain realistic problems
- suggestions must contain practical improvements
- summary must be concise
- no markdown
- no code fences
- JSON only
`,
            },

            {
              role: "user",

              content: `
Repository:
${repo.name}

Description:
${repo.description || "No description"}

Main Language:
${repo.language || "Unknown"}

Stars:
${repo.stargazers_count || 0}

Forks:
${repo.forks_count || 0}

Total Files:
${tree.length}

Files Analyzed:
${sourceFiles.length}

SOURCE CODE:

${combinedCode}
`,
            },

          ],
        });


      // -----------------------------------------------
      // Get AI response
      // -----------------------------------------------

      const aiText =
        completion
          .choices[0]
          .message
          .content;


      console.log(
        "\n========== REPOSITORY AI RESPONSE ==========\n"
      );

      console.log(
        aiText
      );


      // -----------------------------------------------
      // Clean JSON
      // -----------------------------------------------

      const cleanedText =
        aiText
          .replace(
            /```json/gi,
            ""
          )
          .replace(
            /```/g,
            ""
          )
          .trim();


      let analysis;


      try {

        analysis =
          JSON.parse(
            cleanedText
          );

      } catch (jsonError) {

        console.log(
          "REPOSITORY JSON ERROR:",
          jsonError.message
        );

        console.log(
          "RAW AI RESPONSE:",
          aiText
        );

        return res.status(500).json({
          message:
            "AI returned invalid JSON",
        });
      }


      // -----------------------------------------------
      // Final response
      // -----------------------------------------------

      res.json({

        repository:
          repo.name,

        language:
          repo.language ||
          "Unknown",

        totalFiles:
          tree.length,

        analyzedFiles:
          sourceFiles.length,

        score:
          analysis.score ?? 0,

        summary:
          analysis.summary ||
          "No summary available",

        strengths:
          Array.isArray(
            analysis.strengths
          )
            ? analysis.strengths
            : [],

        issues:
          Array.isArray(
            analysis.issues
          )
            ? analysis.issues
            : [],

        suggestions:
          Array.isArray(
            analysis.suggestions
          )
            ? analysis.suggestions
            : [],

      });

    } catch (error) {

      console.log(
        "\n========== REPOSITORY AI ERROR ==========\n"
      );

      console.log(
        error.response?.data ||
        error.message
      );

      res.status(
        error.response?.status || 500
      ).json({
        message:
          "Repository AI analysis failed",
      });
    }
  }
);


module.exports = router;
