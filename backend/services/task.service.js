const Task = require("../models")
const ApiError = require("../utils/ApiError")

class TaskServices {
  createTask = async (body) => {
    const task = await Task.create(body)

    if (!task) {
      throw new ApiError(httpStatus.NOT_FOUND, "Not found")
    }
  }

  findTasks = async () => {
    return await Task.find({})
  }

  updateTask = async (id, body) => {
    return await Task.findByIdAndUpdate(id, body, { new: true })
  }

  deleteTask = async (id) => {
    return await Task.findByIdAndDelete(id)
  }
}

module.exports = TaskServices
