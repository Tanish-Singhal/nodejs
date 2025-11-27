const http = require("http");

const myServer = http.createServer((req, res) => {
  console.log(req.headers);

  res.end("Response from server");
});

myServer.listen(3000, () => {
  console.log("Server is listening on port 3000");
});
