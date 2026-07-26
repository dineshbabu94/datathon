markdown


# 🚓 KSP Crime Intelligence & Predictive Analytics Platform
**Karnataka State Police (SCRB Command Center) — Datathon 2026 Submission**
---
## 📌 Solution Overview
The **KSP Crime Intelligence Platform** is a real-time AI command center built for the Karnataka State Police to analyze **100,000+ FIR records**. It eliminates manual crime analysis bottlenecks, speeds up patrol dispatching, and breaks multilingual communication barriers for investigating officers and SCRB command personnel.
---
## 🌐 Live Deployed Solution
- **Deployed URL (Zoho Catalyst):**  [https://project-rainfall-60079190393.development.catalystserverless.in/app/index.html](https://project-rainfall-60079190393.development.catalystserverless.in/app/index.html)
- **Test Access (No Password):** Click the bright **`TEST LOGIN`** button on the right side of the login portal for instant evaluator access.
---
## ⚡ Key Features & Functionalities
1. **Multilingual AI Assistant (English & Kannada):** Conversational AI engine powered by Zoho QuickML GLM (`gpt-4o-mini`) for real-time natural language querying over live FIR datastore.
2. **Legal Knowledge RAG Engine:** Instant statutory guidance on Zero FIR (Section 154 CrPC), IT Act Section 66D (online bank mule fraud), and IPC Sections 420/380/457.
3. **Spatiotemporal Geospatial Hotspot Map:** Interactive Leaflet GIS map visualizing red-zone pulsing crime hotspots with day/night shift patrol optimization.
4. **Criminological MO Signature Matcher:** NLP-driven pattern matching across crime scene signatures, offender tactics, and modus operandi.
5. **Real-time Patrol Unit Dispatch Optimizer:** Automatically calculates optimal intercept routes and dispatches alerts to patrol vehicles within ~3.2 minutes.
6. **Live ZCQL Console:** Direct Zoho Catalyst Query Language (ZCQL) interface allowing officers to run custom SQL SELECT queries against the database.
7. **One-Click PDF Audit Export:** Generates official investigation reports with single-click PDF downloads.
---
## 🛠️ Technology Stack & Catalyst Services
### **Frontend:**
- HTML5, Custom Official Government CSS3 Theme (`Outfit` font family)
- JavaScript (ES6+)
- Leaflet.js (Geospatial GIS Mapping)
- Chart.js (Data Analytics Dashboards)
- jsPDF (Audit Report Generation)
### **Backend & Cloud Infrastructure (Zoho Catalyst):**
- **Catalyst Serverless Functions:** Advanced IO Node.js function (`fir_backend`)
- **Catalyst Data Store:** High-performance relational database storing 100,000+ FIR records (`firs` table)
- **Catalyst ZCQL Engine:** Relational querying and aggregation engine (`GROUP BY district`, `COUNT`)
- **Catalyst Web Client Hosting:** Hosting single-page web client
- **Zoho QuickML Integration:** QuickML GLM API for chat synthesis & QuickML RAG for police manuals
---
