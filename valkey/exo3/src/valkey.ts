import { GlideClient } from "@valkey/valkey-glide";

const valkey = await GlideClient.createClient({
  addresses: [{
    host: process.env.VALKEY_HOST!,
    port: 6379,
  }],
});

// on vide le stream pour ne pas garder les anciens événements
await valkey.del(["stream:events"]);

await valkey.xadd("stream:events", [
  ["type", "product.updated"],
  ["productId", "product:1"],
]);
await valkey.xadd("stream:events", [
  ["type", "product.updated"],
  ["productId", "product:2"],
]);

const result = await valkey.xread({ "stream:events": "0-0" });
console.dir(result, { depth: null });

valkey.close();
