const router = require("express").Router();
const {
  addInvitee,
  getInvitees,
} = require("../controllers/invitee.controller");
const auth = require("../middleware/authMiddleware");

router.post("/", auth, addInvitee);
router.get("/", auth, getInvitees);

module.exports = router;
