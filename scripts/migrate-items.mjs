// one-off item migration, safe to run more than once
// node --env-file=.env.local scripts/migrate-items.mjs [--dry-run]
import mongoose from 'mongoose'

const dryRun = process.argv.includes('--dry-run')

// Reads '899', '₹ 12,500', 'Rs. 899' or '500/-', anything else returns null
const parsePrice = (value) => {
  const cleaned = String(value).replace(/rs\.?|inr|₹|,|\/-|\s/gi, '')
  if (!/^\d+(\.\d+)?$/.test(cleaned)) return null
  const price = Number(cleaned)
  return price > 0 ? price : null
}

const migrate = async () => {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is not set')

  await mongoose.connect(process.env.MONGO_URI)
  const items = mongoose.connection.db.collection('items')

  const operations = []
  const skipped = []
  let prices = 0
  let images = 0

  // Only items that still need a change, so a second run finds nothing
  const cursor = items.find({
    $or: [
      { price: { $type: 'string' } },
      { images: { $exists: false } },
      { images: { $size: 0 } }
    ]
  })

  for await (const item of cursor) {
    const set = {}

    if (typeof item.price === 'string') {
      const price = parsePrice(item.price)
      if (price === null) skipped.push({ _id: item._id, price: item.price })
      else {
        set.price = price
        prices++
      }
    }

    if (
      (!Array.isArray(item.images) || item.images.length === 0) &&
      item.image_url &&
      item.public_id
    ) {
      set.images = [{ url: item.image_url, public_id: item.public_id }]
      images++
    }

    if (Object.keys(set).length !== 0)
      operations.push({
        updateOne: { filter: { _id: item._id }, update: { $set: set } }
      })
  }

  if (!dryRun && operations.length !== 0) await items.bulkWrite(operations)

  console.log(
    `${dryRun ? 'Dry run, would update' : 'Updated'} ${operations.length} items: ${prices} prices converted, ${images} images back-filled`
  )
  if (skipped.length !== 0) {
    console.log(`Couldn't read ${skipped.length} prices, fix them by hand:`)
    skipped.forEach((item) =>
      console.log(`  ${item._id}: ${JSON.stringify(item.price)}`)
    )
  }
}

try {
  await migrate()
} catch (error) {
  console.error('Migration failed: ' + error.message)
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}
