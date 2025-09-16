const { Invitee } = require("../models");

exports.addInvitee = async (req, res) => {
  const { name, contact } = req.body;
  const invitee = await Invitee.create({ name, contact });
  res.json(invitee);
};

exports.getInvitees = async (req, res) => {
  const invitees = await Invitee.findAll();
  res.json(invitees);
};
