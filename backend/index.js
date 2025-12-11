require('dotenv').config()
const express = require('express')
const cors = require('cors')
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb')
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const admin = require('firebase-admin')
const port = process.env.PORT || 3000
// const decoded = Buffer.from(process.env.FB_SERVICE_KEY, 'base64').toString(
//   'utf-8'
// )
// const serviceAccount = JSON.parse(decoded)
// admin.initializeApp({
//   credential: admin.credential.cert(serviceAccount),
// })

const app = express()
// middleware
app.use(
  cors({
    origin: [process.env.PARENT_URL],
    credentials: true,
    optionSuccessStatus: 200,
  })
)
app.use(express.json())

// jwt middlewares
const verifyJWT = async (req, res, next) => {
  const token = req?.headers?.authorization?.split(' ')[1]
  console.log(token)
  if (!token) return res.status(401).send({ message: 'Unauthorized Access!' })
  try {
    const decoded = await admin.auth().verifyIdToken(token)
    req.tokenEmail = decoded.email
    console.log(decoded)
    next()
  } catch (err) {
    console.log(err)
    return res.status(401).send({ message: 'Unauthorized Access!', err })
  }
}

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(process.env.MONGODB_URI, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
})
async function run() {
  try {

    // Create Database and Collection
    const db = client.db("plantDB");
    const plantsCollection = db.collection("plants");

    // Get all plants by fetching this API
    app.get('/plants', async (req, res) => {
      const cursor = plantsCollection.find();
      const result = await cursor.toArray();
      res.send({ success: true, result })
    })

    // Get single plant to fatche this API
    app.get('/plant/:id', async (req, res) => {
      const id = req.params.id;
      const result = await plantsCollection.findOne({ _id: new ObjectId(id) })
      res.send(result)
    })

    app.post('/plants', async (req, res) => {
      const plantsData = req.body;
      const result = await plantsCollection.insertOne(plantsData);
      res.send({ success: true })
    })

    // Setup payment getway system using stripe
    app.post('/create-checkout-session', async (req, res) => {
      const paymentInfo = req.body;
      const amount = Number(paymentInfo?.plant_price) * 100;

      const session = await stripe.checkout.sessions.create({
         line_items: [
          {
            price_data: {
            currency: "USD",
            product_data: {
              name: paymentInfo?.plant_name,
              images: [paymentInfo?.plant_image]
            },
            unit_amount: amount
          },
          quantity: 1
          }
         ],
         customer_email: paymentInfo?.customer?.email,
         mode: "payment",
         metadata: {
          plantId: paymentInfo?._id,
          customer: paymentInfo?.customer?.name,
          customer: paymentInfo?.customer?.email,
        },
        success_url: `${process.env.PARENT_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${process.env.PARENT_URL}/plant/${paymentInfo?._id}`
      })
      res.send({ url: session.url })
    })

    app.delete('/plants/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) }
      const result = await plantsCollection.deleteOne(query)
      res.send({ delete: true, result })
    })


    // Send a ping to confirm a successful connection
    await client.db('admin').command({ ping: 1 })
    console.log(
      'Pinged your deployment. You successfully connected to MongoDB!'
    )
  } finally {
    // Ensures that the client will close when you finish/error
  }
}
run().catch(console.dir)

app.get('/', (req, res) => {
  res.send('Hello from Server..')
})

app.listen(port, () => {
  console.log(`Server is running on port ${port}`)
})
