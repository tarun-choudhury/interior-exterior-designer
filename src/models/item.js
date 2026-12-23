import mongoose from 'mongoose'

const imageSchema = new mongoose.Schema(
  {
    url: {
      type: String,
      required: true
    },
    public_id: {
      type: String,
      required: true
    }
  },
  { _id: false }
)

const itemSchema = new mongoose.Schema({
  // Always the first entry of images, the public pages read these two
  image_url: {
    type: String,
    required: true
  },
  public_id: {
    type: String,
    required: true
  },
  images: {
    type: [imageSchema],
    default: []
  },
  title: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  desc: {
    type: String
  },
  category: {
    type: String,
    required: true
  }
})

// The sitemap reads updatedAt
itemSchema.set('timestamps', true)

const Item = mongoose.models.items || mongoose.model('items', itemSchema)

export default Item
