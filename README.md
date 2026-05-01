<div align="center">
  <h1>🛡️ Advanced SIEM Threat Detection System</h1>
  <p>A real-time Security Information and Event Management (SIEM) dashboard and threat detection engine.</p>
</div>

## 📖 What is this project about?

This project is a custom-built, lightweight **Security Information and Event Management (SIEM)** system designed to simulate a real-world Security Operations Center (SOC) environment. 

It consists of a Python-based core detection engine that actively analyzes network logs and a sleek, real-time React dashboard for visualizing cyber threats as they happen. The system detects brute-force attacks, API rate-limit abuse, and suspicious IPs, instantly streaming these events to the frontend via WebSockets.

---

## ✨ Features

- **Rule-Based Threat Engine**: Actively analyzes incoming JSON logs against predefined security rules.
- **Real-Time Data Streaming**: Uses native WebSockets (`flask-sock`) to push raw log feeds and triggered alerts to the client with sub-second latency.
- **Live Network Feed**: A continuous, auto-scrolling terminal view of all network activity, color-coded by event type and status.
- **Threat Matrix Analytics**: Recharts-powered pie charts displaying alert distributions categorized by severity (`CRITICAL`, `HIGH`, `MEDIUM`, `LOW`).
- **Alerts Forensic Log**: A structured table detailing triggered rules, timestamps, source IPs, and MITRE ATT&CK tactic mapping.
- **Simulation Mode**: Built-in background threading system to replay synthetic datasets realistically.

---

## 📸 Screenshots

*(Add your screenshots here before pushing to GitHub. You can take a screenshot of your running dashboard and place it in a `docs/` folder!)*

<div align="center">
  <img src="docs/dashboard-preview.png" alt="SIEM Dashboard Overview" width="800"/>
  <p><i>Real-time SOC Dashboard displaying the Live Feed, Threat Matrix, and Alert Logs</i></p>
</div>

---

## 🏗️ Architecture Stack

- **Frontend**: React, Vite, Recharts, Lucide-React
- **Backend**: Python, Flask, Flask-Sock (WebSockets), Pydantic
- **Styling**: Custom CSS (Dark Theme SOC UI)

---

## 🚀 Getting Started

To run this project locally, you will need to start both the backend server and the frontend development server in two separate terminal windows.

### 1. Start the Backend (Detection Engine)

Open your first terminal and navigate to the backend directory:
```bash
cd backend

# Install the required dependencies
pip install -r requirements.txt

# Start the Flask server
python main.py
```
*The backend will start running on `http://127.0.0.1:8000`.*

### 2. Start the Frontend (SOC Dashboard)

Open your second terminal and navigate to the frontend directory:
```bash
cd frontend

# Install the Node dependencies
npm install

# Start the Vite development server
npm run dev
```
*The frontend will start running on `http://localhost:5173` (or 5174).*

### 3. Run the Simulation

Once both servers are running, open the local frontend URL in your browser.
Click the **"Trigger Simulation"** button in the top right corner of the dashboard to begin simulating live network traffic and watch the threat detection engine in action!

---

## 📝 License
This project is open-source and available under the [MIT License](LICENSE).
