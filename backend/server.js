
import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";
console.log("JWT_SECRET exists:", Boolean(process.env.JWT_SECRET));
const PORT = process.env.PORT || 5000;

// Start the application
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();
