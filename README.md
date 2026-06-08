# 📅 Booking System

A modern React-based appointment booking application that allows users to schedule services, view available options, and manage bookings using a JSON Server API.

![Home Page](./screenshots/home.png)

---

## 🚀 Features

- Create new bookings
- Select from multiple services
- Choose date and time slots
- Responsive user interface
- JSON Server mock backend
- API integration using Fetch API
- Local demo data fallback when API is unavailable
- Clean and modern UI design

---

## 🛠️ Tech Stack

### Frontend
- React
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite

### Backend (Mock API)
- JSON Server

---

## 📂 Project Structure

```text
booking-system/
├── screenshots/
│   ├── home.png
│   ├── booking-form.png
│   └── api-endpoint.png
├── src/
│   ├── components/
│   ├── data/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── public/
├── db.json
├── package.json
├── README.md
└── vite.config.js
```

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/farwara/Booking-System
```

Navigate to the project:

```bash
cd react-booking-system
```

Install dependencies:

```bash
npm install
```

---

## ▶️ Running the Application

### Start JSON Server

```bash
npm run server
```

JSON Server will run at:

```text
http://localhost:3001
```

### Start React Application

Open a second terminal:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

---

## 🔌 API Endpoints

### Get Services

```http
GET /services
```

### Get Bookings

```http
GET /bookings
```

### Create Booking

```http
POST /bookings
```

Example booking:

```json
{
  "id": "1",
  "name": "Aisha Khan",
  "service": "Doctor Consultation",
  "date": "2026-06-12",
  "time": "10:00",
  "status": "Confirmed"
}
```

---

## 📸 Screenshots

### Home Page

(![booking dashboard.png](screenshots/booking%20dashboard.png))

### Create Booking

(![Schermafbeelding create booking page.png](screenshots/Schermafbeelding%20create%20booking%20page.png))
 ### confirmed Booking 
![confirmed bookings.png](screenshots/confirmed%20bookings.png)


---

## 💡 Future Improvements

- User authentication
- Email confirmations
- Calendar integration
- Admin dashboard
- Real backend database
- Payment integration

---

## 📚 What I Learned

- React Hooks (`useState`, `useEffect`)
- API integration using Fetch API
- JSON Server setup
- Component-based architecture
- Form handling and validation
- State management

---

## 👩‍💻 Author

**Farwa Rafiq**

GitHub: https://github.com/farwara

---

