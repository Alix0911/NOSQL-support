import { GlideClient, TimeUnit } from "@valkey/valkey-glide";

const valkey = await GlideClient.createClient({
  addresses: [{
    host: process.env.VALKEY_HOST!,
    port: 6379,
  }],
});

// 1. Nombre de vues : String
await valkey.set("counter:product:1:views", "0");
await valkey.incr("counter:product:1:views");
await valkey.incrBy("counter:product:1:views", 10);
console.log(await valkey.get("counter:product:1:views"));

// 2. Session utilisateur : Hash
await valkey.hset("session:abc", { userId: "user:1", name: "Alice" });
await valkey.expire("session:abc", 1800);
console.log(await valkey.hgetall("session:abc"));

// 3. 20 derniers produits consultés : List
for (let i = 1; i <= 25; i++) {
  await valkey.lpush("recent:products", [`product:${i}`]);
}
await valkey.ltrim("recent:products", 0, 19);
console.log(await valkey.lrange("recent:products", 0, -1));

// 4. Utilisateurs connectés : Set
await valkey.sadd("online:users", ["user:1", "user:2"]);
console.log(await valkey.sismember("online:users", "user:1"));

// 5. Produits les plus consultés : Sorted Set
await valkey.zadd("leaderboard:products", {
  "product:1": 120,
  "product:2": 42,
  "product:3": 980,
});
await valkey.zincrby("leaderboard:products", 1, "product:1");
console.log(
  await valkey.zrangeWithScores(
    "leaderboard:products",
    { start: 0, end: 9 },
    { reverse: true },
  ),
);

// 6. Cache d'une fiche produit : String en JSON
const product = { id: "product-1", name: "Laptop Pro 14", price: 1499 };
await valkey.set("cache:product:1", JSON.stringify(product), {
  expiry: { type: TimeUnit.Seconds, count: 60 },
});
console.log(await valkey.get("cache:product:1"));

valkey.close();
