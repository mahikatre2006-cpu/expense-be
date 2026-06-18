const { MongoClient, ObjectId } = require("mongodb");
url = process.env.MONGO_URL;
let addExpense = (obj,res)=>
{
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("expenseTracker");
    let collec = db.collection("expenses");
    collec.insertOne(obj)
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close());
}
let getExpense = (res)=>
{
    let client = new MongoClient(url);
   client.connect();
let db = client.db("expenseTracker");
let collec = db.collection("expenses");
 collec.find().toArray()
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close());
}

let updateExpense = (id,obj,res)=>
{
    let client = new MongoClient(url);

    client.connect();

    let db = client.db("expenseTracker");

    let collec = db.collection("expenses");

    collec.updateOne(
        {_id:new ObjectId(id)},
        {$set:obj}
    )
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close());
}

let deleteExpense = (id,res)=>
{
    let client = new MongoClient(url);

    client.connect();

    let db = client.db("expenseTracker");

    let collec = db.collection("expenses");

    collec.deleteOne(
        {_id:new ObjectId(id)}
    )
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close());
}

module.exports = {
    addExpense,
    getExpense,
    updateExpense,
    deleteExpense
}
