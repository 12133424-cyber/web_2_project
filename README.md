📦 Simple ERP System (Web 2 Project)
📝 Project Description

This project is a Simple ERP (Enterprise Resource Planning) System built using React.js.
It is designed to manage basic business operations such as products, customers, suppliers, orders, and purchase orders with role-based access control.

The system supports:

Manager role → Full access

User role → Limited access (no orders, purchase orders, or product creation)

This project was developed as part of a Web Programming (Web 2) course.

🚀 Features

Product management (view, search, stock filtering)

Customer management

Supplier management

Orders & Purchase Orders (Manager only)

Authentication (Login / Signup)

Role-based protected routes

Clean and simple UI

🛠️ Technologies Used

React.js

React Router

JavaScript (ES6)

CSS

VS Code

Git & GitHub

⚙️ Setup Instructions
1️⃣ Clone the repository
git clone https://github.com/12133424-cyber/web_2_project.git

2️⃣ Navigate into the project folder
cd web_2_project

3️⃣ Install dependencies
npm install

4️⃣ Run the project
npm start

5️⃣ Open in browser
http://localhost:3000

👥 User Roles
👤 User

View products

View customers

View suppliers

❌ Cannot create products

❌ Cannot access orders or purchase orders

👨‍💼 Manager

Full access to all pages

Can create products
🖼️ Screenshots of the UI
🔐 Login Page
<img width="1350" height="612" alt="image" src="https://github.com/user-attachments/assets/ec936667-2be8-4628-8585-869bcf9cad8f" />

📦 Products Page
<img width="1365" height="550" alt="image" src="https://github.com/user-attachments/assets/fcf482d7-81aa-4a01-bf56-6a4974ac5d0b" />

👥 Customers Page
<img width="1365" height="586" alt="image" src="https://github.com/user-attachments/assets/d6bfab93-541b-44d7-8962-472a5a2eb2d5" />

🚚 Suppliers Page
<img width="1365" height="547" alt="image" src="https://github.com/user-attachments/assets/0291b214-2a45-4860-8990-3911749dda55" />

📑 Orders Page
<img width="1361" height="589" alt="image" src="https://github.com/user-attachments/assets/0dd7e343-10e4-4ecd-822a-e43eb305bd43" />

Can manage orders & purchase orders
📁 Project Structure
web_2_project/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── auth.js
│   ├── api.js
│   └── App.js
│
├── public/
├── screenshots/
├── package.json
└── README.md

📌 Future Improvements

Backend integration (Node.js + MySQL)

Role management from database

Advanced reporting

UI enhancements
