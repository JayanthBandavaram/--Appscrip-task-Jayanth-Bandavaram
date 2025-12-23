import express from "express";
import React from "react";
import { renderToString } from "react-dom/server";
import App from "../src/App.jsx";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();


app.use(express.static(path.resolve(__dirname, "../dist")));


app.get("/", (req, res) => {
  const html = renderToString(React.createElement(App));

  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Discover Products | Metta Muse</title>
        <meta name="description" content="Browse curated products at Metta Muse." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <div id="root">${html}</div>
        <script type="module" src="/src/main.jsx"></script>
      </body>
    </html>
  `);
});

app.listen(3000, () => {
  console.log("SSR server running at http://localhost:3000");
});
