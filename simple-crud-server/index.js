require ('dotenv').config();
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const uri = process.env.MONGODB_URI ;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run(){
    try{
        await client.connect();

        const userDB = client.db('userDB');
        const userCollection = userDB.collection('users');

        app.post('/users', async(req,res)=>{
            //console.log('hitten api',req.body);
            const newUser=req.body;
            const result = await userCollection.insertOne(newUser);
            res.send(result);

        })
        app.get('/users', async(req,res)=>{
            const cursor = userCollection.find();
            const result = await cursor.toArray();
            res.send(result);
        })
        app.get('/users/:id',async(req,res)=>{
            const id = req.params.id;
            const query ={ _id: new ObjectId(id)};
            const result = await userCollection.findOne(query);
            res.send(result);
        })

        app.delete('/users/:id', async(req,res)=>{
            const id = req.params.id;
            const query = {_id: new ObjectId(id)};
            const result = await userCollection.deleteOne(query);
            res.send(result);
        })
        app.patch('/users/:id',async(req,res)=>{
            const id =req.params.id;
            const updateUser = req.body;
            const query = {_id: new ObjectId(id)};
            const update = {$set:{
                name: updateUser.name,
                email: updateUser.email
            }}
            const options = {};
            const result = await userCollection.updateOne(query,update,options);
            res.send(result);
        })

        await client.db('admin').command({ping: 1});
        console.log("Pinged your deployment. You successfully connected to MongoDB!");

    }
    finally{
        //await client.close();
    }
}
run().catch(console.dir);


app.get('/', (req,res)=>{
    res.send('hello from crud server');
})

const port = process.env.PORT || 4000;
app.listen(port,()=>{
    console.log(`The server is running at ${port}`)
})