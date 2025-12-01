# Smart Spend – Personal Expense Tracker

Smart Spend is a full-stack personal finance application designed to help users track their expenses, manage transactions, and visualize spending habits.
It includes a React (Vite) frontend, a Flask backend API, authentication, and clean UI components.

## 🚀 Live Demo

Frontend (Vercel): https://smart-spend-delta.vercel.app/

Backend API (Render): https://smartspend-3xnf.onrender.com


## 📌 Features
✅ Transactions

Add new expenses or income

Edit and delete transactions

Categorize spending (food, rent, travel, etc.)

View all transactions in a clean UI

📊 Analytics

View spending summaries

Filter transactions by category or date

Organized dashboard for monthly insights

👤 User Authentication

Register and login

Secure password hashing

User-specific transaction data

## 🌐 Full Deployment

Frontend deployed on Vercel

Backend deployed on Render

CORS configured for cross-origin communication

## 🏗️ Tech Stack
**Frontend**

React + Vite

TailwindCSS

Redux Toolkit

Axios for API calls

**Backend**

Python (Flask)

Flask-SQLAlchemy

Flask-Migrate

Flask-Bcrypt

Flask-CORS

Gunicorn (for production on Render)

**Database**

SQLite


## **⚙️ Installation and Setup**

## 🖥️ 1. Clone the Repository
- git clone

[```https://github.com/Faroukabdi06/smart-spend.git```](https://github.com/Faroukabdi06/smart-spend.git)

- cd smart-spend

## 🗄️ Backend Setup (Flask)
- cd backend

- Create virtual environment

``python -m venv venv``

```source venv/bin/activate   # Linux/Mac```
```venv\Scripts\activate      # Windows```

- Install dependencies

``pip install -r requirements.txt``

- Run backend

   ``python run.py``


The API will run at: http://127.0.0.1:5000

## 💻 Frontend Setup (React + Vite)
- cd frontend
- Install dependencies

   ```npm install```

- Run the frontend

  ```npm run dev```


Vite will start on: http://localhost:5173




## 📌 Future Features

- Charts dashboard

- Budgeting system

- Multi-currency support

- Dark mode

- Google login

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first.

## 📄 License

This project is licensed under the MIT License.