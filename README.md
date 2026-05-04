# AI Security Incident Dashboard

An AI-assisted, data-heavy security operations interface that simulates how analysts investigate incidents and interact with automated intelligence systems in real time.

Built to explore how modern AI-native tools can improve clarity, speed, and trust in high-signal environments like cybersecurity operations.

---

## 🚀 Overview

The dashboard models a simplified Security Operations Center (SOC) experience:

- Browse and filter security incidents  
- Inspect detailed event data and timelines  
- Trigger AI-driven analysis  
- Observe real-time streaming insights and system status  

Rather than integrating real backend services, the application simulates system behavior to focus on frontend architecture, interaction design, and product feel.

---

## ❗ Why This Project

Security analysts operate in high-pressure environments where unclear interfaces, delayed feedback, or poor visibility can lead to missed threats.

This project explores how:

- Real-time feedback improves trust in automated systems  
- Clear UI hierarchy reduces cognitive load  
- AI-assisted workflows can accelerate investigation without sacrificing transparency  

The goal is not just functionality, but creating an interface that feels reliable under pressure.

---

## 🎯 Key Goals

- Design and implement **data-heavy UI workflows** (lists, filtering, selection, detail views)  
- Simulate **real-time system feedback** using streaming logs and progressive updates  
- Build **AI-assisted interaction patterns** (trigger → analyze → stream → result)  
- Emphasize **UX clarity and trust** through explicit loading, empty, and error states  
- Structure components for **scalability and maintainability**

---

## 🧩 Features

### Incident Management
- Searchable and filterable incident list  
- Severity-based visual hierarchy  
- Fast selection and contextual navigation  

### Incident Detail View
- Structured metadata and event breakdown  
- Timeline-style log display  
- Clear call-to-action for AI analysis  

### AI Analysis Panel
- Simulated streaming output (step-by-step analysis)  
- Status progression (pending → running → complete)  
- Retry handling and failure states  

### UX & Product Considerations
- Loading skeletons and empty states  
- Error handling with recovery paths  
- Micro-interactions and responsive feedback  
- Clean layout optimized for cognitive clarity  

---

## 🏗️ Architecture Notes

- Component-driven structure separating concerns between list, detail, and AI interaction panels  
- Mocked data layer to simulate asynchronous workflows and streaming updates  
- State managed locally to keep UI interactions predictable and easy to extend  
- Designed with future integration points for APIs, WebSockets, and LLM backends  

---

## 🛠️ Tech Stack

- React + TypeScript  
- Tailwind CSS  
- Mock data + simulated streaming (setInterval)  
- Component-based architecture  

---

## 🧠 Design Philosophy

This project prioritizes **clarity, feedback, and trust** in complex workflows:

- **Visibility of system state**  
  Users should always understand what the system is doing (loading, processing, error, complete).

- **Progressive disclosure**  
  Information is layered to avoid overwhelming users while still enabling deep inspection when needed.

- **Immediate feedback loops**  
  Actions (e.g., triggering analysis) produce visible, incremental results rather than delayed responses.

- **Resilience and recovery**  
  Error states are explicit and actionable, allowing users to retry or adjust workflows without confusion.

- **Performance perception**  
  Micro-interactions and streaming updates reduce perceived latency and improve responsiveness.

---

## 🔮 Future Improvements

- Real backend integration (API + WebSockets)  
- Persistent state and caching (TanStack Query)  
- Role-based views for different analyst personas  
- Advanced filtering and anomaly detection visualization  
- Integration with real LLM endpoints for live analysis  

---

## 📸 Preview

![Dashboard Overview](./screenshots/dashboard.png)  
![Incident Detail](./screenshots/detail.png)  
![AI Streaming Panel](./screenshots/ai-stream.png)  

---

## 📌 Notes

This project is intentionally scoped to demonstrate frontend architecture, UX thinking, and AI interaction patterns in a realistic but controlled environment.