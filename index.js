// Importing json-server package
const jsonServer = require('json-server');

// Create server instance
const serverApp = jsonServer.create();

// Create router (pointing to db.json file)
const router = jsonServer.router('db.json');

// Create default middleware (logger, static, cors, etc.)
const middleware = jsonServer.defaults();

// Define PORT (use env variable if available, else 3000)
const PORT = process.env.PORT || 3000;

// Configure middleware and routes
serverApp.use(middleware);
serverApp.use(router);

// Start server
serverApp.listen(PORT, (err) => {
  if (err) {
    console.error("Error starting server:", err);
  } else {
    console.log("Server running at:", PORT);
  }
});
