const express = require("express");

const {
  createStudent,
  getStudents,
  updateStudent,
  deleteStudent
} = require("../controllers/student.controller");

const authenticate = require("../middleware/auth.middleware");
const authorizeRoles = require("../middleware/role.middleware");

const router = express.Router();

router.get(
  "/",
  authenticate,
  authorizeRoles("Admin", "Trainer", "Student"),
  getStudents
);

router.post(
  "/",
  authenticate,
  authorizeRoles("Admin", "Trainer"),
  createStudent
);

router.put(
  "/:id",
  authenticate,
  authorizeRoles("Admin", "Trainer"),
  updateStudent
);

router.delete(
  "/:id",
  authenticate,
  authorizeRoles("Admin"),
  deleteStudent
);

module.exports = router;