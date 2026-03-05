# Banking Password Reset System with Telegram Integration

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Create Your Telegram Bot

1. Open Telegram and search for [@BotFather](https://t.me/BotFather)
2. Send `/newbot` command
3. Follow the instructions to create your bot
4. Copy the **Bot Token** you receive

### 3. Get Your Chat ID

1. Search for [@userinfobot](https://t.me/userinfobot) on Telegram
2. Start a conversation
3. It will send you your **Chat ID**

### 4. Configure Environment Variables

Edit the `.env` file and add your credentials:

```
TELEGRAM_BOT_TOKEN=123456789:ABCdefGHIjklMNOpqrsTUVwxyz
TELEGRAM_CHAT_ID=123456789
BASE_URL=http://localhost:3000
```

### 5. Run the Application

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

### 6. Test the Integration

1. Open http://localhost:3000 in your browser
2. Fill in the form with a username and phone number
3. Click Submit
4. Check your Telegram - you should receive a notification with interactive buttons
5. Click any button to send the user to the respective page

## How It Works

1. **User submits form** on index.html
2. **Server receives data** and creates a session
3. **Telegram bot sends notification** to your specified chat ID
4. **Interactive buttons** allow you to choose where to redirect the user:
   - 🔢 Code Page (code.html)
   - 🔄 Reset Page (reset.html)
   - ✅ Verify Page (verify.html)
5. **Bot sends the link** with session information

## Files Structure

- `server.js` - Express server with Telegram bot integration
- `public/index.html` - Password reset form
- `public/index.js` - Form handling and API calls
- `public/index.css` - Styling
- `.env` - Environment variables (keep this secret!)
- `package.json` - Dependencies

## Security Notes

- Never commit `.env` file to version control
- Keep your bot token secret
- Only share your chat ID with trusted people
- Sessions expire after 1 hour for security
