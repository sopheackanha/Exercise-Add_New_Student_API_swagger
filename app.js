const express = require("express");
const swaggerUi = require("swagger-ui-express");
const fs = require("fs");
const YAML = require("yaml");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

// middleware
app.use(express.json());

// load swagger yaml
const swaggerFile = fs.readFileSync("./swagger.yaml", "utf8");
const swaggerDocument = YAML.parse(swaggerFile);

// swagger ui setup
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// routes
app.use("/students", studentRoutes);

// root route
app.get("/", (req, res) => {
  res.send(`
    <h2>Student API is running!</h2>
    <p>Visit <a href="/api-docs">api-dcos</a> for Swagger documentation :)</p>
    `);
});

// start server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
  console.log("Swagger docs: http://localhost:3000/api-docs");
});