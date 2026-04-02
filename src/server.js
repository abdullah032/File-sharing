import server from "./app.js";

const port = 3000;
server.listen(port, "0.0.0.0", () =>
  console.log(`Server is listening on port: ${port}`),
);
