const TelegramBot = require('node-telegram-bot-api');

// এখানে তোমার BotFather থেকে পাওয়া টোকেন বসাও
const token = 'YOUR_BOT_TOKEN_HERE';

// বট তৈরি করো
const bot = new TelegramBot(token, {polling: true});

// /start কমান্ড
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, 'হ্যালো! আমি তোমার Income Bot 🤖');
});

// যেকোনো মেসেজ রিপ্লাই
bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  if (msg.text && msg.text !== '/start') {
    bot.sendMessage(chatId, `তুমি লিখেছো: ${msg.text}`);
  }
});
