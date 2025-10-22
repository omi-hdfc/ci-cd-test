// test/api.test.js
const http = require("http");
const app = require("../index");

const port = 0; // let OS pick free port

const server = app.listen(port, () => {
  const { port: p } = server.address();
  const options = {
    hostname: "127.0.0.1",
    port: p,
    path: "/health",
    method: "GET",
  };

  const req = http.request(options, (res) => {
    let data = "";
    res.on("data", (chunk) => (data += chunk));
    res.on("end", () => {
      try {
        const json = JSON.parse(data);
        if (json.status === "ok") {
          console.log("TEST-PASSED");
          process.exit(0);
        } else {
          console.error("TEST-FAILED: unexpected payload");
          process.exit(2);
        }
      } catch (e) {
        console.error("TEST-FAILED: invalid json", e);
        process.exit(2);
      }
    });
  });

  req.on("error", (err) => {
    console.error("TEST-FAILED: request error", err);
    process.exit(2);
  });

  req.end();
});
