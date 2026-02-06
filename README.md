# ✅ Todo App | Angular + Firebase Authentication

A secure and modern **Todo Management Application** built using **Angular (Standalone Components)**, **Firebase Authentication**, and **Firestore**.  
The app provides protected routing, real-time task management, and a smooth user experience with a global loading system.

---

## 🎨 Features

- 🔐 Firebase Authentication (Signup / Login / Logout)
- 🛡️ Auth Guard & Public Guard for route protection
- 📝 Create, update, and delete todos
- 📋 Reactive Forms with validations
- 🔄 Real-time Firestore data handling
- ⏳ Global loading indicator for async operations
- 🎨 Clean and readable UI with spaced task cards
- 📱 Fully responsive layout

---

## 🛠️ Built With

| Technology                         | Purpose                      |
| ---------------------------------- | ---------------------------- |
| 🅰️ Angular (Standalone Components) | Frontend framework           |
| 🔥 Firebase Authentication         | User authentication          |
| 💾 Firestore                       | Real-time database for todos |
| 📦 Reactive Forms                  | Form handling & validation   |
| 🛡️ Angular Route Guards            | Protected navigation         |
| 🔄 RxJS                            | Async data flow              |
| 🎨 CSS                             | UI styling                   |

---

## 📸 Screenshots

### 🔐 Login Page

![Login Page Screenshot](screenshots/login.png)

### 📝 Create Account Page

![Create Account Page Screenshot](screenshots/create-account.png)

### 📋 Todos Dashboard

![Todos Page Screenshot](screenshots/todo-page.png)

---

## 🌐 Live Demo

🌐 **Netlify Live Demo:**  
👉 https://angular-todo-app-firebase.netlify.app

---

## 🔑 Demo Login Credentials

Use the following credentials to test the application:

- **Email:** `abc@gmail.com`
- **Password:** `123456`

_(You can also create a new account using the signup page.)_

---

## 🔐 Authentication Flow

- Signup creates a new Firebase account
- Login authenticates the user
- Auth Guard protects `/todos`
- Public Guard blocks `/login` & `/signup` after login
- Logout signs out and redirects to signup page

---

## ⏳ Global Loader

The loader appears during:

- Signup process
- Login process
- Firebase async operations

This ensures clear user feedback during API calls.

---

## 📂 Pages

- `/signup` – Create account
- `/login` – Login page
- `/todos` – Protected dashboard

---

## 📧 Let’s Connect

🔗 **LinkedIn**  
https://www.linkedin.com/in/gaurav-lad1974

📨 **Email**  
gauravlad1974@gmail.com
