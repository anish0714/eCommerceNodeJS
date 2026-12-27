require("dotenv").config();

if (!process.env.JWT_SECRET) {
  throw new Error(
    "JWT_SECRET environment variable is not set. Add it to a local .env file (see .env.example)."
  );
}

const config = {
  MONGO_URI: process.env.MONGO_URI || "YOUR MONGODB URL",
  JWT_SECRET: process.env.JWT_SECRET,
};

module.exports = config;
