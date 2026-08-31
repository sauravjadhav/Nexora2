import { Plus, MoveRight, Code, FileText, Waypoints, Edit2, Play, Square, Activity, X, Server, Network } from "lucide-react";
import { motion } from "motion/react";
import { useState, useEffect } from "react";

export function RouterScreen() {
  const [isSimulating, setIsSimulating] = useState(false);
  const [metrics, setMetrics] = useState({ tps: 12, latency: 45, queue: 0 });
  const [editingRule, setEditingRule] = useState<string | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSimulating) {
      interval = setInterval(() => {
        setMetrics(prev => ({
          tps: Math.floor(Math.random() * 50) + 20,
          latency: Math.floor(Math.random() * 100) + 10,
          queue: Math.random() > 0.8 ? Math.floor(Math.random() * 5) + 1 : 0
        }));
      }, 1000);
    } else {
      setMetrics({ tps: 0, latency: 0, queue: 0 });
    }
    return () => clearInterval(interval);
  }, [isSimulating]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex-1 flex justify-center p-4 md:p-8 overflow-y-auto relative"
    >
      <div className="w-full max-w-[var(--spacing-data-max-width)] flex flex-col gap-8 pb-12">
        {/* Page Header & Actions */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-outline-variant">
          <div>
            <h1 className="font-page-title text-[24px] text-primary font-bold">
              Logic Engine / Model Routing
            </h1>
            <p className="font-secondary typ-secondary text-on-surface-variant mt-2">
              Manage automatic task distribution to self-hosted open-weight models.
            </p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setIsSimulating(!isSimulating)}
              className={`px-4 h-[32px] rounded border font-secondary typ-secondary transition-colors cursor-pointer flex items-center gap-2 ${isSimulating ? 'border-error text-error bg-error/10 hover:bg-error/20' : 'border-secondary text-secondary hover:bg-secondary/10'}`}
            >
              {isSimulating ? <Square className="w-4 h-4" fill="currentColor" /> : <Play className="w-4 h-4" fill="currentColor" />}
              {isSimulating ? "Stop Simulation" : "Simulate Traffic"}
            </button>
            <button onClick={() => setEditingRule("new")} className="px-4 h-[32px] rounded bg-primary text-on-primary font-secondary typ-secondary hover:bg-primary/90 transition-colors flex items-center gap-2 cursor-pointer">
              <Plus className="w-4 h-4" />
              Add Rule
            </button>
          </div>
        </div>

        {/* Global Metrics Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded p-4 flex items-center gap-4">
            <div className="bg-surface-container p-3 rounded-full text-on-surface-variant">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-on-surface-variant uppercase tracking-wider font-bold mb-1">Throughput (TPS)</div>
              <div className="font-code-block text-2xl text-on-surface transition-all">{metrics.tps}</div>
            </div>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded p-4 flex items-center gap-4">
            <div className="bg-surface-container p-3 rounded-full text-secondary">
              <Network className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-on-surface-variant uppercase tracking-wider font-bold mb-1">Avg Latency</div>
              <div className="font-code-block text-2xl text-on-surface transition-all">{metrics.latency}<span className="text-sm text-on-surface-variant ml-1">ms</span></div>
            </div>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded p-4 flex items-center gap-4">
            <div className={`p-3 rounded-full ${metrics.queue > 0 ? 'bg-error/20 text-error animate-pulse' : 'bg-surface-container text-tertiary'}`}>
              <Waypoints className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-on-surface-variant uppercase tracking-wider font-bold mb-1">Queue Depth</div>
              <div className="font-code-block text-2xl text-on-surface transition-all">{metrics.queue}</div>
            </div>
          </div>
        </div>

        {/* Decision Process Flowchart */}
        <section className="bg-surface-container-lowest border border-outline-variant rounded p-6">
          <h3 className="font-secondary typ-secondary text-on-surface-variant uppercase tracking-wider mb-6 flex items-center justify-between">
            Decision Process Overview
            {isSimulating && <span className="text-[10px] bg-secondary/20 text-secondary px-2 py-0.5 rounded animate-pulse">ACTIVE TRAFFIC</span>}
          </h3>
          <div className="overflow-x-auto pb-4 -mx-2 px-2">
            <div className="flex items-center justify-between w-full min-w-[600px] font-code-block typ-code-block text-primary relative py-4">
              {/* Flow lines (background) */}
              <div className="absolute top-1/2 left-0 w-full h-px bg-outline-variant -z-0"></div>
              
              {/* Animated Packet */}
              {isSimulating && (
                <motion.div 
                  className="absolute top-1/2 left-0 w-2 h-2 bg-secondary rounded-full -mt-1 z-20"
                  animate={{ left: ['0%', '100%'] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />
              )}

              {/* Node 1 */}
            <div className={`flex flex-col items-center gap-2 z-10 bg-surface-container-lowest p-3 border ${isSimulating ? 'border-secondary shadow-[0_0_15px_rgba(var(--color-secondary-fixed),0.2)]' : 'border-outline-variant'} rounded min-w-[140px] text-center transition-all duration-300`}>
              <MoveRight className={`w-5 h-5 ${isSimulating ? 'text-secondary' : 'text-on-surface-variant'}`} />
              <span className={isSimulating ? 'text-secondary' : ''}>Task Ingest</span>
            </div>
            
            <MoveRight className="w-6 h-6 text-outline-variant z-10 bg-surface-container-lowest px-1" />

            {/* Node 2 */}
            <div className="flex flex-col items-center gap-2 z-10 bg-surface-container-lowest p-3 border border-outline-variant rounded min-w-[140px] text-center">
              <FileText className="w-5 h-5 text-on-surface-variant" />
              <span>Capability Check</span>
            </div>

            <MoveRight className="w-6 h-6 text-outline-variant z-10 bg-surface-container-lowest px-1" />

            {/* Node 3 */}
            <div className="flex flex-col items-center gap-2 z-10 bg-surface-container-lowest p-3 border border-outline-variant rounded min-w-[140px] text-center">
              <div className="w-5 h-5 text-on-surface-variant border border-current rounded-sm flex items-center justify-center">
                <div className="w-2 h-2 border border-current rounded-full"></div>
              </div>
              <span>Resource Check</span>
            </div>

            <MoveRight className="w-6 h-6 text-outline-variant z-10 bg-surface-container-lowest px-1" />

            {/* Node 4 */}
            <div className={`flex flex-col items-center gap-2 z-10 bg-primary p-3 border border-primary rounded min-w-[140px] text-center text-on-primary shadow-sm ${isSimulating ? 'animate-pulse' : ''}`}>
              <Waypoints className="w-5 h-5 text-secondary" />
              <span>Model Selection</span>
            </div>
          </div>
          </div>
        </section>

        {/* Routing Rules List */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-secondary typ-secondary text-on-surface-variant uppercase tracking-wider">
              Active Routing Rules
            </h3>
            <div className="font-micro typ-micro bg-surface-variant text-on-surface-variant px-2 py-1 rounded">
              3 Rules Configured
            </div>
          </div>
          
          <div className="flex flex-col gap-4">
            {/* Rule 1: Coding */}
            <div className={`bg-surface-container-lowest border ${isSimulating && metrics.tps % 3 === 0 ? 'border-secondary bg-secondary/5' : 'border-outline-variant'} rounded p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-surface-container-low transition-all duration-300 group`}>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Code className="w-[18px] h-[18px] text-on-surface-variant" />
                  <span className="font-secondary typ-secondary font-bold text-primary">Coding Task</span>
                </div>
                <div className="font-code-block typ-code-block text-on-surface-variant bg-background border border-outline-variant p-2 rounded inline-block">
                  intent == 'generate_code' || intent == 'debug'
                </div>
              </div>
              
              <div className="hidden md:flex items-center justify-center px-4">
                <MoveRight className={`w-6 h-6 transition-colors ${isSimulating && metrics.tps % 3 === 0 ? 'text-secondary' : 'text-outline-variant group-hover:text-primary'}`} />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-secondary typ-secondary font-bold text-primary">Llama 3 70B</span>
                  <span className="font-micro typ-micro bg-secondary/10 text-secondary border border-secondary/20 px-2 py-0.5 rounded uppercase flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>
                    Local / Active
                  </span>
                </div>
                <div>
                  <div className="flex justify-between font-micro typ-micro text-on-surface-variant mb-1">
                    <span>Current Load (VRAM)</span>
                    <span>{isSimulating ? Math.min(100, 82 + (metrics.tps % 10)) : 82}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-variant rounded overflow-hidden">
                    <div className="h-full bg-on-tertiary-container transition-all duration-500" style={{ width: `${isSimulating ? Math.min(100, 82 + (metrics.tps % 10)) : 82}%` }}></div>
                  </div>
                </div>
              </div>
              
              <div className="md:ml-4 flex gap-2">
                <button onClick={() => setEditingRule("coding")} className="p-2 text-on-surface-variant hover:text-primary transition-colors border border-transparent hover:border-outline-variant rounded cursor-pointer">
                  <Edit2 className="w-[18px] h-[18px]" />
                </button>
              </div>
            </div>

            {/* Rule 2: Document Summary */}
            <div className={`bg-surface-container-lowest border ${isSimulating && metrics.tps % 3 === 1 ? 'border-secondary bg-secondary/5' : 'border-outline-variant'} rounded p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-surface-container-low transition-all duration-300 group`}>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="w-[18px] h-[18px] text-on-surface-variant" />
                  <span className="font-secondary typ-secondary font-bold text-primary">Document Summary</span>
                </div>
                <div className="font-code-block typ-code-block text-on-surface-variant bg-background border border-outline-variant p-2 rounded inline-block">
                  intent == 'summarize' && tokens &lt; 8000
                </div>
              </div>
              
              <div className="hidden md:flex items-center justify-center px-4">
                <MoveRight className={`w-6 h-6 transition-colors ${isSimulating && metrics.tps % 3 === 1 ? 'text-secondary' : 'text-outline-variant group-hover:text-primary'}`} />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-secondary typ-secondary font-bold text-primary">Mistral 7B Instruct</span>
                  <span className="font-micro typ-micro bg-secondary/10 text-secondary border border-secondary/20 px-2 py-0.5 rounded uppercase flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>
                    Local / Active
                  </span>
                </div>
                <div>
                  <div className="flex justify-between font-micro typ-micro text-on-surface-variant mb-1">
                    <span>Current Load (VRAM)</span>
                    <span>{isSimulating ? Math.min(100, 35 + (metrics.latency % 15)) : 35}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-variant rounded overflow-hidden">
                    <div className="h-full bg-secondary transition-all duration-500" style={{ width: `${isSimulating ? Math.min(100, 35 + (metrics.latency % 15)) : 35}%` }}></div>
                  </div>
                </div>
              </div>
              
              <div className="md:ml-4 flex gap-2">
                <button onClick={() => setEditingRule("docs")} className="p-2 text-on-surface-variant hover:text-primary transition-colors border border-transparent hover:border-outline-variant rounded cursor-pointer">
                  <Edit2 className="w-[18px] h-[18px]" />
                </button>
              </div>
            </div>

            {/* Rule 3: Fallback */}
            <div className={`bg-surface-container-lowest border ${isSimulating && metrics.tps % 3 === 2 ? 'border-secondary bg-secondary/5' : 'border-outline-variant'} rounded p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-surface-container-low transition-all duration-300 group`}>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Waypoints className="w-[18px] h-[18px] text-on-surface-variant" />
                  <span className="font-secondary typ-secondary font-bold text-primary">Global Fallback</span>
                </div>
                <div className="font-code-block typ-code-block text-on-surface-variant bg-background border border-outline-variant p-2 rounded inline-block">
                  default == true
                </div>
              </div>
              
              <div className="hidden md:flex items-center justify-center px-4">
                <MoveRight className={`w-6 h-6 transition-colors ${isSimulating && metrics.tps % 3 === 2 ? 'text-secondary' : 'text-outline-variant group-hover:text-primary'}`} />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-secondary typ-secondary font-bold text-primary">Mixtral 8x7B</span>
                  <span className="font-micro typ-micro bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded uppercase flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    Idle / Standby
                  </span>
                </div>
                <div>
                  <div className="flex justify-between font-micro typ-micro text-on-surface-variant mb-1">
                    <span>Current Load (VRAM)</span>
                    <span>{isSimulating && metrics.tps > 40 ? '12%' : '0%'}</span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-variant rounded overflow-hidden">
                    <div className="h-full bg-primary transition-all duration-500" style={{ width: isSimulating && metrics.tps > 40 ? '12%' : '0%' }}></div>
                  </div>
                </div>
              </div>
              
              <div className="md:ml-4 flex gap-2">
                <button onClick={() => setEditingRule("fallback")} className="p-2 text-on-surface-variant hover:text-primary transition-colors border border-transparent hover:border-outline-variant rounded cursor-pointer">
                  <Edit2 className="w-[18px] h-[18px]" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Edit Rule Modal */}
      {editingRule && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-surface-container border border-outline-variant rounded w-full max-w-2xl max-h-[90vh] shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-4 border-b border-outline-variant bg-surface-container-low">
              <h2 className="font-code-block font-bold text-on-surface flex items-center gap-2">
                <Edit2 className="w-5 h-5 text-on-surface-variant" />
                {editingRule === 'new' ? 'CREATE ROUTING RULE' : 'MODIFY ROUTING RULE'}
              </h2>
              <button onClick={() => setEditingRule(null)} className="text-on-surface-variant hover:text-error transition-colors p-1 rounded-full hover:bg-surface-container-high cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 flex flex-col gap-5 max-h-[70vh] overflow-y-auto">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-code-block font-bold text-on-surface-variant">RULE NAME</label>
                <input 
                  type="text" 
                  defaultValue={editingRule === 'coding' ? 'Coding Task' : editingRule === 'docs' ? 'Document Summary' : editingRule === 'fallback' ? 'Global Fallback' : ''}
                  placeholder="e.g. Finance Processing"
                  className="bg-surface-container-lowest border border-outline-variant rounded px-3 py-2 text-sm text-on-surface outline-none focus:border-primary-fixed-dim transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-code-block font-bold text-on-surface-variant">CONDITION LOGIC (AST EXPRESSION)</label>
                <textarea 
                  defaultValue={editingRule === 'coding' ? "intent == 'generate_code' || intent == 'debug'" : editingRule === 'docs' ? "intent == 'summarize' && tokens < 8000" : editingRule === 'fallback' ? "default == true" : ""}
                  placeholder="intent == 'financial' && priority == 'high'"
                  rows={3}
                  className="bg-[#0D1117] border border-outline-variant rounded p-3 text-sm font-code-block text-secondary outline-none focus:border-secondary transition-colors resize-none"
                />
                <div className="text-[10px] text-on-surface-variant mt-1">Accepts standard AST boolean expressions. Variables available: <code className="bg-surface-container px-1 py-0.5 rounded">intent</code>, <code className="bg-surface-container px-1 py-0.5 rounded">tokens</code>, <code className="bg-surface-container px-1 py-0.5 rounded">user_clearance</code></div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-code-block font-bold text-on-surface-variant flex items-center gap-2">
                  <Server className="w-3.5 h-3.5" /> PRIMARY TARGET MODEL
                </label>
                <select 
                  defaultValue={editingRule === 'coding' ? 'llama' : editingRule === 'docs' ? 'mistral' : editingRule === 'fallback' ? 'mixtral' : ''}
                  className="bg-surface-container-lowest border border-outline-variant rounded px-3 py-2 text-sm text-on-surface outline-none focus:border-primary-fixed-dim transition-colors cursor-pointer appearance-none"
                >
                  <option value="" disabled>Select a model...</option>
                  <option value="llama">Llama 3 70B (Local)</option>
                  <option value="mistral">Mistral 7B Instruct (Local)</option>
                  <option value="mixtral">Mixtral 8x7B (Local/Standby)</option>
                  <option value="external">External API (RESTRICTED)</option>
                </select>
              </div>
            </div>

            <div className="p-4 border-t border-outline-variant bg-surface-container-low flex justify-between items-center">
              {editingRule !== 'new' ? (
                <button className="text-error text-sm font-code-block font-bold px-3 py-1.5 hover:bg-error/10 rounded transition-colors cursor-pointer">
                  DELETE RULE
                </button>
              ) : <div></div>}
              <div className="flex gap-3">
                <button onClick={() => setEditingRule(null)} className="text-on-surface-variant text-sm font-code-block font-bold px-4 py-2 hover:bg-surface-container rounded transition-colors cursor-pointer">
                  CANCEL
                </button>
                <button onClick={() => setEditingRule(null)} className="bg-primary text-on-primary text-sm font-code-block font-bold px-4 py-2 rounded hover:bg-primary/90 transition-colors cursor-pointer">
                  SAVE & COMPILE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}

