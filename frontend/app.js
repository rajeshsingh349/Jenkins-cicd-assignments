
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Flask URL: localhost for local testing.
// Docker Compose will override this with the backend service name.
const FLASK_URL =
  process.env.FLASK_URL || "http://127.0.0.1:5000";

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use("/static", express.static(path.join(__dirname, "public")));

// Display the HTML form.
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

// Receive the form submission and forward it to Flask.
app.post("/submit", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const response = await fetch(`${FLASK_URL}/submit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, message })
    });

    const result = await response.json();

    if (!response.ok) {
      return res.status(response.status).send(`
        <h2>Submission failed</h2>
        <p>${result.message || "Please check your form."}</p>
        <a href="/">Back to form</a>
      `);
    }

    res.send(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Submission Successful</title>
        <link rel="stylesheet" href="/static/style.css">
      </head>
      <body>
        <main class="container">
          <h1>${result.message}</h1>
          <p><strong>Name:</strong> ${escapeHtml(result.data.name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(result.data.email)}</p>
          <p><strong>Message:</strong> ${escapeHtml(result.data.message)}</p>
          <a class="back-link" href="/">Submit another response</a>
        </main>
      </body>
      </html>
    `);
  } catch (error) {
    console.error("Flask backend request failed:", error.message);
    res.status(502).send(`
      <h2>Backend unavailable</h2>
      <p>Could not connect to the Flask service. Please try again.</p>
      <a href="/">Back to form</a>
    `);
  }
});

// Escape user-provided text before inserting it into HTML.
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Express frontend running on port ${PORT}`);
});
