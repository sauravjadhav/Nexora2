import { Database, FileText, Search, Activity, ChevronRight, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import { MOCK_SESSIONS } from "../lib/mockSessions";

export function HistoryScreen() {
  return (
    <div className="flex-1 flex flex-col h-full bg-background overflow-hidden relative">
      {/* Header */}
      <div className="px-6 py-6 md:px-8 border-b border-outline-variant bg-surface-container-lowest shrink-0">
        <div className="flex items-center gap-3 mb-2">
          <Database className="w-6 h-6 text-on-surface-variant" />
          <h1 className="font-page-title typ-page-title text-2xl font-black tracking-tighter text-on-surface uppercase">
            Session Archive
          </h1>
        </div>
        <p className="font-secondary typ-secondary text-on-surface-variant max-w-3xl">
          Historical repository of isolated sandbox instances. Use these archived sessions to explore the various specialized capabilities of the LLM control node.
        </p>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6 md:p-8">
        <div className="flex flex-col gap-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-code-block text-sm font-bold text-on-surface-variant uppercase tracking-wider flex items-center gap-2">
              <Activity className="w-4 h-4" /> Demonstrated Capabilities
            </h2>
            <div className="flex items-center gap-2 bg-surface-container border border-outline-variant rounded px-3 py-1.5 w-64">
              <Search className="w-4 h-4 text-on-surface-variant" />
              <input 
                type="text" 
                placeholder="Query archive..." 
                className="bg-transparent border-none outline-none text-sm text-on-surface font-code-block w-full placeholder:text-on-surface-variant/50" 
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {MOCK_SESSIONS.map((session) => (
              <div key={session.id} className="bg-surface-container-lowest border border-outline-variant rounded overflow-hidden flex flex-col lg:flex-row shadow-sm hover:border-primary-fixed-dim/50 transition-colors group relative">
                
                {/* Meta Block */}
                <div className="bg-surface-container-low border-b lg:border-b-0 lg:border-r border-outline-variant w-full lg:w-64 shrink-0 p-4 flex flex-col justify-between">
                  <div>
                    <div className="font-code-block text-[10px] text-secondary mb-1">SESSION ID: {session.id.toUpperCase()}_77X</div>
                    <h3 className="font-semibold text-on-surface mb-2">{session.title}</h3>
                    <div className="text-xs text-on-surface-variant font-code-block mb-3">{new Date(session.date).toLocaleString()}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-code-block px-2 py-0.5 rounded uppercase font-bold ${session.status === 'ACTIVE' ? 'bg-secondary/10 text-secondary' : 'bg-surface-container-highest text-on-surface-variant'}`}>
                      {session.status}
                    </span>
                  </div>
                </div>

                {/* Capability & Details Block */}
                <div className="flex-1 p-4 flex flex-col justify-between">
                  <div>
                    <div className="font-code-block text-[11px] text-on-surface-variant uppercase tracking-wider mb-2 font-bold flex items-center gap-2">
                      <Lock className="w-3.5 h-3.5" /> Core Capability: {session.capability}
                    </div>
                    <div className="text-sm text-on-surface-variant line-clamp-2 mb-4">
                      <span className="font-semibold text-on-surface">Prompt: </span>
                      {session.userMessage}
                    </div>
                    
                    {/* Attached Data */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {session.files.map(file => (
                        <div key={file} className="flex items-center gap-1.5 bg-surface-container px-2 py-1 border border-outline-variant rounded text-[11px] font-code-block text-on-surface-variant">
                          <FileText className="w-3 h-3" />
                          {file}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action */}
                  <div className="flex justify-end mt-2">
                    <Link 
                      to={`/?id=${session.id}`}
                      className="bg-primary text-on-primary font-code-block text-[11px] uppercase tracking-wider font-bold px-4 py-2 rounded flex items-center gap-2 hover:bg-primary/90 transition-colors shadow-sm active:scale-95"
                    >
                      Initialize Demo Chat <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
