import { Cpu, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export function AuditScreen() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex-1 overflow-y-auto w-full flex justify-center p-4 md:p-8"
    >
      <div className="mx-auto max-w-[var(--spacing-data-max-width)] w-full space-y-8 pb-12">
        {/* Page Header */}
        <div className="space-y-2 border-b border-outline-variant pb-6">
          <h2 className="font-page-title text-[24px] font-bold text-on-surface">
            System Audit / Sovereignty Proof
          </h2>
          <p className="font-secondary typ-secondary text-on-surface-variant max-w-2xl">
            Real-time immutable log of all internal workbench operations. This feed verifies strict
            air-gapped compliance and local sandbox execution for all running models and data queries.
          </p>
        </div>

        {/* Bento Grid: Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Network Monitor Widget */}
          <div className="md:col-span-2 bg-surface-container-lowest border border-outline-variant rounded p-4 sm:p-6 relative overflow-hidden flex flex-col justify-between min-h-[160px]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary opacity-5 blur-[50px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
            <div className="flex justify-between items-start z-10 relative">
              <div>
                <h3 className="font-secondary typ-secondary text-on-surface-variant uppercase tracking-wider">
                  Network Monitor
                </h3>
                <div className="mt-2 flex items-end gap-2">
                  <span className="font-code-block text-[40px] font-bold leading-none text-primary tracking-tight">
                    0.0<span className="text-[20px] text-on-surface-variant font-normal ml-1">kb/s</span>
                  </span>
                </div>
                <p className="font-secondary typ-secondary text-on-surface-variant mt-1">
                  Outbound / External Traffic
                </p>
              </div>
              <div className="flex items-center gap-2 bg-surface-bright border border-secondary px-3 py-1.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                <span className="font-micro typ-micro text-secondary uppercase tracking-widest">
                  Air-Gapped Verified
                </span>
              </div>
            </div>
            <div className="w-full h-1 bg-surface-variant mt-6 rounded-full overflow-hidden">
              <div className="h-full bg-secondary w-full"></div>
            </div>
          </div>

          {/* Secondary Stat */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded p-4 sm:p-6 flex flex-col justify-between min-h-[160px]">
            <div>
              <h3 className="font-secondary typ-secondary text-on-surface-variant uppercase tracking-wider">
                Local Execution
              </h3>
              <div className="mt-2 text-primary">
                <span className="font-code-block text-[32px] font-bold leading-none">100%</span>
              </div>
            </div>
            <div className="mt-auto">
              <div className="flex items-center gap-2 text-on-surface-variant">
                <Cpu className="w-4 h-4" />
                <span className="font-micro typ-micro uppercase tracking-wider">Internal CPU/GPU via API</span>
              </div>
            </div>
          </div>
        </div>

        {/* Audit Log Feed */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded shadow-sm flex flex-col overflow-hidden">
          <div className="overflow-x-auto">
            <div className="min-w-[700px]">
              {/* Table Header */}
              <div className="bg-surface border-b border-outline-variant px-6 py-3 flex items-center font-micro typ-micro text-on-surface-variant uppercase tracking-widest select-none">
                <div className="w-[180px]">Timestamp (UTC)</div>
                <div className="w-[160px]">Action</div>
                <div className="flex-1">Source / Destination path</div>
                <div className="w-[140px] text-right">Network Status</div>
              </div>

              {/* Log Rows Container */}
              <div className="bg-background font-code-block typ-code-block text-on-surface divide-y divide-outline-variant/30" style={{ lineHeight: 1.7 }}>
                {[
                  { time: "[14:32:01.442]", action: "MODEL_LOAD", path: "local://var/svrn/models/llama-3-8b.gguf" },
                  { time: "[14:32:02.118]", action: "MEM_ALLOC", path: "sys.gpu.0::alloc(14024MB)" },
                  { time: "[14:32:05.003]", action: "FILE_READ", path: "local://workspace/data/q3_financial_report.csv" },
                  { time: "[14:32:05.150]", action: "CODE_EXEC", path: "sandbox://env.python3::pandas.read_csv()" },
                  { time: "[14:32:07.892]", action: "INFERENCE_START", path: "local://engine.llm::generate(prompt_len=412)", active: true },
                  { time: "[14:32:12.401]", action: "INFERENCE_END", path: "local://engine.llm::yield(tokens=840, t/s=24.5)" },
                  { time: "[14:32:12.455]", action: "UI_RENDER", path: "local://client.dom::update_chat_stream()" },
                ].map((log, i) => (
                  <div 
                    key={i} 
                    className={`flex items-center px-6 py-2.5 hover:bg-surface-container transition-colors group cursor-default ${log.active ? 'bg-secondary/5' : ''}`}
                  >
                    <div className="w-[180px] text-on-surface-variant group-hover:text-primary transition-colors flex items-center gap-2">
                      {log.active && <span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed animate-pulse"></span>}
                      <span className={log.active ? "text-secondary" : ""}>{log.time}</span>
                    </div>
                    <div className="w-[160px]">
                      <span className="bg-surface-container-high px-2 py-0.5 rounded text-primary">
                        {log.action}
                      </span>
                    </div>
                    <div className="flex-1 text-on-surface-variant truncate pr-4">
                      {log.path}
                    </div>
                    <div className="w-[140px] flex items-center justify-end gap-1.5 text-secondary">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Internal-Only
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Table Footer / Pagination */}
          <div className="bg-surface border-t border-outline-variant px-6 py-3 flex items-center justify-between font-secondary typ-secondary text-on-surface-variant">
            <div>Showing latest 7 localized events</div>
            <div className="flex gap-2">
              <button className="px-3 py-1 border border-outline-variant rounded hover:bg-surface-variant transition-colors disabled:opacity-50 cursor-pointer">
                Prev
              </button>
              <button className="px-3 py-1 border border-outline-variant rounded hover:bg-surface-variant transition-colors cursor-pointer">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
