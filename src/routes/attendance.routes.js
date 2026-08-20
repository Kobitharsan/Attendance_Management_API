const express = require("express");

const {
  checkIn,
  checkOut,
  getAllAttendance,
} = require("../controllers/attendance.controller");

const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/checkin", authMiddleware, checkIn);

router.post("/checkout", authMiddleware, checkOut);

router.get("/", authMiddleware, getAllAttendance);

module.exports = router;