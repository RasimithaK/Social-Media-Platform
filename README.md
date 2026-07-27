# SocialGram - Full Stack Social Media Platform (Django + Glassmorphism UI)

SocialGram is a modern, responsive Instagram & Facebook inspired social network application built with **Django**, **Bootstrap 5**, **SQLite**, and **CSS3 Glassmorphism UI**.

---

## ✨ Key Features

1. **User Authentication & Profiles**
   - User Registration, Login, Logout, Forgot Password, and Email Verification token support.
   - Profile custom avatar upload, bio, website link, post counts, followers & following list modals.
   - Follow & Unfollow system with live dynamic counts.

2. **Posts & Media**
   - Create post with photo upload, location, and caption.
   - Edit caption & location or delete owned posts.
   - Like / Unlike with heart animation.
   - Save / Bookmark posts to personal saved collection.
   - Share post with quick copy link.

3. **Comments Engine**
   - Real-time comment addition and deletion.
   - Multi-user comment feeds.

4. **Home Feed & Discovery**
   - Feed combining posts from accounts you follow and popular public posts.
   - Top Stories bar with animated gradient rings.
   - Suggested Users to follow on sidebar.
   - Search users and posts with instant text matching.

5. **Notifications Center**
   - Real-time notification log for New Likes, New Comments, and New Follows.
   - Unread badge counter in navigation bar.

6. **Admin Panel**
   - Full Django Admin integration at `/admin/` for managing Users, Posts, Comments, Likes, and Notifications.

7. **Glassmorphism UI & Theme Engine**
   - Frosted glass translucent cards and navigation bar.
   - Dark Mode and Light Mode toggle with preference saved in local browser storage.

---

## 🛠️ Installation & Setup Instructions

### Prerequisites
- Python 3.10 or higher
- pip (Python package installer)

### 1. Clone or Extract the Project
```bash
git clone https://github.com/your-repo/socialgram.git
cd socialgram
```

### 2. Create and Activate Virtual Environment
```bash
# On Linux / macOS
python3 -m venv venv
source venv/bin/activate

# On Windows
python -m venv venv
venv\Scripts\activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Run Database Migrations
```bash
python manage.py makemigrations
python manage.py migrate
```

### 5. Create Superuser (Admin Account)
```bash
python manage.py createsuperuser
```
Follow the prompts to enter username, email, and password.

### 6. Run Development Server
```bash
python manage.py runserver
```

Open your browser and navigate to `http://127.0.0.1:8000/`

---

## 📂 Project Structure

```
socialgram/
├── manage.py                  # Django CLI utility
├── requirements.txt            # Python dependencies
├── README.md                  # Project documentation
├── db.sqlite3                 # SQLite database (auto-generated)
├── socialgram/                # Project Settings & Root Router
│   ├── settings.py
│   ├── urls.py
│   ├── wsgi.py
│   └── asgi.py
├── accounts/                  # User management & Profiles
│   ├── models.py (User, Follow)
│   ├── views.py
│   ├── urls.py
│   ├── forms.py
│   └── admin.py
├── posts/                     # Posts, Comments, Likes & Saves
│   ├── models.py (Post, Like, Comment, SavedPost)
│   ├── views.py
│   ├── urls.py
│   ├── forms.py
│   └── admin.py
├── notifications/             # Notification log system
│   ├── models.py (Notification)
│   ├── views.py
│   ├── urls.py
│   └── admin.py
├── templates/                 # HTML5 Templates
│   ├── base.html
│   ├── accounts/
│   ├── posts/
│   └── notifications/
└── static/                    # Glassmorphic CSS & JS
    ├── css/glassmorphism.css
    └── js/main.js
```

---

## 💡 License
Open Source under Apache 2.0 License.
