from pydantic import BaseModel
from typing import Optional, Dict, Any, List

class LogEvent(BaseModel):
    timestamp: str
    type: str
    ip: str
    status: Optional[str] = None
    user: Optional[str] = None
    user_agent: Optional[str] = None
    endpoint: Optional[str] = None

class Alert(BaseModel):
    id: str
    timestamp: str
    severity: str
    title: str
    description: str
    mitre_tactic: str
    mitre_id: str
    source_ip: str
    related_events: int

# MOCK THREAT INTEL IPs
KNOWN_MALICIOUS_IPS = {"185.15.58.2", "45.33.32.156"}

class RuleEngine:
    def __init__(self):
        self.failed_logins: Dict[str, List[float]] = {}
        self.api_requests: Dict[str, List[float]] = {}
    
    def process_event(self, event: LogEvent, current_time: float) -> Optional[Alert]:
        alert = None
        
        # 1. Suspicious IP Check
        if event.ip in KNOWN_MALICIOUS_IPS:
            return Alert(
                id=f"alert-{int(current_time)}-1",
                timestamp=event.timestamp,
                severity="HIGH",
                title="Known Malicious IP Interaction",
                description=f"Interaction from known bad IP: {event.ip}",
                mitre_tactic="Initial Access",
                mitre_id="T1190",
                source_ip=event.ip,
                related_events=1
            )
            
        # 2. Login Rule Processing (Brute Force / Account Takeover)
        if event.type == "LOGIN":
            if event.status == "FAILED":
                if event.ip not in self.failed_logins:
                    self.failed_logins[event.ip] = []
                self.failed_logins[event.ip].append(current_time)
                
                # Cleanup old failed logins (> 60s ago)
                self.failed_logins[event.ip] = [t for t in self.failed_logins[event.ip] if current_time - t <= 60]
                
                if len(self.failed_logins[event.ip]) >= 5:
                    alert = Alert(
                        id=f"alert-{int(current_time)}-2",
                        timestamp=event.timestamp,
                        severity="MEDIUM",
                        title="Brute Force Attempt Detected",
                        description=f"> 5 failed logins from IP {event.ip} in 1 min.",
                        mitre_tactic="Credential Access",
                        mitre_id="T1110",
                        source_ip=event.ip,
                        related_events=len(self.failed_logins[event.ip])
                    )
            
            elif event.status == "SUCCESS":
                # Check if preceded by multiple failures
                past_failures = len(self.failed_logins.get(event.ip, []))
                if past_failures >= 3:
                    alert = Alert(
                        id=f"alert-{int(current_time)}-3",
                        timestamp=event.timestamp,
                        severity="CRITICAL",
                        title="Possible Account Takeover",
                        description=f"Successful login preceded by {past_failures} failed attempts from {event.ip}.",
                        mitre_tactic="Defense Evasion",
                        mitre_id="T1078",
                        source_ip=event.ip,
                        related_events=past_failures + 1
                    )
                # clear failures for this IP on success
                self.failed_logins[event.ip] = []

        # 3. High Frequency API Requests (DoS / Scraping)
        elif event.type == "API_REQUEST":
            if event.ip not in self.api_requests:
                self.api_requests[event.ip] = []
            self.api_requests[event.ip].append(current_time)
            
            # Keep only last 10 seconds
            self.api_requests[event.ip] = [t for t in self.api_requests[event.ip] if current_time - t <= 10]
            
            if len(self.api_requests[event.ip]) > 5: # Threshold is >5 reqs in 10s
                alert = Alert(
                    id=f"alert-{int(current_time)}-4",
                    timestamp=event.timestamp,
                    severity="LOW",
                    title="Anomalous Request Velocity",
                    description=f"High frequency of API requests from {event.ip}.",
                    mitre_tactic="Impact",
                    mitre_id="T1499",
                    source_ip=event.ip,
                    related_events=len(self.api_requests[event.ip])
                )
                
        return alert
