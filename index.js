const express = require('express')
const cors = require("cors")
const { MongoClient, ServerApiVersion } = require('mongodb');
const app = express()
const port =process.env.PORT || 3000;

// middleware 
app.use(cors());
app.use(express.json())


const uri = "mongodb+srv://SimpleDBUser:wVXh2sxlPcyeQh6N@cluster0.qr2egdp.mongodb.net/?appName=Cluster0";


const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

app.get("/",(req,res)=>{
    res.send("simple crud server is running..");
});

async function run() {
  try {
    await client.connect();

    const userDB = client.db("usersDB");
    const usersCollection = userDB.collection("users");


    app.get("/users", async(req,res)=>{
      const cursor = usersCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    })

    // add data base related apis 
    app.post("/users",async(req,res)=>{
      const newUser = req.body;
      console.log("user info",newUser);
      const result = await usersCollection.insertOne(newUser)
      res.send(result)
    })

    app.delete("/users/:id", (req,res)=>{
      console.log(req.params.id);
      console.log("delete a user from database");
    })
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
   
  }
}
run().catch(console.dir);

app.listen(port,()=>{
    console.log(`simple crud server is running on port ${port}`);
})

// user SimpleDBUser
// password 
// wVXh2sxlPcyeQh6N