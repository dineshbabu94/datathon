/**
 * Data Generator Script: Generates 100,000 (1 Lakh) Realistic KSP FIR Crime Records
 * Output: e:\Datathon\functions\fir_backend\large_fir_dataset.json
 */

const fs = require('fs');
const path = require('path');

const districts = [
  { name: "Bengaluru Urban (MG Road)", lat: 12.9756, lng: 77.6066 },
  { name: "Bengaluru Urban (HSR Layout)", lat: 12.9121, lng: 77.6446 },
  { name: "Bengaluru Urban (Indiranagar)", lat: 12.9784, lng: 77.6408 },
  { name: "Bengaluru Urban (Koramangala)", lat: 12.9352, lng: 77.6245 },
  { name: "Bengaluru Urban (Electronic City)", lat: 12.8452, lng: 77.6602 },
  { name: "Bengaluru Urban (Whitefield)", lat: 12.9698, lng: 77.7499 },
  { name: "Mysuru Central", lat: 12.2958, lng: 76.6394 },
  { name: "Mangaluru North", lat: 12.9141, lng: 74.8560 },
  { name: "Hubballi-Dharwad", lat: 15.3647, lng: 75.1240 },
  { name: "Belagavi City", lat: 15.8497, lng: 74.4977 },
  { name: "Kalaburagi Town", lat: 17.3297, lng: 76.8343 }
];

const crimeTypes = [
  "Cyber Crime / Online Fraud",
  "Commercial Burglary",
  "Motor Vehicle Theft",
  "Financial Forgery / Loan Fraud",
  "Assault & Breach of Peace",
  "Corporate Data Espionage",
  "Chain Snatching / Larceny",
  "Narcotics Trade Offense"
];

const moSignatures = [
  "Offender targets senior citizens via WhatsApp APK utility bill scam, routes money to SBI mule accounts.",
  "Culprits use hydraulic wire cutters between 2 AM - 4 AM to break commercial shutters without triggering silent alarms.",
  "Accused uses key-fob signal jammer near tech-park parking zones to unlock high-end SUVs.",
  "Fraudster submits forged land revenue RTC documents to co-op banks for multi-crore loan discursals.",
  "Chain snatcher on un-numbered pulsar motorcycle targets victims near isolated metro station corridors.",
  "Corporate insider installs remote access malware on office terminal to exfiltrate financial IP dataset.",
  "Phishing gang sends fake bank KYC update links via short SMS URLs to extract netbanking OTPs."
];

const statuses = ["Under Investigation", "Chargesheet Filed", "Closed / Resolved", "Pending Forensic Audit"];

const accusedNames = [
  { name: "Unknown Cyber Fraudsters", aadhaar: "8942 1092 3401" },
  { name: "Sunil @ Bullet", aadhaar: "5412 8901 2314" },
  { name: "Praveen Shetty", aadhaar: "6789 2341 9012" },
  { name: "Basavaraj Kulkarni", aadhaar: "4512 9012 7834" },
  { name: "Ex-Employee Syndicate", aadhaar: "9812 3412 5678" },
  { name: "Mahesh & Gang", aadhaar: "3412 7890 1234" },
  { name: "Ramesh @ Cobra", aadhaar: "7812 4567 8901" },
  { name: "Unknown Inter-State Gang", aadhaar: "9012 3456 7812" },
  { name: "Venkatesh Rao", aadhaar: "2345 6789 0123" },
  { name: "Mohammed Shafi", aadhaar: "5678 9012 3456" },
  { name: "Kiran @ Shadow", aadhaar: "8901 2345 6789" }
];

const victimNames = [
  "Ramesh Kumar", "Apex Electronics Ltd", "Kiran Hegde", "ITPL Co-op Bank",
  "Santhosh Patil", "TechCorp Global", "Lakshmi Devi", "Anand Swamy",
  "Priya Sharma", "Vijayalakshmi Enterprises", "Syndicate Bank Branch"
];

console.log("Generating 100,000 realistic KSP FIR Records with Aadhaar IDs & MO signatures...");

const totalRecords = 100000;
const records = [];

for (let i = 1; i <= totalRecords; i++) {
  const dist = districts[i % districts.length];
  const crime = crimeTypes[i % crimeTypes.length];
  const status = statuses[i % statuses.length];
  const accusedObj = accusedNames[i % accusedNames.length];
  const accused = accusedObj.name;
  const accusedAadhaar = accusedObj.aadhaar;
  const victim = victimNames[i % victimNames.length];
  const moDetails = moSignatures[i % moSignatures.length];

  const latJitter = (Math.random() - 0.5) * 0.04;
  const lngJitter = (Math.random() - 0.5) * 0.04;

  const month = String(1 + (i % 12)).padStart(2, '0');
  const day = String(1 + (i % 28)).padStart(2, '0');

  records.push({
    fir_number: `FIR/2026/BLR/${100000 + i}`,
    crime_type: crime,
    district: dist.name,
    fir_date: `2026-${month}-${day}`,
    status: status,
    accused: accused,
    accused_aadhaar: accusedAadhaar,
    victim: victim,
    modus_operandi: moDetails,
    description: `[MO Signature: ${moDetails}] Detailed Log: Incident reported at ${dist.name}. Complainant ${victim} logged FIR against ${accused}.`,
    latitude: parseFloat((dist.lat + latJitter).toFixed(4)),
    longitude: parseFloat((dist.lng + lngJitter).toFixed(4))
  });
}

const outputPath = path.join(__dirname, 'seed_data.json');
fs.writeFileSync(outputPath, JSON.stringify(records, null, 2));

console.log(`Generated ${records.length} records! Saved at: ${outputPath}`);
