const swaggerJSDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0", // OpenAPI version
    info: {
      title: "Student API",
      version: "1.0.0",
      description: "API to fetch student details",
    },
    servers: [
      {
        url: "http://localhost:3000", // optional but recommended
        description: "Local server",
      },
    ],
  },
  apis: ["./app.js"], // tells swagger-jsdoc where to read annotations
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
