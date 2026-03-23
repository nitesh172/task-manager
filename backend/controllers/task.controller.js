const { TaskServices } = require("../services")
const { default: httpStatus } = require("http-status")
const catchAsync = require("../utils/catchAsync")

const TaskServiceInstance = new TaskServices()

const getTasks = catchAsync(async (_, res) => {
  const tasks = await TaskServiceInstance.findTasks()

  res.status(httpStatus.OK).json(tasks)
})

const createTask = catchAsync(async (req, res) => {
  const { title, description, deadline } = req.body

  const linkedFile = req.file
    ? { data: req.file.buffer, contentType: req.file.mimetype }
    : null

  const task = await TaskServiceInstance.createTask({
    title,
    description,
    deadline,
    linkedFile,
  })

  res.status(httpStatus.CREATED).json(task)
})

const updateTask = catchAsync(async (req, res) => {
  const { id } = req.params
  const task = await TaskServiceInstance.updateTask(id, req.body)

  res.status(httpStatus.OK).json(task)
})

const deleteTask = catchAsync(async (req, res) => {
  const { id } = req.params
  const task = await TaskServiceInstance.deleteTask(id)

  res.status(httpStatus.OK).json(task)
})

module.exports = { getTasks, createTask, updateTask, deleteTask }
