import { Cpu, Database, ShieldCheck, Network, Thermometer, Zap, AlertTriangle, X, Play, Square, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useState, useEffect } from "react";

export function SovereigntyScreen() {
  const [isSimulating, setIsSimulating] = useState(true);
  const [metrics, setMetrics] = useState({ vram: 64, tflops: 72, temp: 45, power: 850 });
  const [isAuditRunning, setIsAuditRunning] = useState(false);
  const [auditLog, setAuditLog] = useState<string[]>([]);
  const [isManageModalOpen, setIsManageModalOpen] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSimulating) {
      interval = setInterval(() => {
        setMetrics({
          vram: 64 + Math.floor(Math.random() * 5 - 2), // 62-66
          tflops: 72 + Math.floor(Math.random() * 10 - 5), // 67-77
          temp: 45 + Math.floor(Math.random() * 4 - 2), // 43-47
          power: 850 + Math.floor(Math.random() * 40 - 20),
        });
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isSimulating]);

  const runAudit = () => {
    setIsAuditRunning(true);
    setAuditLog(["Initializing air-gap integrity check..."]);
    
    setTimeout(() => setAuditLog(prev => [...prev, "Verifying physical network disconnects [ETH0: DOWN]"]), 1000);
    setTimeout(() => setAuditLog(prev => [...prev, "Scanning for unauthorized outbound sockets..."]), 2000);
    setTimeout(() => setAuditLog(prev => [...prev, "Validating encrypted memory enclaves (SGX)..."]), 3500);
    setTimeout(() => {
      setAuditLog(prev => [...prev, "AUDIT COMPLETE: ZERO EXTERNAL CALLS DETECTED."]);
      setIsAuditRunning(false);
    }, 5000);
  };
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex-1 flex justify-center p-4 md:p-8 lg:py-12 overflow-y-auto"
    >
      <div className="w-full max-w-[900px] flex flex-col gap-8 pb-12">
        {/* Dashboard Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-outline-variant pb-6">
          <div>
            <h2 className="text-[24px] font-semibold text-primary mb-1">Hardware Sovereignty</h2>
            <p className="font-secondary typ-secondary text-on-surface-variant">
              Real-time local resource allocation and security status.
            </p>
          </div>
          <div className="flex gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-container-highest text-primary font-micro typ-micro uppercase border border-outline-variant">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              Air-Gap Active
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-container-highest text-primary font-micro typ-micro uppercase border border-outline-variant">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              Local Mode
            </span>
          </div>
        </div>

        {/* Bento Grid Top Row (Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* GPU Compute Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col hover:border-primary transition-all duration-300 group relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-primary font-secondary typ-secondary font-bold">
                <Cpu className="w-5 h-5" />
                GPU Compute
              </div>
              <button 
                onClick={() => setIsSimulating(!isSimulating)}
                className={`flex items-center gap-1 font-micro typ-micro px-2 py-0.5 rounded transition-colors cursor-pointer border ${isSimulating ? 'bg-error/10 text-error border-error/20 hover:bg-error/20' : 'bg-primary-fixed/20 text-on-primary-fixed border-primary-fixed/30 hover:bg-primary-fixed/30'}`}
              >
                {isSimulating ? <Square className="w-3 h-3" fill="currentColor" /> : <Play className="w-3 h-3" fill="currentColor" />}
                {isSimulating ? "PAUSE" : "RESUME"}
              </button>
            </div>
            <div className="flex-1">
              <div className="mb-4">
                <div className="flex justify-between font-secondary typ-secondary mb-1 text-on-surface-variant">
                  <span>VRAM Allocation</span>
                  <span className="text-secondary font-bold transition-all">{metrics.vram} / 160 GB</span>
                </div>
                <div className="h-2 w-full bg-surface-container rounded overflow-hidden">
                  <div className="h-full bg-primary rounded transition-all duration-1000" style={{ width: `${(metrics.vram / 160) * 100}%` }}></div>
                </div>
              </div>
              <div className="mb-4">
                <div className="flex justify-between font-secondary typ-secondary mb-1 text-on-surface-variant">
                  <span>TFLOPS Utilization</span>
                  <span className="text-secondary font-bold transition-all">{metrics.tflops}%</span>
                </div>
                <div className="h-2 w-full bg-surface-container rounded overflow-hidden">
                  <div className="h-full bg-tertiary-fixed-dim rounded transition-all duration-1000" style={{ width: `${metrics.tflops}%` }}></div>
                </div>
              </div>
              <div className="flex justify-between border-t border-outline-variant pt-3 mt-2">
                <div className="flex items-center gap-1.5 text-xs font-code-block text-on-surface-variant">
                  <Thermometer className="w-3.5 h-3.5" />
                  <span className={`transition-colors ${metrics.temp > 48 ? 'text-error' : ''}`}>{metrics.temp}°C</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-code-block text-on-surface-variant">
                  <Zap className="w-3.5 h-3.5" />
                  <span>{metrics.power} W</span>
                </div>
              </div>
            </div>
          </div>

          {/* Storage Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col hover:border-primary transition-colors relative overflow-hidden group">
            {isSimulating && (
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            )}
            <div className="flex items-center justify-between mb-6 relative z-10">
              <div className="flex items-center gap-2 text-primary font-secondary typ-secondary font-bold">
                <Database className="w-5 h-5" />
                Local Knowledge
              </div>
              <span className="font-micro typ-micro bg-surface-container-high text-on-surface-variant px-2 py-0.5 rounded border border-outline-variant flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${isSimulating ? 'bg-primary animate-pulse' : 'bg-outline-variant'}`}></span>
                NVMe SSD
              </span>
            </div>
            <div className="flex-1 flex flex-col justify-end relative z-10">
              <div className="text-[32px] font-semibold text-primary mb-1 flex items-baseline gap-1">
                4.2 <span className="text-base text-on-surface-variant font-normal">TB</span>
              </div>
              <p className="font-secondary typ-secondary text-on-surface-variant mb-4 flex items-center justify-between">
                <span>Total Vector DB Size</span>
                {isSimulating && <span className="text-[10px] text-on-surface-variant font-code-block">+24MB/s</span>}
              </p>
              <div className="flex gap-2">
                <div className="h-1.5 flex-1 bg-primary rounded"></div>
                <div className="h-1.5 flex-1 bg-surface-container rounded"></div>
                <div className="h-1.5 flex-1 bg-surface-container rounded"></div>
              </div>
            </div>
          </div>

          {/* Security Status Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col hover:border-primary transition-colors">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-primary font-secondary typ-secondary font-bold">
                <ShieldCheck className="w-5 h-5" />
                Security Integrity
              </div>
            </div>
            
            {!isAuditRunning && auditLog.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center mb-4 relative">
                  <div className="absolute inset-0 rounded-full border border-secondary animate-ping opacity-20"></div>
                  <ShieldCheck className="w-8 h-8 text-on-secondary-container" />
                </div>
                <div className="font-secondary typ-secondary text-on-secondary-container font-semibold">
                  Air-Gap Verification: ACTIVE
                </div>
                <div className="font-micro typ-micro text-outline mt-2 mb-4">
                  Zero external network calls detected.
                </div>
                <button 
                  onClick={runAudit}
                  className="font-code-block text-[10px] uppercase font-bold bg-surface-container hover:bg-surface-container-high px-4 py-2 rounded text-on-surface-variant transition-colors"
                >
                  RUN DEEP AUDIT
                </button>
              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-between">
                <div className="bg-[#0D1117] rounded flex-1 p-3 font-code-block text-[10px] text-on-surface-variant overflow-y-auto flex flex-col gap-1 border border-outline-variant">
                  {auditLog.map((log, i) => (
                    <div key={i} className={`${log.includes('COMPLETE') ? 'text-secondary font-bold' : log.includes('ERROR') ? 'text-error' : ''}`}>
                      {">"} {log}
                    </div>
                  ))}
                  {isAuditRunning && <div className="animate-pulse">_</div>}
                </div>
                <div className="mt-3 flex justify-end">
                  {!isAuditRunning && (
                    <button 
                      onClick={() => setAuditLog([])}
                      className="font-code-block text-[10px] uppercase font-bold text-on-surface-variant hover:text-on-surface transition-colors"
                    >
                      Clear Log
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Resource Orchestration Full Width */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 text-primary font-secondary typ-secondary font-bold">
              <Network className="w-5 h-5" />
              Resource Orchestration
            </div>
            <button 
              onClick={() => setIsManageModalOpen(true)}
              className="font-secondary typ-secondary text-primary border border-primary px-3 py-1.5 rounded hover:bg-surface-container-low transition-colors cursor-pointer flex items-center gap-2"
            >
              Manage Allocation
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant font-micro typ-micro text-on-surface-variant uppercase">
                  <th className="whitespace-nowrap py-3 px-4 font-semibold">Model Instance</th>
                  <th className="whitespace-nowrap py-3 px-4 font-semibold">Hardware Target</th>
                  <th className="whitespace-nowrap py-3 px-4 font-semibold">VRAM Reservation</th>
                  <th className="whitespace-nowrap py-3 px-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="font-code-block typ-code-block text-on-background">
                <tr className="border-b border-outline-variant hover:bg-surface-container-low transition-colors">
                  <td className="whitespace-nowrap py-4 px-4 font-medium text-primary">llama-3-70b-instruct-q4</td>
                  <td className="whitespace-nowrap py-4 px-4">GPU 0, 1 (NVLink)</td>
                  <td className="whitespace-nowrap py-4 px-4">42 GB</td>
                  <td className="whitespace-nowrap py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 text-secondary">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      Active
                    </span>
                  </td>
                </tr>
                <tr className="border-b border-outline-variant hover:bg-surface-container-low transition-colors">
                  <td className="whitespace-nowrap py-4 px-4 font-medium text-primary">nomic-embed-text-v1.5</td>
                  <td className="whitespace-nowrap py-4 px-4">GPU 2</td>
                  <td className="whitespace-nowrap py-4 px-4">4 GB</td>
                  <td className="whitespace-nowrap py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 text-secondary">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      Active
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low transition-colors">
                  <td className="whitespace-nowrap py-4 px-4 font-medium text-primary">whisper-large-v3</td>
                  <td className="whitespace-nowrap py-4 px-4">GPU 3</td>
                  <td className="whitespace-nowrap py-4 px-4">10 GB</td>
                  <td className="whitespace-nowrap py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 text-outline">
                      <span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
                      Idle
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Manage Allocation Modal */}
      {isManageModalOpen && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-surface-container border border-outline-variant rounded w-full max-w-2xl max-h-[90vh] shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-4 border-b border-outline-variant bg-surface-container-low">
              <h2 className="font-code-block font-bold text-on-surface flex items-center gap-2">
                <Network className="w-5 h-5 text-on-surface-variant" />
                ORCHESTRATOR CONFIG
              </h2>
              <button onClick={() => setIsManageModalOpen(false)} className="text-on-surface-variant hover:text-error transition-colors p-1 rounded-full hover:bg-surface-container-high cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 flex flex-col gap-6 overflow-y-auto max-h-[60vh] sm:max-h-[70vh]">
              <div className="bg-error/10 border border-error/20 p-4 rounded text-sm text-error font-code-block flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <div>
                  <strong>WARNING:</strong> Reallocating active instances will cause a momentary VRAM flush. Models currently in generation will drop contexts.
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center bg-surface-container-lowest p-3 border border-outline-variant rounded">
                  <div className="font-code-block text-sm text-on-surface">llama-3-70b-instruct-q4</div>
                  <div className="flex items-center gap-3">
                    <select className="bg-surface-container border border-outline-variant text-xs font-code-block rounded px-2 py-1 text-on-surface outline-none cursor-pointer">
                      <option>GPU 0, 1 (NVLink)</option>
                      <option>GPU 0 (OOM Warning)</option>
                      <option>CPU (Extremely Slow)</option>
                    </select>
                    <button className="text-error font-code-block text-xs uppercase hover:bg-error/10 px-2 py-1 rounded transition-colors">Kill</button>
                  </div>
                </div>

                <div className="flex justify-between items-center bg-surface-container-lowest p-3 border border-outline-variant rounded">
                  <div className="font-code-block text-sm text-on-surface">nomic-embed-text-v1.5</div>
                  <div className="flex items-center gap-3">
                    <select className="bg-surface-container border border-outline-variant text-xs font-code-block rounded px-2 py-1 text-on-surface outline-none cursor-pointer">
                      <option>GPU 2</option>
                      <option>GPU 3</option>
                    </select>
                    <button className="text-error font-code-block text-xs uppercase hover:bg-error/10 px-2 py-1 rounded transition-colors">Kill</button>
                  </div>
                </div>
                
                <div className="border border-dashed border-outline-variant rounded p-4 flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-colors cursor-pointer bg-surface-container-lowest/50 hover:bg-surface-container-lowest">
                  <span className="font-code-block text-xs font-bold tracking-wider">+ MOUNT NEW MODEL WEIGHTS</span>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-outline-variant bg-surface-container-low flex justify-end gap-3">
              <button onClick={() => setIsManageModalOpen(false)} className="text-on-surface-variant text-sm font-code-block font-bold px-4 py-2 hover:bg-surface-container rounded transition-colors cursor-pointer">
                CANCEL
              </button>
              <button onClick={() => setIsManageModalOpen(false)} className="bg-primary text-on-primary text-sm font-code-block font-bold px-4 py-2 rounded hover:bg-primary/90 transition-colors cursor-pointer flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin hidden" /> APPLY & RE-MOUNT
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
