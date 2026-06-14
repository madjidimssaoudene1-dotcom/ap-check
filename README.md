📌 Description

This project is a simple React application built with Vite that fetches and displays a list of users from an external API. It demonstrates the use of React Hooks, Axios, and Tailwind CSS for styling.

🚀 Features
Fetch data from an API using Axios
Display a list of users
Loading spinner while fetching data
Responsive and modern UI using Tailwind CSS
Clean component structure
🛠️ Technologies Used
React (Vite)
Axios
Tailwind CSS
🌐 API Used

Data is fetched from:
👉 https://jsonplaceholder.typicode.com/users

📁 Project Structure
src/
 ├── App.jsx
 ├── UserList.jsx
 ├── index.css

 🧠 React Hooks Used
useState
Stores the list of users
Manages loading state
useEffect
Fetches data when the component mounts
🔄 How It Works
When the app loads, useEffect triggers an API request using Axios
The data is stored using useState
While data is loading, a spinner is displayed
Once data is fetched, users are displayed using .map()
🎨 Styling

The application uses Tailwind CSS for:

Responsive grid layout
Gradient background
Card design with hover effects
Loading spinner animation
✅ Evaluation Criteria Covered

✔️ Respect of instructions (Vite, Axios, API)
✔️ Correct use of React Hooks (useState, useEffect)
✔️ Data mapping and display
✔️ Styled application (modern UI with Tailwind)

📷 Preview

Simple UI showing:

User cards
User details (name, email, phone, company)
Loading spinner
📌 Author
Madjid