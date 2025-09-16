const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Template = sequelize.define("Template", {
  name: DataTypes.STRING,
  previewUrl: DataTypes.STRING,
});

module.exports = Template;
