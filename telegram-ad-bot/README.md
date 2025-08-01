# AdEarn - টেলিগ্রাম মিনি অ্যাপ

একটি সম্পূর্ণ টেলিগ্রাম মিনি অ্যাপ যেখানে ব্যবহারকারীরা বিজ্ঞাপন দেখে আয় করতে পারে। এই প্রজেক্টে Monetag বিজ্ঞাপন নেটওয়ার্ক ইন্টিগ্রেশন, Flask ব্যাকএন্ড, এবং একটি সুন্দর ফ্রন্টএন্ড ইন্টারফেস রয়েছে।

## 🚀 বৈশিষ্ট্যসমূহ

- **টেলিগ্রাম মিনি অ্যাপ ইন্টিগ্রেশন**: সম্পূর্ণ টেলিগ্রাম ওয়েব অ্যাপ API সাপোর্ট
- **Monetag বিজ্ঞাপন**: রিওয়ার্ডেড ইন্টারস্টিশিয়াল এবং পপআপ বিজ্ঞাপন
- **ব্যবহারকারী ব্যবস্থাপনা**: স্বয়ংক্রিয় রেজিস্ট্রেশন এবং ব্যালেন্স ট্র্যাকিং
- **রিয়েল-টাইম আপডেট**: লাইভ ব্যালেন্স এবং পরিসংখ্যান
- **মোবাইল-বান্ধব ডিজাইন**: রেসপন্সিভ এবং টাচ-অপ্টিমাইজড UI
- **বাংলা ভাষা সাপোর্ট**: সম্পূর্ণ বাংলা ইন্টারফেস

## 📋 প্রয়োজনীয়তা

### সিস্টেম প্রয়োজনীয়তা
- Python 3.8+
- Node.js 16+ (ঐচ্ছিক, ফ্রন্টএন্ড ডেভেলপমেন্টের জন্য)
- SQLite3
- Git

### টেলিগ্রাম প্রয়োজনীয়তা
- টেলিগ্রাম বট টোকেন (BotFather থেকে)
- টেলিগ্রাম মিনি অ্যাপ সেটআপ

### Monetag প্রয়োজনীয়তা
- Monetag অ্যাকাউন্ট
- Zone IDs (Rewarded Interstitial এবং Popup এর জন্য)

## 🛠️ ইনস্টলেশন

### 1. প্রজেক্ট ক্লোন করুন

```bash
git clone <repository-url>
cd telegram-ad-bot
```

### 2. ভার্চুয়াল এনভায়রনমেন্ট তৈরি করুন

```bash
python3 -m venv venv
source venv/bin/activate  # Linux/Mac
# অথবা
venv\Scripts\activate  # Windows
```

### 3. ডিপেন্ডেন্সি ইনস্টল করুন

```bash
pip install -r requirements.txt
```

### 4. এনভায়রনমেন্ট ভেরিয়েবল সেটআপ করুন

`.env` ফাইল তৈরি করুন:

```bash
cp .env.example .env
```

`.env` ফাইলে আপনার তথ্য যোগ করুন:

```env
# টেলিগ্রাম বট কনফিগারেশন
TELEGRAM_BOT_TOKEN=your_bot_token_here
TELEGRAM_WEBHOOK_URL=https://your-domain.com/webhook

# ডাটাবেস কনফিগারেশন
DATABASE_URL=sqlite:///database/app.db

# Monetag কনফিগারেশন
MONETAG_REWARDED_INTERSTITIAL_ZONE_ID=your_zone_id_here
MONETAG_REWARDED_POPUP_ZONE_ID=your_popup_zone_id_here

# অ্যাপ কনফিগারেশন
SECRET_KEY=your_secret_key_here
DEBUG=True
REWARD_PER_AD=0.001
AD_COOLDOWN_SECONDS=30
```

### 5. ডাটাবেস ইনিশিয়ালাইজ করুন

```bash
python -c "from src.main import app, db; app.app_context().push(); db.create_all()"
```

## 🚀 ব্যবহার

### ডেভেলপমেন্ট সার্ভার চালু করুন

```bash
python src/main.py
```

অ্যাপটি `http://localhost:5000` এ চলবে।

### টেলিগ্রাম বট চালু করুন

```bash
python src/telegram_bot.py
```

## 📁 প্রজেক্ট স্ট্রাকচার

```
telegram-ad-bot/
├── src/
│   ├── main.py                 # Flask অ্যাপ এন্ট্রি পয়েন্ট
│   ├── telegram_bot.py         # টেলিগ্রাম বট
│   ├── models/
│   │   ├── __init__.py
│   │   ├── user.py            # ব্যবহারকারী মডেল
│   │   └── ad_view.py         # বিজ্ঞাপন ভিউ মডেল
│   ├── routes/
│   │   ├── __init__.py
│   │   └── user.py            # ব্যবহারকারী API রুট
│   ├── static/
│   │   ├── index.html         # মূল HTML ফাইল
│   │   ├── style.css          # CSS স্টাইল
│   │   ├── app.js             # মূল JavaScript
│   │   └── monetag-integration.js  # Monetag ইন্টিগ্রেশন
│   └── database/
│       └── app.db             # SQLite ডাটাবেস
├── requirements.txt           # Python ডিপেন্ডেন্সি
├── .env.example              # এনভায়রনমেন্ট ভেরিয়েবল উদাহরণ
└── README.md                 # এই ফাইল
```




## 📡 API ডকুমেন্টেশন

### ব্যবহারকারী API

#### ব্যবহারকারী রেজিস্ট্রেশন
```http
POST /api/users/register
Content-Type: application/json

{
    "telegram_id": 123456789,
    "username": "username",
    "first_name": "First Name",
    "last_name": "Last Name"
}
```

#### ব্যবহারকারী ব্যালেন্স পাওয়া
```http
GET /api/users/{telegram_id}/balance
```

**রেসপন্স:**
```json
{
    "balance": 0.001000,
    "total_earned": 0.001000,
    "ads_watched": 1,
    "can_watch_ad": false,
    "next_ad_available_in": 25
}
```

#### বিজ্ঞাপন দেখা রেকর্ড করা
```http
POST /api/users/{telegram_id}/watch-ad
Content-Type: application/json

{
    "ad_id": "monetag_rewarded_ad"
}
```

**রেসপন্স:**
```json
{
    "success": true,
    "reward": 0.001000,
    "new_balance": 0.002000,
    "total_earned": 0.002000,
    "ads_watched": 2
}
```

#### সাইট পরিসংখ্যান
```http
GET /api/stats
```

**রেসপন্স:**
```json
{
    "total_users": 150,
    "total_ads_watched": 1250,
    "total_rewards_paid": 1.250000
}
```

## 🎨 ফ্রন্টএন্ড কাস্টমাইজেশন

### রঙ পরিবর্তন করা

`src/static/style.css` ফাইলে CSS ভেরিয়েবল পরিবর্তন করুন:

```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --success-color: #28a745;
    --warning-color: #ffc107;
    --danger-color: #dc3545;
}
```

### পুরস্কারের পরিমাণ পরিবর্তন করা

`.env` ফাইলে `REWARD_PER_AD` ভেরিয়েবল পরিবর্তন করুন:

```env
REWARD_PER_AD=0.002  # প্রতি বিজ্ঞাপনে $0.002
```

### কুলডাউন সময় পরিবর্তন করা

`.env` ফাইলে `AD_COOLDOWN_SECONDS` ভেরিয়েবল পরিবর্তন করুন:

```env
AD_COOLDOWN_SECONDS=60  # 60 সেকেন্ড কুলডাউন
```

## 🔧 Monetag সেটআপ

### 1. Monetag অ্যাকাউন্ট তৈরি করুন

1. [Monetag](https://monetag.com) এ যান
2. একটি নতুন অ্যাকাউন্ট তৈরি করুন
3. আপনার ওয়েবসাইট যোগ করুন

### 2. Zone তৈরি করুন

1. Monetag ড্যাশবোর্ডে লগইন করুন
2. "Zones" সেকশনে যান
3. নতুন zone তৈরি করুন:
   - **Rewarded Interstitial** (মূল বিজ্ঞাপনের জন্য)
   - **Rewarded Popup** (অতিরিক্ত বিজ্ঞাপনের জন্য)

### 3. Zone ID গুলো কপি করুন

তৈরি করা zone গুলোর ID কপি করে `.env` ফাইলে যোগ করুন:

```env
MONETAG_REWARDED_INTERSTITIAL_ZONE_ID=your_zone_id_here
MONETAG_REWARDED_POPUP_ZONE_ID=your_popup_zone_id_here
```

### 4. Monetag স্ক্রিপ্ট আপডেট করুন

`src/static/monetag-integration.js` ফাইলে আপনার zone ID গুলো যোগ করুন:

```javascript
// আপনার প্রকৃত Monetag zone ID দিয়ে প্রতিস্থাপন করুন
rewardedInterstitialZoneId: 'YOUR_ZONE_ID_HERE',
rewardedPopupZoneId: 'YOUR_POPUP_ZONE_ID_HERE',
```

## 📱 টেলিগ্রাম বট সেটআপ

### 1. BotFather দিয়ে বট তৈরি করুন

1. টেলিগ্রামে [@BotFather](https://t.me/botfather) এ যান
2. `/newbot` কমান্ড পাঠান
3. বটের নাম এবং ইউজারনেম দিন
4. প্রাপ্ত টোকেন কপি করুন

### 2. মিনি অ্যাপ সেটআপ করুন

1. BotFather এ `/setmenubutton` কমান্ড পাঠান
2. আপনার বট নির্বাচন করুন
3. মেনু বাটনের টেক্সট দিন (যেমন: "💰 আয় করুন")
4. আপনার ওয়েব অ্যাপের URL দিন

### 3. ওয়েবহুক সেটআপ করুন (প্রোডাকশনের জন্য)

```python
import requests

bot_token = "YOUR_BOT_TOKEN"
webhook_url = "https://your-domain.com/webhook"

response = requests.post(
    f"https://api.telegram.org/bot{bot_token}/setWebhook",
    json={"url": webhook_url}
)
print(response.json())
```

## 🌐 ডেপ্লয়মেন্ট

### Heroku ডেপ্লয়মেন্ট

1. **Heroku CLI ইনস্টল করুন**

2. **Procfile তৈরি করুন:**
```
web: python src/main.py
worker: python src/telegram_bot.py
```

3. **requirements.txt আপডেট করুন:**
```
gunicorn==20.1.0
```

4. **Heroku অ্যাপ তৈরি করুন:**
```bash
heroku create your-app-name
```

5. **এনভায়রনমেন্ট ভেরিয়েবল সেট করুন:**
```bash
heroku config:set TELEGRAM_BOT_TOKEN=your_token
heroku config:set SECRET_KEY=your_secret_key
heroku config:set MONETAG_REWARDED_INTERSTITIAL_ZONE_ID=your_zone_id
```

6. **ডেপ্লয় করুন:**
```bash
git add .
git commit -m "Initial deployment"
git push heroku main
```

### VPS ডেপ্লয়মেন্ট

1. **সার্ভার আপডেট করুন:**
```bash
sudo apt update && sudo apt upgrade -y
sudo apt install python3 python3-pip python3-venv nginx -y
```

2. **প্রজেক্ট ক্লোন করুন:**
```bash
git clone <your-repo-url>
cd telegram-ad-bot
```

3. **ভার্চুয়াল এনভায়রনমেন্ট সেটআপ করুন:**
```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

4. **Gunicorn ইনস্টল করুন:**
```bash
pip install gunicorn
```

5. **Systemd সার্ভিস তৈরি করুন:**
```bash
sudo nano /etc/systemd/system/telegram-ad-bot.service
```

```ini
[Unit]
Description=Telegram Ad Bot
After=network.target

[Service]
User=ubuntu
WorkingDirectory=/home/ubuntu/telegram-ad-bot
Environment=PATH=/home/ubuntu/telegram-ad-bot/venv/bin
ExecStart=/home/ubuntu/telegram-ad-bot/venv/bin/gunicorn --workers 3 --bind 0.0.0.0:5000 src.main:app
Restart=always

[Install]
WantedBy=multi-user.target
```

6. **সার্ভিস চালু করুন:**
```bash
sudo systemctl daemon-reload
sudo systemctl enable telegram-ad-bot
sudo systemctl start telegram-ad-bot
```

7. **Nginx কনফিগার করুন:**
```bash
sudo nano /etc/nginx/sites-available/telegram-ad-bot
```

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/telegram-ad-bot /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## 🔒 নিরাপত্তা বিবেচনা

### 1. এনভায়রনমেন্ট ভেরিয়েবল

- কখনো `.env` ফাইল গিট রিপোজিটরিতে কমিট করবেন না
- প্রোডাকশনে শক্তিশালী `SECRET_KEY` ব্যবহার করুন
- ডাটাবেস ক্রেডেনশিয়াল সুরক্ষিত রাখুন

### 2. API নিরাপত্তা

- Rate limiting যোগ করুন
- Input validation নিশ্চিত করুন
- HTTPS ব্যবহার করুন

### 3. ডাটাবেস নিরাপত্তা

- নিয়মিত ব্যাকআপ নিন
- SQL injection প্রতিরোধ করুন
- ডাটাবেস অ্যাক্সেস সীমিত করুন

## 🐛 ট্রাবলশুটিং

### সাধারণ সমস্যা

#### 1. ডাটাবেস এরর
```bash
# ডাটাবেস রিক্রিয়েট করুন
rm src/database/app.db
python -c "from src.main import app, db; app.app_context().push(); db.create_all()"
```

#### 2. Monetag বিজ্ঞাপন লোড হচ্ছে না
- Zone ID সঠিক কিনা চেক করুন
- Monetag অ্যাকাউন্ট অ্যাক্টিভ কিনা নিশ্চিত করুন
- ব্রাউজার কনসোলে এরর চেক করুন

#### 3. টেলিগ্রাম বট রেসপন্স করছে না
- বট টোকেন সঠিক কিনা চেক করুন
- ওয়েবহুক URL সঠিক কিনা নিশ্চিত করুন
- নেটওয়ার্ক কানেকশন চেক করুন

### লগ চেক করা

```bash
# Flask অ্যাপ লগ
sudo journalctl -u telegram-ad-bot -f

# Nginx লগ
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

## 📈 পারফরমেন্স অপ্টিমাইজেশন

### 1. ডাটাবেস অপ্টিমাইজেশন

- ইনডেক্স যোগ করুন
- Query অপ্টিমাইজ করুন
- Connection pooling ব্যবহার করুন

### 2. ক্যাশিং

- Redis ব্যবহার করুন
- Static ফাইল ক্যাশিং
- API রেসপন্স ক্যাশিং

### 3. CDN ব্যবহার

- Static assets এর জন্য CDN ব্যবহার করুন
- Image optimization
- Gzip compression

## 🤝 কন্ট্রিবিউশন

1. এই রিপোজিটরি ফর্ক করুন
2. একটি নতুন ব্রাঞ্চ তৈরি করুন (`git checkout -b feature/amazing-feature`)
3. আপনার পরিবর্তন কমিট করুন (`git commit -m 'Add some amazing feature'`)
4. ব্রাঞ্চে পুশ করুন (`git push origin feature/amazing-feature`)
5. একটি Pull Request খুলুন

## 📄 লাইসেন্স

এই প্রজেক্ট MIT লাইসেন্সের অধীনে লাইসেন্সপ্রাপ্ত। বিস্তারিত জানতে [LICENSE](LICENSE) ফাইল দেখুন।

## 📞 সাপোর্ট

সমস্যা বা প্রশ্নের জন্য:

- GitHub Issues তৈরি করুন
- ইমেইল পাঠান: support@example.com
- টেলিগ্রাম: @your_support_username

## 🙏 কৃতজ্ঞতা

- [Flask](https://flask.palletsprojects.com/) - ওয়েব ফ্রেমওয়ার্ক
- [Telegram Bot API](https://core.telegram.org/bots/api) - বট API
- [Monetag](https://monetag.com) - বিজ্ঞাপন নেটওয়ার্ক
- [SQLAlchemy](https://sqlalchemy.org/) - ডাটাবেস ORM

---

**সতর্কতা:** এই প্রজেক্ট শিক্ষামূলক উদ্দেশ্যে তৈরি। বাণিজ্যিক ব্যবহারের আগে সংশ্লিষ্ট আইন ও নিয়মকানুন মেনে চলুন।

