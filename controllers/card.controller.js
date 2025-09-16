const { Card, Invitee, Template } = require("../models");

exports.createCard = async (req, res) => {
  const { title, theme, font, color, templateId, inviteeIds, sharedVia } =
    req.body;
  const card = await Card.create({
    title,
    theme,
    font,
    color,
    TemplateId: templateId,
    UserId: req.session.userId,
    sharedVia,
  });
  await card.setInvitees(inviteeIds);
  res.json(card);
};

exports.getUserCards = async (req, res) => {
  const cards = await Card.findAll({
    where: { UserId: req.session.userId },
    include: [Invitee, Template],
  });
  res.json(cards);
};
