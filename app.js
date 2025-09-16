const express = require("express");
const dotenv = require("dotenv");
const session = require("express-session");
const SequelizeStore = require("connect-session-sequelize")(session.Store);
const cors = require("cors");

dotenv.config();
const app = express();
const port = process.env.PORT || 8848;

// Middleware
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "*",
    credentials: true,
  })
);
app.use(express.json());

// Sequelize setup
const { sequelize } = require("./models");

// Session store
const sessionStore = new SequelizeStore({ db: sequelize });
sessionStore.sync(); // Ensure session table is created

// Session setup
app.use(
  session({
    secret: process.env.SESSION_SECRET || "supersecret",
    resave: false,
    saveUninitialized: false,
    store: sessionStore,
    cookie: {
      secure: false, // Set to true if using HTTPS
      maxAge: 1000 * 60 * 60 * 24, // 1 day
    },
  })
);

// Routes
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/cards", require("./routes/card.routes"));
app.use("/api/invitees", require("./routes/invitee.routes"));

// Health check
app.get("/", (req, res) => {
  res.send("🎉 Invitation Card API is running!");
});

// Error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ error: "Internal Server Error" });
});

// Sync DB and start server
sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("✅ Database Connected & Synced");
    app.listen(port, () => {
      console.log(`🚀 Server running at http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("❌ Unable to connect to the database:", err);
  });
