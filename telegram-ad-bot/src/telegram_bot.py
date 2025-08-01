import os
import logging
import asyncio
from telegram import Update, WebAppInfo, InlineKeyboardButton, InlineKeyboardMarkup
from telegram.ext import Application, CommandHandler, ContextTypes
import requests
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Enable logging
logging.basicConfig(
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    level=logging.INFO
)
logger = logging.getLogger(__name__)

# Bot configuration
BOT_TOKEN = os.getenv('TELEGRAM_BOT_TOKEN', 'YOUR_BOT_TOKEN_HERE')
WEBAPP_URL = os.getenv('WEBAPP_URL', 'https://your-domain.com')  # This will be your deployed app URL
API_BASE_URL = os.getenv('API_BASE_URL', 'http://localhost:5000/api')

async def start(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Send a message with a button that opens the Web App."""
    user = update.effective_user
    
    # Register user in backend
    try:
        user_data = {
            'telegram_id': user.id,
            'username': user.username,
            'first_name': user.first_name,
            'last_name': user.last_name
        }
        
        response = requests.post(f'{API_BASE_URL}/users/register', json=user_data)
        if response.status_code in [200, 201]:
            logger.info(f"User {user.id} registered successfully")
        else:
            logger.error(f"Failed to register user {user.id}: {response.text}")
    except Exception as e:
        logger.error(f"Error registering user {user.id}: {e}")
    
    # Create Web App button
    keyboard = [
        [InlineKeyboardButton(
            "🎯 বিজ্ঞাপন দেখে আয় করুন", 
            web_app=WebAppInfo(url=WEBAPP_URL)
        )]
    ]
    reply_markup = InlineKeyboardMarkup(keyboard)
    
    welcome_message = f"""
🎉 স্বাগতম {user.first_name}!

আমাদের টেলিগ্রাম মিনি অ্যাপে আপনি:
• বিজ্ঞাপন দেখে আয় করতে পারবেন
• প্রতি বিজ্ঞাপনের জন্য পুরস্কার পাবেন
• আপনার আয়ের হিসাব রাখতে পারবেন

নিচের বাটনে ক্লিক করে শুরু করুন! 👇
    """
    
    await update.message.reply_text(
        welcome_message,
        reply_markup=reply_markup
    )

async def help_command(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Send a message when the command /help is issued."""
    help_text = """
🤖 সাহায্য

এই বটের মাধ্যমে আপনি:
• /start - অ্যাপ শুরু করুন
• /help - এই সাহায্য বার্তা দেখুন
• /stats - আপনার পরিসংখ্যান দেখুন

বিজ্ঞাপন দেখে আয় করতে মিনি অ্যাপ ব্যবহার করুন।
    """
    await update.message.reply_text(help_text)

async def stats_command(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Show user statistics."""
    user = update.effective_user
    
    try:
        response = requests.get(f'{API_BASE_URL}/users/{user.id}/balance')
        if response.status_code == 200:
            data = response.json()
            stats_message = f"""
📊 আপনার পরিসংখ্যান

💰 বর্তমান ব্যালেন্স: ${data['balance']:.6f}
💎 মোট আয়: ${data['total_earned']:.6f}
👀 দেখা বিজ্ঞাপন: {data['ads_watched']}টি

{f"⏰ পরবর্তী বিজ্ঞাপন: {data['next_ad_available_in']} সেকেন্ড পর" if data['next_ad_available_in'] > 0 else "✅ এখনই বিজ্ঞাপন দেখতে পারেন!"}
            """
        else:
            stats_message = "❌ পরিসংখ্যান লোড করতে সমস্যা হয়েছে। পরে আবার চেষ্টা করুন।"
    except Exception as e:
        logger.error(f"Error fetching stats for user {user.id}: {e}")
        stats_message = "❌ পরিসংখ্যান লোড করতে সমস্যা হয়েছে। পরে আবার চেষ্টা করুন।"
    
    await update.message.reply_text(stats_message)

def main() -> None:
    """Start the bot."""
    if BOT_TOKEN == 'YOUR_BOT_TOKEN_HERE':
        print("❌ Error: Please set your TELEGRAM_BOT_TOKEN environment variable")
        print("Get your bot token from @BotFather on Telegram")
        return
    
    # Create the Application
    application = Application.builder().token(BOT_TOKEN).build()

    # Add handlers
    application.add_handler(CommandHandler("start", start))
    application.add_handler(CommandHandler("help", help_command))
    application.add_handler(CommandHandler("stats", stats_command))

    # Run the bot until the user presses Ctrl-C
    print("🤖 Bot is starting...")
    print(f"📱 Web App URL: {WEBAPP_URL}")
    print(f"🔗 API Base URL: {API_BASE_URL}")
    application.run_polling(allowed_updates=Update.ALL_TYPES)

if __name__ == '__main__':
    main()

