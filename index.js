 require('dotenv').config();
 const TelegramBot=require('node-telegram-bot-api');
const axios=require('axios')


const bot=new TelegramBot(process.env.TOKEN,{polling:true})

//bot.on('message',(option)=>{
   // console.log("message recived on the bot",option)

   // bot.sendMessage(option.chat.id, "hello, i am a bot . i am here to help you  with your queries . please type /help to know more about me");

//})

bot.onText(/\/joke/,async(option)=>{
    const response=await axios.get('https://official-joke-api.appspot.com/jokes/programming/random')

    const setup =response.data[0].setup
    const punchline=response.data[0].punchline

    bot.sendMessage(option.chat.id, setup +  "   , "  + punchline)
})

