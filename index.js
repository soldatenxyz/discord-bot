require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");
const data = require("./data.json");
const personality = require("./personality.json");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  const content = message.content.toLowerCase();

  // Typing efekti
  await message.channel.sendTyping();

  // Keyword kontrolü
  for (let item of data) {
    if (item.keywords.some(word => content.includes(word))) {
      const reply =
        item.responses[Math.floor(Math.random() * item.responses.length)];
      return message.reply(reply);
    }
  }

  // Eğer hiçbir şey eşleşmezse
  const randomShort =
    personality.shortReplies[
      Math.floor(Math.random() * personality.shortReplies.length)
    ];

  message.reply(randomShort);
});

client.login("MTQ3NjM2MTU1ODkxMjEzOTM4NQ.G1XXUS.85UP9Ie5i-8YCWOVK6SaXJVNVXQ2oOv4cpxvJM");
