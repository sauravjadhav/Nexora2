import { Paperclip, Sigma, Send, Bot, Network, CheckCircle2, Loader2, Folder, X, FileText, Download, Code2, BarChart2, Plus, Mic, Sparkles } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "motion/react";
import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { MOCK_SESSIONS } from "../lib/mockSessions";

const mockChartData = [
  { name: "North America", projected: 24.5, actual: 21.2 },
  { name: "EMEA", projected: 18.0, actual: 18.5 },
  { name: "APAC", projected: 15.2, actual: 12.1 },
  { name: "LATAM", projected: 8.5, actual: 9.0 }
];

export function ChatScreen() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const sessionId = searchParams.get("id");
  const isNewSession = sessionId === "new" || (!sessionId && searchParams.has("new"));
  
  const currentSession = isNewSession 
    ? { id: "new", title: "New Session", files: [], userMessage: "", agentPlan: "" } 
    : (MOCK_SESSIONS.find(s => s.id === sessionId) || MOCK_SESSIONS[0]);

  const [step3State, setStep3State] = useState<"hitl" | "generating" | "finished" | "rejected">("hitl");
  const [tags, setTags] = useState<string[]>(isNewSession ? [] : currentSession.files);
  const [inputValue, setInputValue] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [isDownloaded, setIsDownloaded] = useState(false);
  const [userMessages, setUserMessages] = useState<string[]>([]);
  const [isArtifactOpen, setIsArtifactOpen] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setTags(isNewSession ? [] : currentSession.files);
    setStep3State("hitl");
    setUserMessages([]);
    setIsArtifactOpen(false);
  }, [sessionId, isNewSession]);

  const handleApprove = () => {
    setStep3State("generating");
    setTimeout(() => {
      setStep3State("finished");
    }, 2000);
  };

  const handleReject = () => {
    setStep3State("rejected");
    setTimeout(() => {
      setStep3State("hitl");
    }, 2000);
  };

  const handleSend = () => {
    if (inputValue.trim()) {
      setUserMessages([...userMessages, inputValue]);
      setInputValue("");
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      setIsDownloaded(true);
      setTimeout(() => setIsDownloaded(false), 3000);
    }, 1500);
  };

  const handleAttach = () => {
    const mockFiles = ["Audit_Report.pdf", "Thermal_Log_77.csv", "Floor_Plan.dwg", "Engine_Specs.json"];
    const randomFile = mockFiles[Math.floor(Math.random() * mockFiles.length)];
    if (!tags.includes(randomFile)) {
      setTags([...tags, randomFile]);
    }
  };

  const handleSigma = () => {
    setInputValue(prev => prev ? `${prev} /analyze ` : "/analyze ");
  };

  return (
    <div className="flex h-full w-full overflow-hidden flex-col lg:flex-row">
      {/* Chat Area */}
      <div className="flex-1 flex flex-col relative h-full min-w-0">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex-1 overflow-y-auto w-full flex flex-col items-center pt-8 pb-36"
        >
          <div className="w-full max-w-[var(--spacing-chat-max-width)] px-4 sm:px-6 flex flex-col gap-8">
            {/* System Genesis Message */}
            <div className="flex flex-col gap-2 opacity-60 self-center items-center mb-4">
              <span className="font-micro typ-micro text-outline uppercase tracking-widest">
                {isNewSession ? "Session Init: Ready for Instruction" : "Session Init: 14:02:55 UTC"}
              </span>
              <div className="h-px w-16 bg-outline-variant"></div>
            </div>

            {/* If New Session and no messages yet, show blank clean starter hero */}
            {isNewSession && userMessages.length === 0 && (
              <div className="flex flex-col items-center justify-center text-center my-auto py-12 px-4 animate-in fade-in zoom-in-95 duration-300">
                <div className="w-12 h-12 rounded-2xl bg-secondary/10 border border-secondary/20 flex items-center justify-center mb-4 text-secondary shadow-lg shadow-secondary/5">
                  <Bot className="w-6 h-6" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-on-surface mb-2 font-page-title tracking-tight">
                  How can the Sovereign Agent assist you?
                </h2>
                <p className="text-sm text-outline max-w-md mb-8 leading-relaxed">
                  Your prompt and data stay strictly on-premise. Choose an industrial workflow template or type an instruction below.
                </p>

                {/* Suggested prompt chips */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-lg text-left">
                  {[
                    { title: "Review Compliance", desc: "Audit ISO-9001 checklists against plant logs", prompt: "Review our plant safety checklists against ISO-9001 compliance standards." },
                    { title: "Analyze Financials", desc: "Run variance checks on Q3 manufacturing OPEX", prompt: "Analyze EBITDA variance for Q3 operational expenditures." },
                    { title: "Telemetry Inspection", desc: "Scan sensor logs for thermal deviations", prompt: "Inspect node 01 telemetry for abnormal thermal deviations over 80C." },
                    { title: "Draft Engineering Spec", desc: "Generate technical documentation", prompt: "Generate technical documentation for the new modular turbine valve assembly." }
                  ].map((chip, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setInputValue(chip.prompt);
                        if (textareaRef.current) {
                          textareaRef.current.focus();
                        }
                      }}
                      className="p-3 bg-surface-container-low/70 border border-outline-variant/60 hover:border-secondary/50 rounded-xl hover:bg-surface-container transition-all text-left cursor-pointer group"
                    >
                      <div className="text-xs font-semibold text-on-surface group-hover:text-secondary transition-colors">{chip.title}</div>
                      <div className="text-[11px] text-outline line-clamp-1 mt-0.5">{chip.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* User Messages */}
            {!isNewSession && currentSession.userMessage && (
              <div className="flex justify-end w-full group">
                <div className="bg-surface-container-low border border-outline-variant rounded p-4 max-w-[85%] text-on-surface font-body-chat typ-body-chat shadow-sm relative">
                  <button 
                    title="Inspect Raw Payload"
                    className="absolute -top-3 -right-3 w-7 h-7 bg-surface-container-high border border-outline-variant rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-surface-container-highest cursor-pointer shadow-sm text-outline hover:text-primary z-10"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                  </button>
                  {currentSession.userMessage}
                </div>
              </div>
            )}

            {userMessages.map((msg, index) => (
              <div key={index} className="flex justify-end w-full animate-in slide-in-from-bottom-2 fade-in duration-300">
                <div className="bg-surface-container-low border border-outline-variant rounded p-4 max-w-[85%] text-on-surface font-body-chat typ-body-chat shadow-sm">
                  {msg}
                </div>
              </div>
            ))}

            {/* Agentic Plan Block (AI Response) only when there's an existing plan */}
            {!isNewSession && currentSession.agentPlan && (
              <div className="flex justify-start w-full">
                <div className="flex flex-col gap-3 w-full">
                  <div className="bg-surface-container-lowest border border-outline-variant rounded p-5 shadow-sm">
                    <div className="flex items-center gap-2 mb-4 border-b border-outline-variant pb-3">
                      <Network className="text-secondary w-5 h-5" />
                      <span className="font-code-block typ-code-block text-primary font-semibold">
                        Agentic Execution Plan Initiated
                      </span>
                    </div>
                  
                  {/* Steps Container */}
                  <div className="flex flex-col gap-3">
                    {currentSession.agentPlan.split('\n').map((step, index, array) => {
                      const isLast = index === array.length - 1;
                      if (!isLast) {
                        return (
                          <div key={index} className="flex items-start gap-3 p-3 bg-surface-container-low border border-outline-variant rounded hover:border-outline transition-colors cursor-default">
                            <div className="mt-0.5">
                              <CheckCircle2 className="text-secondary w-4 h-4" />
                            </div>
                            <div className="flex-1">
                              <div className="flex justify-between items-center mb-1">
                                <span className="font-code-block typ-code-block text-on-surface font-semibold">
                                  {step.split(']')[0] + ']'}
                                </span>
                                <span className="font-micro typ-micro text-on-secondary-container bg-secondary-container px-2 py-0.5 rounded">
                                  COMPLETE
                                </span>
                              </div>
                              <p className="font-code-block typ-code-block text-on-surface-variant text-xs">
                                {step.split(']').slice(1).join(']').trim()}
                              </p>
                            </div>
                          </div>
                        );
                      } else {
                        return (
                          <div key={index} className={`flex items-start gap-3 p-4 bg-surface-container border ${step3State === 'finished' ? 'border-secondary/50 border-l-4 border-l-secondary' : 'border-tertiary/50 border-l-4 border-l-tertiary'} rounded shadow-sm transition-all duration-300`}>
                            <div className="mt-0.5 relative z-10">
                              {step3State === 'finished' ? (
                                <CheckCircle2 className="text-secondary w-5 h-5" />
                              ) : (
                                <Loader2 className={`text-tertiary w-5 h-5 ${step3State === 'generating' ? 'animate-spin' : ''}`} />
                              )}
                            </div>
                            <div className="flex-1 relative z-10">
                              <div className="flex justify-between items-center mb-2">
                                <span className={`font-code-block typ-code-block ${step3State === 'finished' ? 'text-secondary' : 'text-tertiary'} font-bold`}>
                                  {step.split(']')[0] + ']'}
                                </span>
                                {step3State === 'hitl' && (
                                  <span className="font-micro typ-micro text-tertiary-container bg-tertiary-fixed px-2 py-0.5 rounded animate-pulse font-bold">
                                    HITL REQUIRED
                                  </span>
                                )}
                                {step3State === 'generating' && (
                                  <span className="font-micro typ-micro text-tertiary-container bg-tertiary-fixed px-2 py-0.5 rounded font-bold">
                                    GENERATING...
                                  </span>
                                )}
                                {step3State === 'finished' && (
                                  <span className="font-micro typ-micro text-on-secondary-container bg-secondary-container px-2 py-0.5 rounded font-bold">
                                    COMPLETE
                                  </span>
                                )}
                                {step3State === 'rejected' && (
                                  <span className="font-micro typ-micro text-error bg-error/20 px-2 py-0.5 rounded font-bold">
                                    REJECTED
                                  </span>
                                )}
                              </div>
                              
                              {step3State === 'generating' ? (
                                <div className="bg-surface-container-lowest border border-outline-variant p-2.5 rounded h-28 overflow-y-auto font-code-block text-[10px] text-on-surface-variant flex flex-col gap-1 shadow-inner mb-4 animate-in fade-in duration-300">
                                  <div className="flex gap-2"><span className="text-outline-variant">0.00s</span><span className="text-secondary">[LLM] Loading weights to VRAM...</span></div>
                                  <div className="flex gap-2"><span className="text-outline-variant">0.12s</span><span>[LLM] KV Cache allocated (4.2GB)</span></div>
                                  <div className="flex gap-2"><span className="text-outline-variant">0.45s</span><span>[CTX] Injecting RAG vectors [3/3]</span></div>
                                  <div className="flex gap-2"><span className="text-outline-variant">0.82s</span><span className="text-tertiary">[GEN] TTFT achieved. Streaming AST...</span></div>
                                  <div className="flex gap-2"><span className="text-outline-variant">1.10s</span><span className="text-secondary animate-pulse">█</span></div>
                                </div>
                              ) : (
                                <p className="font-code-block typ-code-block text-on-surface-variant text-xs mb-4">
                                  {step3State === 'hitl' && step.split(']').slice(1).join(']').trim()}
                                  {step3State === 'finished' && "Action generation complete. Artifact exported to output channel."}
                                  {step3State === 'rejected' && "Action rejected by operator. Rolling back state..."}
                                </p>
                              )}
                              
                              {step3State === 'finished' && (
                                <div className="flex flex-wrap gap-2 mb-2">
                                  <div className="bg-surface-container-lowest border border-outline-variant px-2 py-1 rounded text-[10px] font-code-block text-on-surface-variant">
                                    TTFT: <span className="text-on-surface">0.82s</span>
                                  </div>
                                  <div className="bg-surface-container-lowest border border-outline-variant px-2 py-1 rounded text-[10px] font-code-block text-on-surface-variant">
                                    TPS: <span className="text-on-surface">45.2</span>
                                  </div>
                                  <div className="bg-surface-container-lowest border border-outline-variant px-2 py-1 rounded text-[10px] font-code-block text-on-surface-variant">
                                    CTX: <span className="text-secondary">4,092</span> / 32k
                                  </div>
                                </div>
                              )}
                              {step3State === 'finished' && sessionId === 'financial' && (
                                <div className="mt-4 p-4 bg-surface-container-lowest border border-outline-variant rounded shadow-sm">
                                  <h3 className="font-code-block text-sm font-bold text-on-surface mb-4 flex items-center gap-2">
                                    <BarChart2 className="w-4 h-4 text-secondary" />
                                    Generated Matplotlib Chart (EBITDA Variance)
                                  </h3>
                                  <div className="h-64 w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                      <BarChart data={mockChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#475569" vertical={false} />
                                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
                                        <Tooltip 
                                          contentStyle={{ backgroundColor: '#0b1d2d', borderColor: '#38485a', color: '#f8fafc' }}
                                          itemStyle={{ color: '#6ffbbe' }}
                                          cursor={{ fill: '#38485a', opacity: 0.4 }}
                                        />
                                        <Bar dataKey="projected" name="Projected" fill="#b7c8de" radius={[4, 4, 0, 0]} />
                                        <Bar dataKey="actual" name="Actual" fill="#6ffbbe" radius={[4, 4, 0, 0]} />
                                      </BarChart>
                                    </ResponsiveContainer>
                                  </div>

                                </div>
                              )}
                              
                              {step3State === 'finished' && !isArtifactOpen && (
                                <div className="mt-4">
                                  <button onClick={() => setIsArtifactOpen(true)} className="bg-secondary/10 hover:bg-secondary/20 text-secondary border border-secondary/30 transition-colors font-code-block text-xs font-bold px-4 py-2.5 rounded flex items-center justify-center sm:justify-start gap-2 cursor-pointer shadow-sm w-full sm:w-auto">
                                    <FileText className="w-4 h-4" />
                                    VIEW GENERATED {sessionId === 'financial' ? 'SPREADSHEET' : 'DOCUMENT'}
                                  </button>
                                </div>
                              )}

                              {step3State === 'hitl' && (
                                <div className="flex flex-wrap sm:flex-nowrap gap-2 sm:gap-3 mt-3">
                                  <button 
                                    onClick={handleApprove}
                                    className="flex-1 whitespace-nowrap font-code-block typ-code-block font-bold text-[11px] sm:text-[13px] text-secondary border border-secondary/50 hover:bg-secondary/10 hover:border-secondary px-2 sm:px-4 py-2 sm:py-2.5 rounded transition-all flex items-center justify-center gap-1 sm:gap-2 cursor-pointer bg-surface-container-lowest shadow-sm min-w-[140px]"
                                  >
                                    APPROVE & GENERATE
                                  </button>
                                  <button 
                                    onClick={handleReject}
                                    className="flex-1 whitespace-nowrap font-code-block typ-code-block font-bold text-[11px] sm:text-[13px] text-error border border-error/50 hover:bg-error/10 hover:border-error px-2 sm:px-4 py-2 sm:py-2.5 rounded transition-all flex items-center justify-center gap-1 sm:gap-2 cursor-pointer bg-surface-container-lowest shadow-sm min-w-[140px]"
                                  >
                                    REJECT / REWRITE
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      }
                    })}
                  </div>
                </div>
              </div>
            </div>
            )}
          </div>
        </motion.div>

        {/* Floating Input Composer */}
        <div className="absolute bottom-0 left-0 w-full pointer-events-none px-3 sm:px-6 pb-3 sm:pb-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex flex-col items-center z-30 bg-gradient-to-t from-background via-background/85 to-transparent pt-8">
          <div className="w-full max-w-[var(--spacing-chat-max-width)] pointer-events-auto">
            
            {/* Sleek Floating Box */}
            <div className="bg-[#12161f]/95 border border-[#232d3f] hover:border-[#2e3b52] rounded-2xl p-2 sm:px-3.5 sm:py-2.5 flex flex-col gap-1.5 shadow-2xl shadow-black/50 backdrop-blur-xl transition-all duration-200 focus-within:border-primary/50 focus-within:bg-[#141924] focus-within:shadow-[0_12px_40px_rgba(0,0,0,0.6)]">
              
              {/* Active Knowledge Base Tracker inside the box */}
              {tags.length > 0 && (
                <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide px-1 pt-0.5 pb-2 border-b border-[#232d3f]/70 max-w-full">
                  <span className="text-[10px] text-outline font-semibold flex items-center gap-1 shrink-0 uppercase tracking-wider select-none">
                    <Folder className="w-3 h-3 text-secondary/80" />
                    Context:
                  </span>
                  <div className="flex items-center gap-1.5 text-[11px] shrink-0">
                    {tags.map(tag => (
                      <div 
                        key={tag} 
                        className="flex items-center gap-1.5 bg-[#1b2230] border border-[#2a374d] hover:border-secondary/40 px-2.5 py-0.5 rounded-full text-slate-200 text-[11px] transition-all group"
                      >
                        <span className="truncate max-w-[100px] sm:max-w-[180px] font-mono text-[11px]">{tag}</span>
                        <button 
                          onClick={() => handleRemoveTag(tag)}
                          aria-label={`Remove ${tag}`}
                          className="text-slate-400 hover:text-error transition-colors cursor-pointer flex items-center justify-center p-0.5 rounded-full hover:bg-error/10"
                        >
                          <X className="w-2.5 h-2.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Main Input Row */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                {/* Left Action / Attach */}
                <button 
                  onClick={handleAttach}
                  title="Attach context file"
                  aria-label="Attach file"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors cursor-pointer shrink-0 active:scale-95"
                >
                  <Plus className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                </button>

                {/* Text Input */}
                <textarea
                  ref={textareaRef}
                  value={inputValue}
                  onChange={(e) => {
                    setInputValue(e.target.value);
                    e.target.style.height = 'auto';
                    e.target.style.height = `${Math.min(e.target.scrollHeight, 140)}px`;
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  className="w-full bg-transparent border-none resize-none !outline-none !ring-0 focus:!ring-0 focus:!outline-none focus-visible:!ring-0 focus-visible:!outline-none focus:!ring-offset-0 focus-visible:!ring-offset-0 py-1.5 px-1 font-body-chat typ-body-chat text-slate-100 placeholder:text-slate-500 min-h-[32px] sm:min-h-[36px] max-h-36 overflow-y-auto text-sm sm:text-[15px] leading-relaxed"
                  placeholder="Write a message or prompt..."
                  rows={1}
                />

                {/* Right Actions */}
                <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                  <button 
                    onClick={handleSigma}
                    title="Insert /analyze formula"
                    aria-label="Insert formula"
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors cursor-pointer active:scale-95"
                  >
                    <Sigma className="w-4 h-4" />
                  </button>

                  <button 
                    onClick={handleSend}
                    disabled={!inputValue.trim()}
                    title="Send message"
                    aria-label="Send message"
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-secondary text-on-secondary hover:bg-secondary/90 transition-all flex items-center justify-center cursor-pointer active:scale-95 disabled:opacity-25 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed shadow-md shadow-secondary/20"
                  >
                    <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-0.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Artifact Output Panel */}
      {isArtifactOpen && (
        <div className="absolute inset-0 z-50 w-full h-full lg:relative lg:inset-auto lg:z-20 lg:h-full lg:w-[400px] shrink-0 lg:border-l border-outline-variant bg-surface-container-lowest flex flex-col overflow-hidden animate-in slide-in-from-bottom-8 lg:slide-in-from-right-4 duration-300 shadow-2xl lg:shadow-none">
          <div className="h-16 flex justify-between items-center px-4 border-b border-outline-variant shrink-0 bg-surface-container-low">
            <div className="flex items-center">
              <FileText className="w-5 h-5 text-primary mr-2" />
              <h2 className="font-code-block text-sm font-bold text-primary">
                {sessionId === 'financial' ? 'Q3_Variance_Report.xlsx' : 'Approval_Note_Draft.docx'}
              </h2>
            </div>
            <div className="flex items-center gap-1">
               <button onClick={handleDownload} disabled={isDownloading || isDownloaded} title="Download" className="text-on-surface-variant hover:text-primary transition-colors p-1.5 rounded hover:bg-surface-container cursor-pointer disabled:opacity-50 flex items-center gap-1 font-code-block text-xs font-bold">
                  {isDownloading ? <Loader2 className="w-4 h-4 animate-spin" /> : isDownloaded ? <CheckCircle2 className="w-4 h-4 text-secondary" /> : <Download className="w-4 h-4" />}
               </button>
               <div className="w-px h-4 bg-outline-variant mx-1"></div>
               <button onClick={() => setIsArtifactOpen(false)} title="Close" className="text-on-surface-variant hover:text-error transition-colors p-1.5 rounded hover:bg-surface-container cursor-pointer">
                  <X className="w-4 h-4" />
               </button>
            </div>
          </div>
          
          <div className="flex-1 flex flex-col p-0 overflow-y-auto bg-surface-container-lowest">
             {sessionId === 'financial' ? (
                <div className="w-full font-code-block text-xs overflow-x-auto"><div className="min-w-[300px]">
                   <div className="grid grid-cols-4 bg-surface-container-high border-b border-outline-variant font-bold text-on-surface">
                     <div className="p-2 border-r border-outline-variant">Region</div>
                     <div className="p-2 border-r border-outline-variant">Proj(%)</div>
                     <div className="p-2 border-r border-outline-variant">Act(%)</div>
                     <div className="p-2">Var(Δ)</div>
                   </div>
                   {mockChartData.map((row, i) => (
                     <div key={i} className="grid grid-cols-4 border-b border-outline-variant text-on-surface-variant bg-surface-container-lowest hover:bg-surface-container-low transition-colors">
                       <div className="p-2 border-r border-outline-variant">{row.name}</div>
                       <div className="p-2 border-r border-outline-variant">{row.projected.toFixed(1)}</div>
                       <div className="p-2 border-r border-outline-variant">{row.actual.toFixed(1)}</div>
                       <div className={`p-2 font-bold ${row.actual - row.projected < -2 ? 'text-error' : 'text-secondary'}`}>
                         {(row.actual - row.projected).toFixed(1)}
                       </div>
                     </div>
                   ))}
                 </div>
                </div>
             ) : (
                <div className="p-4 sm:p-6 bg-surface-container-lowest flex justify-center">
                   <div className="bg-[#fdfdfd] text-[#1a1a1a] p-6 sm:p-8 rounded shadow-sm w-full max-w-[400px] min-h-[400px] font-sans text-sm border border-gray-200">
                     <h1 className="text-lg font-bold mb-4 border-b border-gray-300 pb-2">Equipment Approval Note</h1>
                     <p className="mb-2"><span className="font-bold text-gray-700">Date:</span> August 30, 2026</p>
                     <p className="mb-4"><span className="font-bold text-gray-700">Subject:</span> Variance Report IR-2023-B Compliance</p>
                     <p className="mb-4 leading-relaxed text-gray-800">
                       Based on the findings extracted from the scanned inspection report, the structural integrity of the specified components falls within the acceptable thresholds outlined in ISO-9001_Safety.pdf.
                     </p>
                     <p className="mb-4 leading-relaxed text-gray-800">
                       The minor variances detected in the Q3 sensor logs have been evaluated and do not pose a critical risk to ongoing operations. Continued monitoring is advised.
                     </p>
                     <div className="mt-12">
                       <div className="w-32 border-b border-gray-400 mb-1"></div>
                       <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Authorized Operator Signature</p>
                     </div>
                   </div>
                </div>
             )}
          </div>
        </div>
      )}
    </div>
  );
}
