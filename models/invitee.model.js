const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Invitee = sequelize.define("Invitee", {
  name: DataTypes.STRING,
  contact: DataTypes.STRING,
});

module.exports = Invitee;
