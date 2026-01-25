const router = require("express").Router();
const validate = require("../middleware/validate.middleware");
const controller = require("../controllers/appointment.controller");
const { z } = require("zod");

const bookSchema = z.object({
  doctorId: z.number().int().positive(),
  patientId: z.number().int().positive(),
  startTime: z.string().min(19), // "YYYY-MM-DD HH:MM:SS"
  endTime: z.string().min(19),
  reason: z.string().max(255).optional().nullable()
});

router.post("/appointments", validate(bookSchema), controller.book);
router.post("/appointments/:id/cancel", controller.cancel);
router.get("/appointments", controller.list);
router.get("/availability", controller.availability);

module.exports = router;
