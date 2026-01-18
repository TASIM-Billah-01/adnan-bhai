require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const port = process.env.PORT || 5000;
const app = express();

app.use(express.json())
app.use(cors())


const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.q8gha.mongodb.net/?appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    const visaPortal = client.db("visaCollection").collection("allVisa")
    const visas = client.db("visaCollection").collection("userPersonal")
    app.post('/visas', async(req,res) => {
        const data = req.body;
        // console.log(data);
        const result = await visaPortal.insertOne(data)
        res.send(result)        
    })
    app.post('/myVisa', async(req,res) => {
        const data = req.body;
        console.log(data);
        const result = await visas.insertOne(data)
        res.send(result)        
    })
    app.get('/visas', async(req,res) => {
        
        const result = await visaPortal.find().toArray()
        res.send(result)        
    })
    app.get('/myVisa', async(req,res) => {
        
        const result = await visas.find().toArray()
        res.send(result)        
    })
    app.get('/myVisa/:userId', async(req,res) => {
      const userId =  req.params.userId
        console.log(typeof userId);
        // const 
        const result = await visas.findOne({ _id: new ObjectId(userId) })
        res.send(result)        
    })
    app.get('/visas/:id', async(req,res) => {
        const id = req.params.id;
        const query = {_id : new ObjectId(id)}
        // console.log("find the matching id", query);
        
        const result = await visaPortal.findOne(query)
        res.send(result)        
    })
app.put('/visas/:id', async (req, res) => {
  const { id } = req.params; // get the id from URL
  const filter = { _id: new ObjectId(id) }; // find document by _id
  const data = req.body; // data sent from frontend

  // create update object in MongoDB style
  const updateDoc = {
    $set: {
      country: data.country,
      country_image: data.country_image || 'default_image_url',
      visa_type: data.visa_type || 'Default Type',
      processing_time: data.processing_time || '0',
      fee: data.fee || '0',
      validity: data.validity || 'N/A',
      application_method: data.application_method || 'N/A',
    }
  };

  
  try {
    const result = await visaPortal.updateOne(filter, updateDoc);
    res.send(result); // send update result to frontend
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: 'Failed to update visa' });
  }
});



app.delete('/myVisa/:deleteID', async (req, res) => {
  try {
    const { deleteID } = req.params;

    if (!ObjectId.isValid(deleteID)) {
      return res.status(400).json({ message: 'Invalid visa ID' });
    }
    const query = { _id: new ObjectId(deleteID) };
    const result = await visas.deleteOne(query);
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Visa not found' });
    }

    res.status(200).json({ message: 'Visa deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});



    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);


app.get('/', (req,res) => {
    res.send('server is ready')
})

app.listen(port, () => {
    console.log(`server is running on port ${port}`);
    
})