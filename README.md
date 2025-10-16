# Setup Instructions

1. Clone the Repository
   Open a terminal and run:
   git clone https://github.com/sidharthrevi/student-task-manager.git
   cd student-task-manager

2. Set Up the Backend
   Navigate to the backend folder:
   cd backend
   Install the required dependencies:
   npm install

3. Start MongoDB
   Make sure MongoDB is installed and running.
   To start MongoDB as a Windows service:
   net start MongoDB
   If it is not installed as a service, you can start it manually using:
   "C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --dbpath "C:\data\db"

4. Run the Backend Server
   In the backend folder, run:
   nodemon server.js
   You should see messages similar to:
   Connected to MongoDB
   Server running on port 5000

5. Set Up the Frontend
   Open a new terminal window and navigate to the frontend folder:
   cd frontend
   Install the required dependencies:
   npm install
   Install axios for API calls:
   npm install axios

6. Run the Frontend Application
   In the frontend folder, start the React app:
   npm start
   The application will open in your browser at:
   http://localhost:3000

7. Verify the Application
   Ensure both servers are running:
   - Backend: http://localhost:5000
   - Frontend: http://localhost:3000
   Add, view, update, and delete tasks to confirm everything works.

8. Push the Code to GitHub
   In the main project folder, run:
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/sidharthrevi/student-task-manager.git
   git push -u origin main
