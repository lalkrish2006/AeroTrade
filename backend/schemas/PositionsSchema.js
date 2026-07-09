const {Schema} = require("mongoose");

const PositionsSchema = new Schema({
  product: String,
  name: String,
  qty: { type: Number, default: 0 },
  avg: { type: Number, default: 0 },
  price: { type: Number, default: 0 },
  net: String,
  day: String,
  isLoss: Boolean,
  user: { type: Schema.Types.ObjectId, ref: "user" },
});

module.exports = {PositionsSchema};