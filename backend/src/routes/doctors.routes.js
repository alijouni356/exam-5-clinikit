const router = require("express").Router();
const validate = require("../middleware/validate.middleware");
const controller = require("../controllers/doctor.controller");
const { z } = require("zod");

const createDoctorSchema = z.object({
  name: z.string().min(1),
  specialty: z.string().optional().nullable()
});

router.post("/", validate(createDoctorSchema), controller.create);
router.get("/", controller.list);

module.exports = router;
