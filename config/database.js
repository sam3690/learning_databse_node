import dotenv from "dotenv";
import { Sequelize } from "sequelize";


dotenv.config();

const DbConfig = new Sequelize(
  process.env.DB_NAME || "learning_database",
  process.env.DB_USER || "postgres",
  process.env.DB_PASSWORD || "yourpassword",
  {
    host: process.env.DB_HOST || "127.0.0.1",
    port: process.env.DB_PORT || 5432,
    dialect: "postgres",
    logging: false, 
  }
);

async function testConnection() {
  try {
    await DbConfig.authenticate();
    console.log("Database connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error.message);
  }
}

testConnection();

export { DbConfig, testConnection };


