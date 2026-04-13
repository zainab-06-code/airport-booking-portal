# ✈️ ZEES SKYAIR | Professional Airport Booking Portal

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

**ZEES SKYAIR** is a high-performance, enterprise-grade airport management and booking system. Featuring a stunning **glassmorphic UI**, the portal provides a seamless experience for passengers to book flights and administrators to manage the global flight network.

---

## 🚀 Key Features

### 🔐 Secure Authentication Terminal
* **Professional Auth Gate:** A robust Sign-Up and Login system that validates credentials against a local database.
* **Session Persistence:** Uses `localStorage` to maintain user sessions across browser refreshes.
* **Error Handling:** Integrated with `react-hot-toast` for real-time validation feedback.

### 🎭 Role-Based Access Control (RBAC)
* **Passenger Portal:** Search for flights, book tickets, and manage personal travel history.
* **Admin Dashboard:** Full control over the user database and flight schedules.
* **Flight Crew Access:** Specialized views for flight operations and status updates.

### 💎 Premium Design
* **Glassmorphism:** Modern aesthetic with blur effects, thin borders, and high-definition aviation backdrops.
* **Dynamic Backgrounds:** Highly defined airplane imagery with natural sunlight effects for a luxury feel.
* **Responsive Layout:** Fluid design that works perfectly on 4K monitors down to mobile devices.

---

## 🛠️ Tech Stack

- **Framework:** [React.js](https://reactjs.org/) (Vite)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Icons:** [React Icons](https://react-icons.github.io/react-icons/) (Font Awesome / Feather)
- **Routing:** [React Router DOM v6](https://reactrouter.com/)
- **State Management:** React Context API (AuthProvider)
- **Notifications:** [React Hot Toast](https://react-hot-toast.com/)

---

## 📁 Project Structure

```text
src/
 ├── assets/          # HD Backgrounds (plane-bg.jpg) & Static Assets
 ├── components/      # Shared components (Sidebar, Navbar, Layout)
 ├── context/         # AuthContext.jsx (The central "Source of Truth")
 ├── pages/           # Application views
 │    ├── auth/       # Login.jsx & Register.jsx
 │    ├── admin/      # Management dashboards
 │    └── passenger/  # Booking and Flight views
 └── App.jsx          # Secure Route Definitions