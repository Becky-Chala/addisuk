import os
import re
import time
import sqlite3
from telegram import Update, ReplyKeyboardMarkup, InlineKeyboardMarkup, InlineKeyboardButton, WebAppInfo
from telegram.ext import ApplicationBuilder, CommandHandler, MessageHandler, filters, ContextTypes
from telegram.helpers import escape_markdown

# ================== CONFIG ==================
# It's better to set BOT_TOKEN in your environment, but we keep a fallback
# for local development so existing deployments don't break.
TOKEN = os.getenv("BOT_TOKEN") or "8596197386:AAE8d628F928aUzFztyD11VrSCew7aXVy70"

# Base URL where the Mini App pages are hosted (must be HTTPS).
# The bot opens `/webapp` (and the app links to `/webapp/add_item`).
# Example: https://your-domain.com
WEB_APP_BASE_URL = (os.getenv("WEB_APP_BASE_URL") or "").rstrip("/")

if not TOKEN:
    raise ValueError("BOT_TOKEN not set in environment variables")

RATE_LIMIT_SECONDS = 3
MAX_TEXT_LENGTH = 200

user_last_action = {}

# ================== DATABASE ==================
conn = sqlite3.connect("marketplace.db", check_same_thread=False)
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    title TEXT,
    price TEXT,
    description TEXT,
    contact TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
""")
conn.commit()

# ================== SECURITY ==================
def clean_text(text):
    if not text:
        return None
    
    text = re.sub(r"[<>]", "", text)
    text = text.strip()
    
    if len(text) == 0 or len(text) > MAX_TEXT_LENGTH:
        return None
    
    return text

def check_rate_limit(user_id):
    current_time = time.time()
    
    if user_id in user_last_action:
        if current_time - user_last_action[user_id] < RATE_LIMIT_SECONDS:
            return False
    
    user_last_action[user_id] = current_time
    return True

# ================== HANDLERS ==================
async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    keyboard = [["Sell Item", "Browse Items"]]
    reply_markup = ReplyKeyboardMarkup(keyboard, resize_keyboard=True)

    await update.message.reply_text("🛒 Welcome to Marketplace Bot!")

    # If the Mini App is hosted, show a Web App button so users can open the feed inside Telegram.
    # This is required for a proper Telegram Mini App flow.
    if WEB_APP_BASE_URL:
        web_app_url = f"{WEB_APP_BASE_URL}/webapp"
        inline_markup = InlineKeyboardMarkup(
            [[InlineKeyboardButton("Open Marketplace", web_app=WebAppInfo(url=web_app_url))]]
        )
        await update.message.reply_text("Open the marketplace inside Telegram:", reply_markup=inline_markup)
    else:
        await update.message.reply_text(
            "Mini App URL not configured yet. Use the menu buttons below:",
            reply_markup=reply_markup
        )
        return

    # Keep your existing menu for now.
    await update.message.reply_text(
        "Choose an option:",
        reply_markup=reply_markup
    )

async def handle_message(update: Update, context: ContextTypes.DEFAULT_TYPE):
    user = update.message.from_user
    text = update.message.text

    # Rate limiting
    if not check_rate_limit(user.id):
        await update.message.reply_text("⏳ Slow down a bit.")
        return

    state = context.user_data.get("state")

    # ================= SELL FLOW =================
    if text == "Sell Item":
        context.user_data["state"] = "title"
        await update.message.reply_text("Enter item title:")
        return

    if state == "title":
        title = clean_text(text)
        if not title:
            await update.message.reply_text("❌ Invalid title. Try again.")
            return
        
        context.user_data["title"] = title
        context.user_data["state"] = "price"
        await update.message.reply_text("Enter price:")
        return

    if state == "price":
        price = clean_text(text)
        if not price:
            await update.message.reply_text("❌ Invalid price.")
            return
        
        context.user_data["price"] = price
        context.user_data["state"] = "description"
        await update.message.reply_text("Enter description:")
        return

    if state == "description":
        description = clean_text(text)
        if not description:
            await update.message.reply_text("❌ Invalid description.")
            return
        
        contact = f"@{user.username}" if user.username else "No username"

        # Save to DB
        cursor.execute("""
        INSERT INTO items (user_id, title, price, description, contact)
        VALUES (?, ?, ?, ?, ?)
        """, (user.id, context.user_data["title"], context.user_data["price"], description, contact))
        conn.commit()

        # Escape Markdown
        title = escape_markdown(context.user_data["title"])
        price = escape_markdown(context.user_data["price"])
        description = escape_markdown(description)
        contact = escape_markdown(contact)

        await update.message.reply_text(
            f"✅ Item listed!\n\n"
            f"📦 *{title}*\n"
            f"💰 {price}\n"
            f"📝 {description}\n"
            f"📞 {contact}",
            parse_mode="MarkdownV2"
        )

        context.user_data.clear()
        return

    # ================= BROWSE =================
    if text == "Browse Items":
        cursor.execute("SELECT title, price, description, contact FROM items ORDER BY id DESC LIMIT 5")
        items = cursor.fetchall()

        if not items:
            await update.message.reply_text("No items yet.")
            return

        for item in items:
            title, price, description, contact = item

            title = escape_markdown(title)
            price = escape_markdown(price)
            description = escape_markdown(description)
            contact = escape_markdown(contact)

            await update.message.reply_text(
                f"📦 *{title}*\n"
                f"💰 {price}\n"
                f"📝 {description}\n"
                f"📞 {contact}",
                parse_mode="MarkdownV2"
            )
        return

    await update.message.reply_text("Use the menu buttons.")

# ================== RUN ==================
app = ApplicationBuilder().token(TOKEN).build()

app.add_handler(CommandHandler("start", start))
app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, handle_message))

print("Bot is running...")
app.run_polling()