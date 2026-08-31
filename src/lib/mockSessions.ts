export const MOCK_SESSIONS = [
  {
    id: "compliance",
    title: "ISO-9001 Compliance Matrix",
    capability: "Document RAG & Policy Synthesis",
    date: "2026-08-27T08:14:00Z",
    status: "ARCHIVED",
    files: ["ISO-9001_Safety.pdf", "IR-2023-B.pdf", "Q3_Sensors.csv"],
    userMessage: "Please analyze the uploaded scanned inspection report (IR-2023-B.pdf). I need a summary of key findings and a draft approval note based on our standard compliance matrix.",
    agentPlan: "1. [RAG] Vectorizing IR-2023-B.pdf and extracting findings.\n2. [RAG] Cross-referencing findings against ISO-9001_Safety.pdf.\n3. [LOGIC] Formatting variance report.\n4. [HITL] Suspending for operator approval before generating draft."
  },
  {
    id: "blueprint",
    title: "Factory Floor Blueprint Extraction",
    capability: "Spatial Vision & CAD Analysis",
    date: "2026-08-27T09:45:00Z",
    status: "ARCHIVED",
    files: ["Floor_Plan.dwg", "Structural_Limits.json"],
    userMessage: "Examine the attached CAD file for Module 4. Identify the load-bearing stress points that conflict with the new heavy-machinery placement. Please generate a revised placement blueprint.",
    agentPlan: "1. [VISION] Parsing Floor_Plan.dwg geometry layers.\n2. [COMPUTE] Calculating static load distribution.\n3. [LOGIC] Cross-referencing with Structural_Limits.json.\n4. [HITL] Highlighting 3 critical stress fractures. Awaiting operator confirmation."
  },
  {
    id: "thermal",
    title: "Thermal Sensor Anomaly Logs",
    capability: "Time-Series Data Debugging",
    date: "2026-08-27T10:12:00Z",
    status: "ARCHIVED",
    files: ["Thermal_Log_77.csv", "Reactor_Spec.json"],
    userMessage: "The reactor cooling loop triggered a warning at 04:00. Parse the raw thermal logs and isolate the anomaly cause. Write a mitigation Python script.",
    agentPlan: "1. [DATA] Ingesting 45,000 rows from Thermal_Log_77.csv.\n2. [ANOMALY] Detecting 400ms heat spike at 04:02:11.\n3. [CODE] Generating Python mitigation script for pump recalibration.\n4. [HITL] Code generated. Suspending for security audit."
  },
  {
    id: "financial",
    title: "Q3 Financial Report Analysis",
    capability: "Cross-Modal Extraction & Math",
    date: "2026-08-27T11:05:00Z",
    status: "ACTIVE",
    files: ["Q3_Earnings.pdf", "Market_Projections.xlsx"],
    userMessage: "Extract the EBITDA margins from the Q3 Earnings PDF and compare them to the projected values in the Excel file. Flag any variance greater than 2%.",
    agentPlan: "1. [OCR] Extracting tabular data from Q3_Earnings.pdf (Page 42).\n2. [DATA] Parsing Market_Projections.xlsx sheet 'Q3_Targets'.\n3. [COMPUTE] Calculating variance delta.\n4. [HITL] 3 variances > 2% found. Awaiting approval to finalize report."
  }
];
