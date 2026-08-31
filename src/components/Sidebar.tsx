import { Link, useLocation } from "react-router-dom";
import { cn } from "../lib/utils";
import { useState } from "react";
import { MOCK_SESSIONS } from "../lib/mockSessions";
import {
  MessageSquare,
  Waypoints,
  FileCheck,
  Shield,
  Settings,
  HelpCircle,
  Plus,
  Terminal,
  AlertCircle,
  X,
  Server,
  Network
} from "lucide-react";

export function Sidebar({ isOpen, onClose }: { isOpen?: boolean; onClose?: () => void }) {
  const location = useLocation();
  
  // Hyperparameter states
  const [temp, setTemp] = useState(0.15);
  const [topP, setTopP] = useState(0.90);
  const [maxCtx, setMaxCtx] = useState(32);
  const [toast, setToast] = useState("");

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const navItems = [
    { path: "/", label: "Chat", icon: MessageSquare },
    { path: "/router", label: "Router", icon: Terminal },
    { path: "/audit", label: "Audit", icon: FileCheck },
    { path: "/sovereignty", label: "Sovereignty", icon: Shield },
  ];

  return (
    <>
      <nav className={cn(
        "fixed left-0 top-0 h-full w-[var(--spacing-sidebar-width)] bg-sidebar border-r border-outline-variant flex flex-col py-4 z-50 shrink-0 transition-transform duration-300 lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        {/* Header */}
        <div className="px-6 py-4 flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-secondary rounded flex items-center justify-center shrink-0">
            <Terminal className="text-on-secondary-fixed w-5 h-5" />
          </div>
          <div>
            <h1 className="font-page-title typ-page-title font-black tracking-tighter text-on-sidebar">
              SVRN_AI
            </h1>
            <p className="font-secondary typ-secondary text-primary-fixed-dim">
              Industrial Node 01
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="px-4 mb-8">
          <Link 
            to="/?id=new" 
            onClick={onClose}
            className="w-full bg-secondary text-on-secondary-fixed font-secondary typ-secondary rounded h-10 hover:bg-on-secondary-fixed-variant transition-colors flex items-center justify-center gap-2 cursor-pointer active:scale-95 text-decoration-none"
          >
            <Plus className="w-4 h-4" />
            New Session
          </Link>
        </div>

        {/* Scrollable Middle Area */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden flex flex-col gap-6 scrollbar-hide pb-4">
          {/* Main Nav */}
          <div className="flex flex-col gap-1 px-4">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded transition-all duration-200 cursor-pointer active:scale-95 group font-secondary typ-secondary",
                    isActive
                      ? "bg-on-primary-fixed-variant text-on-sidebar shadow-sm"
                      : "text-primary-fixed-dim hover:text-on-sidebar hover:bg-on-primary-fixed-variant"
                  )}
                >
                  <item.icon
                    className={cn(
                      "w-5 h-5 transition-colors",
                      isActive ? "text-secondary-fixed" : "text-primary-fixed-dim group-hover:text-on-sidebar"
                    )}
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                  <span className={cn(isActive && "font-semibold")}>{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Chat History */}
          <div className="flex flex-col gap-1 px-4">
            <div className="flex items-center justify-between px-4 mb-2">
              <h3 className="font-micro typ-micro text-primary-fixed-dim uppercase tracking-wider">
                Recent Sessions
              </h3>
            </div>
            {MOCK_SESSIONS.map((session) => (
              <Link 
                to={`/?id=${session.id}`}
                onClick={onClose} 
                key={session.id} 
                className={cn(
                  "hover:text-on-sidebar hover:bg-on-primary-fixed-variant transition-colors duration-200 rounded flex items-center gap-3 px-4 py-2.5 cursor-pointer active:scale-95 group font-secondary typ-secondary text-left w-full truncate",
                  location.pathname === "/" && location.search === `?id=${session.id}`
                    ? "bg-on-primary-fixed-variant text-on-sidebar"
                    : "text-primary-fixed-dim"
                )}
              >
                <MessageSquare className="w-4 h-4 shrink-0 opacity-70" strokeWidth={2} />
                <span className="truncate">{session.title}</span>
              </Link>
            ))}
          </div>

          {/* Developer Controls: Config & Audit */}
          <div className="flex flex-col gap-6 px-4 mt-2">
            
            {/* Hyperparameter Control */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-micro typ-micro text-primary-fixed-dim uppercase tracking-wider flex items-center gap-1.5">
                  <Settings className="w-3.5 h-3.5" />
                  Hyperparameters
                </h3>
              </div>
              
              {/* Temp Slider */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-xs font-code-block text-primary-fixed-dim">
                  <span>Temp</span>
                  <span className="text-secondary-fixed">{temp.toFixed(2)}</span>
                </div>
                <input type="range" min="0" max="1" step="0.05" value={temp} onChange={(e) => setTemp(parseFloat(e.target.value))} className="w-full h-1 bg-surface-container-high rounded appearance-none cursor-pointer accent-secondary-fixed" />
              </div>

              {/* Top-P Slider */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-xs font-code-block text-primary-fixed-dim">
                  <span>Top-P</span>
                  <span className="text-secondary-fixed">{topP.toFixed(2)}</span>
                </div>
                <input type="range" min="0" max="1" step="0.05" value={topP} onChange={(e) => setTopP(parseFloat(e.target.value))} className="w-full h-1 bg-surface-container-high rounded appearance-none cursor-pointer accent-secondary-fixed" />
              </div>
              
              {/* Context Limit */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-xs font-code-block text-primary-fixed-dim">
                  <span>Max Ctx</span>
                  <span className="text-secondary-fixed">{maxCtx}k</span>
                </div>
                <input type="range" min="8" max="128" step="8" value={maxCtx} onChange={(e) => setMaxCtx(parseInt(e.target.value))} className="w-full h-1 bg-surface-container-high rounded appearance-none cursor-pointer accent-secondary-fixed" />
              </div>
            </div>

            {/* Security Audit Log */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-micro typ-micro text-primary-fixed-dim uppercase tracking-wider flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5" />
                  Live Audit Log
                </h3>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant p-2.5 rounded h-32 overflow-y-auto font-code-block text-[10px] text-primary-fixed-dim flex flex-col gap-1 shadow-inner">
                <div className="flex gap-2">
                  <span className="text-outline-variant">14:02</span>
                  <span className="text-secondary-fixed">[SYS] Sandbox initialized</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-outline-variant">14:02</span>
                  <span>[NET] Offline mode verified</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-outline-variant">14:03</span>
                  <span>[FS] Mount RO: ISO-9001</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-outline-variant">14:03</span>
                  <span>[FS] Mount RO: Q3_Sensors</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-outline-variant">14:05</span>
                  <span className="text-error">[MEM] Peak VRAM warning</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-outline-variant">14:06</span>
                  <span>[RAG] Embedding index built</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-outline-variant">14:06</span>
                  <span className="text-secondary-fixed animate-pulse">_</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Nav */}
        <div className="mt-auto pt-4 border-t border-primary-fixed-variant/20 flex flex-col gap-1 px-4">
          <button onClick={() => setIsSettingsOpen(true)} className="text-primary-fixed-dim hover:text-on-sidebar hover:bg-on-primary-fixed-variant transition-colors duration-200 rounded flex items-center gap-3 px-4 py-3 cursor-pointer active:scale-95 group font-secondary typ-secondary text-left w-full">
            <Settings className="w-5 h-5" strokeWidth={2} />
            <span>Settings</span>
          </button>
          <button onClick={() => setIsSupportOpen(true)} className="text-primary-fixed-dim hover:text-on-sidebar hover:bg-on-primary-fixed-variant transition-colors duration-200 rounded flex items-center gap-3 px-4 py-3 cursor-pointer active:scale-95 group font-secondary typ-secondary text-left w-full">
            <HelpCircle className="w-5 h-5" strokeWidth={2} />
            <span>Support</span>
          </button>
        </div>
      </nav>

      {/* Settings Modal */}
      {isSettingsOpen && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-surface-container border border-outline-variant rounded w-full max-w-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-4 border-b border-outline-variant bg-surface-container-low">
              <h2 className="font-code-block font-bold text-on-surface flex items-center gap-2">
                <Settings className="w-5 h-5" />
                SYSTEM CONFIGURATION
              </h2>
              <button onClick={() => setIsSettingsOpen(false)} className="text-on-surface-variant hover:text-error transition-colors p-1 rounded-full hover:bg-surface-container-high cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-6 max-h-[70vh] overflow-y-auto">
              {/* LLM Config */}
              <div className="flex flex-col gap-3">
                <h3 className="font-code-block text-sm text-on-surface-variant font-bold flex items-center gap-2">
                  <Server className="w-4 h-4" /> LOCAL COMPUTE NODE
                </h3>
                <div className="bg-surface-container-lowest border border-outline-variant rounded p-4 flex flex-col gap-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-sm text-on-surface">Base Model</div>
                      <div className="text-xs text-on-surface-variant">Active weights loaded into VRAM</div>
                    </div>
                    <select className="bg-surface-container border border-outline-variant text-sm font-code-block rounded px-2 py-1 text-on-surface outline-none cursor-pointer">
                      <option>SVRN-Llama-70B-Instruct</option>
                      <option>SVRN-Mistral-8x7B</option>
                    </select>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-sm text-on-surface">Hardware Acceleration</div>
                      <div className="text-xs text-on-surface-variant">CUDA / TensorRT binding</div>
                    </div>
                    <div className="w-10 h-5 bg-secondary rounded-full relative cursor-pointer">
                      <div className="absolute right-1 top-1 w-3 h-3 bg-on-secondary rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Network Config */}
              <div className="flex flex-col gap-3">
                <h3 className="font-code-block text-sm text-on-surface-variant font-bold flex items-center gap-2">
                  <Network className="w-4 h-4" /> SECURITY BOUNDARY
                </h3>
                <div className="bg-surface-container-lowest border border-outline-variant rounded p-4 flex flex-col gap-4">
                  <div className="flex justify-between items-center opacity-70">
                    <div>
                      <div className="font-semibold text-sm text-on-surface flex items-center gap-2">
                        Enforce Air-Gap Strict Mode <Shield className="w-3.5 h-3.5 text-secondary" />
                      </div>
                      <div className="text-xs text-on-surface-variant">Blocks all non-local outbound socket requests.</div>
                    </div>
                    <div className="text-secondary font-code-block text-xs font-bold bg-secondary/10 px-2 py-1 rounded">
                      LOCKED
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Support Modal (Offline Docs) */}
      {isSupportOpen && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-surface-container border border-outline-variant rounded w-full max-w-3xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 h-[60vh]">
            <div className="flex justify-between items-center p-3 border-b border-outline-variant bg-surface-container-low">
              <h2 className="font-code-block font-bold text-on-surface flex items-center gap-2">
                <Terminal className="w-5 h-5 text-on-surface-variant" />
                OFFLINE DOCUMENTATION / MANUAL
              </h2>
              <button onClick={() => setIsSupportOpen(false)} className="text-on-surface-variant hover:text-error transition-colors p-1 rounded-full hover:bg-surface-container-high cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-surface-container-lowest flex-1 overflow-y-auto font-code-block text-sm text-on-surface-variant flex flex-col gap-4">
              <div className="text-secondary">
                {">"} Connecting to remote support...<br />
                <span className="text-error">{">"} ERROR: No route to host (192.168.1.1)</span><br />
                {">"} Air-gap protocol active. Falling back to local man pages.
              </div>
              
              <div className="mt-4">
                <h3 className="text-on-surface font-bold uppercase border-b border-outline-variant pb-1 mb-2">1. Operating the Logic Router</h3>
                <p>The logic router enables deterministic state machine control over the loaded LLM. Adjust the hyperparameter sliders on the left to tune generation entropy.</p>
              </div>

              <div>
                <h3 className="text-on-surface font-bold uppercase border-b border-outline-variant pb-1 mb-2">2. Compliance Auditing</h3>
                <p>All generations must pass the internal RAG validation loop before the Human-in-the-Loop (HITL) prompt is unlocked. Do NOT override red-flagged documents.</p>
              </div>
              
              <div>
                <h3 className="text-on-surface font-bold uppercase border-b border-outline-variant pb-1 mb-2">3. Emergency Override</h3>
                <p>In the event of uncontrolled generation, use the physical cutoff switch on rack 4, or issue the /kill command in the terminal.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Local Toast Overlay for Sidebar actions */}
      <div className={`fixed bottom-4 left-4 lg:left-[280px] lg:ml-4 z-[100] transition-all duration-300 pointer-events-none ${toast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <div className="bg-surface-container-highest text-on-surface border border-outline-variant px-4 py-2.5 rounded shadow-lg flex items-center gap-3 font-code-block text-[12px] uppercase tracking-wider">
          <AlertCircle className="w-4 h-4 text-on-surface-variant" />
          {toast}
        </div>
      </div>
    </>
  );
}
