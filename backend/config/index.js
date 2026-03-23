require("dotenv").config()

module.exports = {
  port: process.env.PORT || 8082,
  mongoURL: process.env.MONGODB_URL,
  env: process.env.NODE_ENV,
}
