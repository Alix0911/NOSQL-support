import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const products = client.db("marketplace").collection("products")

const name = "Laptop Pro 14";
const initialStock = { quantity: 12, reserved: 3, warehouse: "PAR" };

await products.updateOne({ name }, { $set: { stock: { quantity: 8 } } });
console.log(await products.findOne({ name }));

await products.updateOne({ name }, { $set: { stock: initialStock } });

await products.updateOne({ name }, { $set: { "stock.quantity": 8 } });
console.log(await products.findOne({ name }));

await products.updateOne({ name }, { $set: { stock: initialStock } });

await client.close()
