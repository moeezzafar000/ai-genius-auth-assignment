function freeModel(req, res) {
  res.status(200).json({
    success: true,
    model: 'Free Text Generator',
    message: `Hello ${req.user.email}, you accessed the free AI model.`,
    role: req.user.role
  });
}

function premiumModel(req, res) {
  res.status(200).json({
    success: true,
    model: 'Premium GPT Image/Text Generator',
    message: `Premium generation started for ${req.user.email}.`,
    role: req.user.role
  });
}

function purgeCache(req, res) {
  res.status(200).json({
    success: true,
    action: 'AI cache purged successfully',
    performedBy: req.user.email,
    role: req.user.role
  });
}

module.exports = { freeModel, premiumModel, purgeCache };
