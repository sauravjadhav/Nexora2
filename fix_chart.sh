sed -i 's/import { Paperclip, Sigma, Send, Bot, Network, CheckCircle2, Loader2, Folder, X, FileText, Download, Code2 } from "lucide-react";/import { Paperclip, Sigma, Send, Bot, Network, CheckCircle2, Loader2, Folder, X, FileText, Download, Code2, BarChart2 } from "lucide-react";\nimport { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";/g' src/screens/ChatScreen.tsx

sed -i '/const mockFiles = \["Audit_Report.pdf", "Thermal_Log_77.csv", "Floor_Plan.dwg", "Engine_Specs.json"\];/i \
  const mockChartData = [\
    { name: "North America", projected: 24.5, actual: 21.2 },\
    { name: "EMEA", projected: 18.0, actual: 18.5 },\
    { name: "APAC", projected: 15.2, actual: 12.1 },\
    { name: "LATAM", projected: 8.5, actual: 9.0 }\
  ];' src/screens/ChatScreen.tsx

