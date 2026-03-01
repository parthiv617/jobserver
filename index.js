// Importing packages
const jsonServer = require('json-server');
const cors = require('cors');

// Create server instance
const serverApp = jsonServer.create();

// Create router (pointing to db.json file)
const router = jsonServer.router('db.json');

// Create default middleware (logger, static, etc.)
const middleware = jsonServer.defaults();

// Configure CORS for production
const corsOptions = {
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://your-vercel-domain.vercel.app'] // Replace with your actual Vercel domain
    : true, // Allow all origins in development
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
};

// Define PORT (use env variable if available, else 3000)
const PORT = process.env.PORT || 3001;

// Apply CORS middleware before other middleware
serverApp.use(cors(corsOptions));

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
