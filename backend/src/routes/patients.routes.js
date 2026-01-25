const router = require("express").Router();
const validate = require("../middleware/validate.middleware");
const controller = require("../controllers/patient.controller");
const { z } = require("zod");

const createPatientSchema = z.object({
  name: z.string().min(1),
  phone: z.string().optional().nullable(),
  email: z.string().email().optional().nullable()
});

router.post("/", validate(createPatientSchema), controller.create);
router.get("/", controller.list);

module.exports = router;
