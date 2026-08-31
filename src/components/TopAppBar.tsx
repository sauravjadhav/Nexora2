import { Bell, UserCircle, History, Moon, Sun, Menu, AlertCircle, Shield, LogOut, FileText, CheckCircle2 } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

export function TopAppBar({ onMenuClick }: { onMenuClick?: () => void }) {
  const [isDark, setIsDark] = useState(false);
  const location = useLocation();
  const [toast, setToast] = useState("");
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isAlertsOpen, setIsAlertsOpen] = useState(false);

  // Close dropdowns when clicking outside (simplified for prototype)
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.dropdown-container')) {
        setIsProfileOpen(false);
        setIsAlertsOpen(false);
      }
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains("dark") || 
      (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    if (isDarkMode) {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  return (
    <>
      <header className="bg-background/90 backdrop-blur-sm border-b border-outline-variant flex justify-between items-center h-16 px-4 md:px-8 fixed top-0 right-0 w-full lg:w-[calc(100%-var(--spacing-sidebar-width))] z-30 transition-all">
        <div className="flex items-center gap-4">
          {onMenuClick && (
            <button 
              onClick={onMenuClick}
              className="lg:hidden text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center rounded-full hover:bg-surface-container w-9 h-9"
            >
              <Menu className="w-5 h-5" strokeWidth={2} />
            </button>
          )}
          <div className="font-page-title typ-page-title font-semibold text-primary truncate">
            <span className="hidden sm:inline">Sovereign AI Workbench</span>
            <span className="sm:hidden">SVRN_AI</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 sm:gap-4 dropdown-container relative">
          {/* Telemetry Widget */}
          <div className="hidden xl:flex items-center gap-3 px-3 py-1.5 bg-surface-container-low border border-outline-variant rounded font-code-block typ-code-block text-[11px] font-semibold tracking-wide mr-2 shadow-sm">
            <div className="flex items-center gap-2 text-secondary">
              <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
              <span>LOCAL: 0 Bytes Outbound</span>
            </div>
            <div className="w-px h-3 bg-outline-variant"></div>
            <div className="flex items-center gap-2 text-on-surface-variant">
              <span>VRAM: 6.2/12GB</span>
              <div className="w-12 h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-primary-fixed-dim w-[51%]"></div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <button onClick={toggleDarkMode} className="text-on-surface-variant hover:text-primary transition-colors w-9 h-9 flex items-center justify-center rounded-full hover:bg-surface-container active:scale-95 cursor-pointer">
              {isDark ? <Sun className="w-5 h-5" strokeWidth={2} /> : <Moon className="w-5 h-5" strokeWidth={2} />}
            </button>
            <Link to="/history" className={`hidden sm:flex transition-colors w-9 h-9 items-center justify-center rounded-full hover:bg-surface-container active:scale-95 cursor-pointer ${location.pathname === '/history' ? 'text-primary bg-surface-container' : 'text-on-surface-variant hover:text-primary'}`} title="View Session Archive">
              <History className="w-5 h-5" strokeWidth={2} />
            </Link>
            
            {/* Alerts Dropdown Trigger */}
            <div className="relative">
              <button 
                onClick={(e) => { e.stopPropagation(); setIsAlertsOpen(!isAlertsOpen); setIsProfileOpen(false); }} 
                className={`text-on-surface-variant hover:text-primary transition-colors w-9 h-9 flex items-center justify-center rounded-full hover:bg-surface-container active:scale-95 cursor-pointer ${isAlertsOpen ? 'bg-surface-container' : ''}`}
              >
                <Bell className="w-5 h-5" strokeWidth={2} />
                <div className="absolute top-1.5 right-2 w-2 h-2 bg-error rounded-full border-2 border-background"></div>
              </button>
              
              {/* Alerts Dropdown Panel */}
              {isAlertsOpen && (
                <div className="absolute top-12 right-0 w-72 sm:w-80 bg-surface-container-lowest border border-outline-variant shadow-xl rounded overflow-hidden z-50 animate-in slide-in-from-top-2 zoom-in-95 fade-in duration-200">
                  <div className="p-3 border-b border-outline-variant bg-surface-container-low flex justify-between items-center">
                    <span className="font-code-block text-[11px] uppercase text-on-surface-variant font-bold tracking-wider">System Alerts</span>
                    <span className="text-[10px] bg-error/10 text-error px-1.5 py-0.5 rounded font-code-block">1 Critical</span>
                  </div>
                  <div className="flex flex-col max-h-64 overflow-y-auto">
                    <div className="p-3 border-b border-outline-variant hover:bg-surface-container-low cursor-pointer transition-colors flex gap-3 items-start">
                      <AlertCircle className="w-4 h-4 text-error shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-semibold text-on-surface">Memory Pressure Warning</div>
                        <div className="text-xs text-on-surface-variant mt-0.5">VRAM allocation exceeded 50% threshold on node 01.</div>
                        <div className="text-[10px] font-code-block text-outline mt-1">2m ago</div>
                      </div>
                    </div>
                    <div className="p-3 hover:bg-surface-container-low cursor-pointer transition-colors flex gap-3 items-start">
                      <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-semibold text-on-surface">Routine Sandbox Cycle</div>
                        <div className="text-xs text-on-surface-variant mt-0.5">Automated deep-freeze completed with 0 errors.</div>
                        <div className="text-[10px] font-code-block text-outline mt-1">1h ago</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-2 border-t border-outline-variant bg-surface-container-low">
                    <button className="w-full text-center text-xs font-code-block text-on-surface-variant hover:text-primary py-1 cursor-pointer">
                      Acknowledge All
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="hidden sm:block w-px h-6 bg-outline-variant mx-1"></div>
            
            {/* Profile Dropdown Trigger */}
            <div className="relative">
              <button 
                onClick={(e) => { e.stopPropagation(); setIsProfileOpen(!isProfileOpen); setIsAlertsOpen(false); }} 
                className={`text-on-surface-variant hover:text-primary transition-colors w-9 h-9 flex items-center justify-center rounded-full hover:bg-surface-container active:scale-95 cursor-pointer ${isProfileOpen ? 'bg-surface-container' : ''}`}
              >
                <UserCircle className="w-6 h-6" strokeWidth={1.5} />
              </button>

              {/* Profile Dropdown Panel */}
              {isProfileOpen && (
                <div className="absolute top-12 right-0 w-60 sm:w-64 bg-surface-container-lowest border border-outline-variant shadow-xl rounded overflow-hidden z-50 animate-in slide-in-from-top-2 zoom-in-95 fade-in duration-200">
                  <div className="p-4 border-b border-outline-variant bg-surface-container-low">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed font-bold text-lg">
                        S
                      </div>
                      <div>
                        <div className="font-bold text-on-surface text-sm">Saurav Jadhav</div>
                        <div className="text-[11px] font-code-block text-secondary flex items-center gap-1 mt-0.5">
                          <Shield className="w-3 h-3" />
                          Clearance: Level 5
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-2 flex flex-col gap-1">
                    <button className="flex items-center gap-2 px-3 py-2 text-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container rounded transition-colors w-full text-left cursor-pointer">
                      <FileText className="w-4 h-4" />
                      View Audit Logs
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 text-sm text-error hover:bg-error/10 rounded transition-colors w-full text-left cursor-pointer">
                      <LogOut className="w-4 h-4" />
                      Terminate Session
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
      
      {/* Global Toast Overlay */}
      <div className={`fixed top-20 right-4 md:right-8 z-[100] transition-all duration-300 pointer-events-none ${toast ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
        <div className="bg-surface-container-highest text-on-surface border border-outline-variant px-4 py-2.5 rounded shadow-lg flex items-center gap-3 font-code-block text-[12px] uppercase tracking-wider">
          <AlertCircle className="w-4 h-4 text-on-surface-variant" />
          {toast}
        </div>
      </div>
    </>
  );
}
