const mongoose = require('mongoose')

function validateObjectId(req, res, next) {
  const id = req.params.userId || req.params.cardId || req.params.prizeId || req.params.id

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ message: "No record matching id provided" });
  }
  next()
}

module.exports = validateObjectId