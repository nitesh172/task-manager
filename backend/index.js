const express = require("express")
const cors = require("cors")
const config = require("./config")
const mongoose = require("mongoose")
const routes = require("./routes")
const { errorHandler } = require("./middleware/error")
const ApiError = require("./utils/ApiError")
const { default: httpStatus } = require("http-status")

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use("/", routes)

app.use((req, res, next) => {
  next(new ApiError(httpStatus.NOT_FOUND, "Not found"))
})

app.use(errorHandler)

mongoose
  .connect(config.mongoURL)
  .then(() => console.log("DB connected"))
  .catch((error) => console.log("Error in connecting DB: " + error))

app.listen(config.port, (err) => {
  if (err) console.log(err)
  console.log(`Server running on http://localhost:${config.port}`)
})
