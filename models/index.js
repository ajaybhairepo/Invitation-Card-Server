const sequelize = require("../config/db");
const User = require("./user.model");
const Card = require("./card.model");
const Invitee = require("./invitee.model");
const Template = require("./template.model");

// Associations
User.hasMany(Card);
Card.belongsTo(User);

Card.belongsTo(Template);
Template.hasMany(Card);

Card.belongsToMany(Invitee, { through: "CardInvitees" });
Invitee.belongsToMany(Card, { through: "CardInvitees" });

module.exports = { sequelize, User, Card, Invitee, Template };
