import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema({
  title: String,
  price: Number,
  quantity: { type: Number, default: 1 },
  image: String,
  gameId: String
});

const cartSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true  // один cart на одного пользователя
  },
  items: [cartItemSchema],
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Cart', cartSchema);