const { Telegraf } = require("telegraf");
const axios = require('axios')

const bot = new Telegraf("8321035937:AAHESbNvHyhfseK_qKZYRT8v0wTsFq3IW1Y");

bot.start((ctx) => {
  ctx.reply("Вечер в хату!");
});

bot.command("menu", (ctx) => {
  ctx.reply("Выберите дейстия:", {
    reply_markup: {
      keyboard: [[{ text: "Анекдот" }], [{ text: "Тост" }]],
    },
  });
});

// Функция для получения данных из API
async function getJokeOrToast(type) {
  const url = `https://geek-jokes.sameerkumar.website/api?format=json`;
  const response = await axios.get(url);
  return response.data.joke;
}

// Обработчик для анекдотов
bot.hears("Анекдот", async (ctx) => {
  try {
    const joke = await getJokeOrToast(1);
    ctx.reply(joke);
  } catch (error) {
    ctx.reply("Извините, не удалось получить анекдот. Попробуйте позже.");
    console.error("Ошибка при получении анекдота:", error);
  }
});

// Обработчик для тостов
bot.hears("Тост", async (ctx) => {
  try {
    const toast = await getJokeOrToast(6);
    ctx.reply(toast);
  } catch (error) {
    ctx.reply("Извините, не удалось получить тост. Попробуйте позже.");
    console.error("Ошибка при получении тоста:", error);
  }
});

bot.launch();

module.exports = bot;
