const fs = require("fs");
const { error } = require("node:console");
const { createServer } = require("node:http");

const hostname = "127.0.0.1";
const port = 3000;
const server = createServer((req, res) => {
  console.log(req.url);
  if (req.url == "/favicon.ico") {
    fs.readFile("favicon.png", (err, data) => {
      if (err) {
        console.error(err);
        res.statusCode = 404;
        return;
      }
      res.setHeader("Content-Type", "image/png");
      res.end(data);
    });
  }
  if (req.url == "/") {
    fs.readFile("index.html", (err, data) => {
      if (err) {
        res.statusCode = 404;
        console.log(err);
      } else {
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/html");
        res.end(data);
      }
    });
    console.log(req.url);
  }
  if (req.url == "/page2.html") {
    fs.readFile("page2.html", (err, data) => {
      if (err) {
        res.statusCode = 404;
        console.log(err);
      } else {
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/html");
        res.end(data);
      }
    });
  }
  if (req.url == "/styles.css") {
    fs.readFile("styles.css", (err, data) => {
      if (err) {
        res.statusCode = 404;
        console.log(err);
      } else {
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/css");
        res.end(data);
      }
    });
  }
});
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
