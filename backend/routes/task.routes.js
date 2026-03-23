const upload = require("../config/multer.config")
const { taskController } = require("../controllers")

const router = require("express").Router()

router.get("/", taskController.getTasks)
router.post("/", upload.single("pdf"), taskController.createTask)
router.patch("/:id", taskController.updateTask)
router.delete("/:id", taskController.deleteTask)

module.exports = router
