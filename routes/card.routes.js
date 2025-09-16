const router = require("express").Router();
const { createCard, getUserCards } = require("../controllers/card.controller");
const auth = require("../middleware/authMiddleware");

router.post("/", auth, createCard);
router.get("/", auth, getUserCards);

module.exports = router;
