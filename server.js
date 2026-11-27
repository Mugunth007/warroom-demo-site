const http = require("http");
const fs = require("fs");
const path = require("path");
const healthHandler = require("./api/health");

const PORT = process.env.PORT || 3050;

const server = http.createServer((req, res) => {
  if (req.url.startsWith("/api/health")) {
    const wrappedRes = {
      status(code) {
        res.statusCode = code;
        return this;
      },
      json(obj) {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(obj, null, 2));
      },
    };
    return healthHandler(req, wrappedRes);
  }
  const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
  res.setHeader("Content-Type", "text/html");
  res.end(html);
});

server.listen(PORT, () => console.log(`warroom-demo-site running on http://127.0.0.1:${PORT}`));
