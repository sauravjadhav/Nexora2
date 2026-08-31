/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { ChatScreen } from "./screens/ChatScreen";
import { RouterScreen } from "./screens/RouterScreen";
import { AuditScreen } from "./screens/AuditScreen";
import { SovereigntyScreen } from "./screens/SovereigntyScreen";
import { HistoryScreen } from "./screens/HistoryScreen";

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<ChatScreen />} />
          <Route path="/router" element={<RouterScreen />} />
          <Route path="/audit" element={<AuditScreen />} />
          <Route path="/sovereignty" element={<SovereigntyScreen />} />
          <Route path="/history" element={<HistoryScreen />} />
        </Routes>
      </Layout>
    </Router>
  );
}
