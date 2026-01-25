const router = require("express").Router();
const { ping } = require("../config/db");

router.get("/", async (req, res, next) => {
  try {
    const ok = await ping();
    if (!ok) return res.status(503).json({ ok: false, requestId: req.requestId });
    res.json({ ok: true, requestId: req.requestId });
  } catch (e) {
    e.status = 503;
    e.code = "DB_UNHEALTHY";
    next(e);
  }
});

module.exports = router;
