const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Card = sequelize.define("Card", {
  title: DataTypes.STRING,
  theme: DataTypes.STRING,
  font: DataTypes.STRING,
  color: DataTypes.STRING,
  sharedVia: DataTypes.STRING, // e.g., WhatsApp, Messenger
});

module.exports = Card;
