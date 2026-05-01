import json
import time
import os
import threading
from flask import Flask, jsonify
from flask_sock import Sock
from flask_cors import CORS
from core.rules import RuleEngine, LogEvent

app = Flask(__name__)
CORS(app)
sock = Sock(app)

active_connections = set()
global_alerts = []
global_logs = []

engine = RuleEngine()

@sock.route('/ws/alerts')
def websocket_alerts_endpoint(ws):
    active_connections.add(ws)
    try:
        # Pre-populate frontend with existing memory cache on boot
        if len(global_alerts) > 0:
            ws.send(json.dumps({"type": "SYNC_ALERTS", "data": [a.model_dump() for a in global_alerts]}))
        if len(global_logs) > 0:
            ws.send(json.dumps({"type": "SYNC_LOGS", "data": [l.model_dump() for l in global_logs]}))
            
        while True:
            data = ws.receive()
            # Keeps connection alive
    except Exception:
        pass
    finally:
        active_connections.discard(ws)

def broadcast_alert(alert):
    global_alerts.append(alert)
    if len(global_alerts) > 50:
        global_alerts.pop(0)

    msg = json.dumps({"type": "NEW_ALERT", "data": alert.model_dump()})
    for connection in list(active_connections):
        try:
            connection.send(msg)
        except Exception:
            pass

def broadcast_log(log_event):
    global_logs.append(log_event)
    if len(global_logs) > 100:
        global_logs.pop(0)
        
    msg = json.dumps({"type": "NEW_LOG", "data": log_event.model_dump()})
    for connection in list(active_connections):
        try:
            connection.send(msg)
        except Exception:
            pass

@app.route('/api/simulate', methods=['POST'])
def trigger_simulation():
    """Reads the JSON sample file and simulates incoming events asynchronously"""
    logs_path = os.path.join(os.path.dirname(__file__), "data", "sample_logs.json")
    with open(logs_path, "r") as f:
        samples = json.load(f)
        
    # Start simulating asynchronously
    thread = threading.Thread(target=run_simulation, args=(samples,), daemon=True)
    thread.start()
    return jsonify({"status": "Simulation Started"})

def run_simulation(samples):
    simulated_time = time.time()
    for row in samples:
        event = LogEvent(**row)
        
        simulated_time += 1.0 
        
        broadcast_log(event)
        
        alert = engine.process_event(event, simulated_time)
        if alert:
            broadcast_alert(alert)
            
        time.sleep(0.5)

@app.route('/api/status', methods=['GET'])
def status():
    return jsonify({"status": "online", "active_ws_connections": len(active_connections)})

if __name__ == '__main__':
    app.run(port=8000, threaded=True)
