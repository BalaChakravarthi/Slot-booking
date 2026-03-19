# Slot Booking Web Application

This repository contains a full-stack **Slot Booking** application built with:

- **Backend:** Django + Django REST Framework + JWT Authentication
- **Frontend:** React (Vite) + Axios + React Router

## 🚀 Quick Start (Full Stack)

### 1) Backend Setup (Django)

```bash
cd c:\Users\hp\OneDrive\Desktop\Slot_Booking
python -m venv .venv
# Windows PowerShell
.\.venv\Scripts\Activate.ps1
# Windows CMD
# .venv\Scripts\activate.bat

pip install -r requirements.txt
python manage.py migrate
python manage.py seed_slots
python manage.py runserver
```

The backend API will run at: `http://localhost:8000/`

### 2) Frontend Setup (React)

```bash
cd frontend
npm install
npm run dev
```

The frontend app will run at: `http://localhost:5173/` (default Vite port).

---

## ✅ API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/register/` | Register a new user (name, email, password) |
| POST | `/api/login/` | Login (JWT) with email/password |
| POST | `/api/guest-login/` | Create a temporary guest account and return tokens |
| GET | `/api/slots/` | List available slots |
| POST | `/api/book-slot/` | Book a slot (`{ "slot_id": <id> }`) |
| GET | `/api/my-bookings/` | List bookings for the current user |

---

## 🧪 Sample API Responses

### Register

```http
POST /api/register/
{
  "name": "Maya",
  "email": "maya@example.com",
  "password": "secret123"
}
```

Response:

```json
{
  "message": "Registration successful. Please login.",
  "user": { "id": 1, "username": "maya@example.com", "first_name": "Maya", "email": "maya@example.com" }
}
```

### Login

```http
POST /api/login/
{
  "email": "maya@example.com",
  "password": "secret123"
}
```

Response:

```json
{
  "refresh": "<refresh_token>",
  "access": "<access_token>",
  "user": { "id": 1, "username": "maya@example.com", "first_name": "Maya", "email": "maya@example.com" }
}
```

### Guest Login

```http
POST /api/guest-login/
```

Response:

```json
{
  "refresh": "<refresh_token>",
  "access": "<access_token>",
  "user": { "id": 2, "username": "guest_0123456789ab", "first_name": "Guest", "email": "" }
}
```

---

## 🔐 Notes / Behavior

- Slots are seeded using `python manage.py seed_slots`.
- Booking a slot will mark it as booked and prevent double-booking.
- Only authenticated users (including guest users) can book slots.
- JWT token is stored in `localStorage` by the frontend.
- Token expiration is handled by the backend (60 min). If a request returns 401, the frontend will redirect to login.

---

## 🧩 Folder Structure

```
booking_project/     # Django project settings
booking/            # Django app (models, views, serializers, API)
frontend/           # React frontend (Vite + components + pages)
```

---

If you want, I can also add unit tests, Docker support, or a cleanup job for guest accounts.
