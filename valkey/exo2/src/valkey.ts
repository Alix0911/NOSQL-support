import { GlideClient } from "@valkey/valkey-glide";

const valkey = await GlideClient.createClient({
  addresses: [{
    host: process.env.VALKEY_HOST!,
    port: 6379,
  }],
});

const subscriber = await GlideClient.createClient({
  addresses: [{ host: process.env.VALKEY_HOST!, port: 6379 }],
  pubsubSubscriptions: {
    channelsAndPatterns: {},
    callback: (message) => {
      console.log(message.channel);
      console.log(message.message);
    },
    context: null,
  },
});
await subscriber.subscribe(new Set(["notifications"]), 5000);

await valkey.publish("hello", "notifications");

// on laisse le temps au message d'arriver
await new Promise((resolve) => setTimeout(resolve, 1000));

valkey.close();
subscriber.close();
