import React, { useState } from 'react';
import {
  X,
  Copy,
  Check,
  Terminal,
  Bot,
  Cpu,
  ShieldCheck,
  Sparkles,
  Info
} from 'lucide-react';

interface McpIntegrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const McpIntegrationModal: React.FC<McpIntegrationModalProps> = ({ isOpen, onClose }) => {
  const [activeClient, setActiveClient] = useState<'cursor' | 'claude' | 'sse'>('cursor');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const cursorConfig = {
    mcpServers: {
      "ai-scam-shield": {
        command: "/Users/macbook/Desktop/ai_scam_shield/apps/server/.venv/bin/python",
        args: [
          "/Users/macbook/Desktop/ai_scam_shield/apps/server/mcp_server.py",
          "--transport",
          "stdio"
        ]
      }
    }
  };

  const claudeConfig = {
    mcpServers: {
      "ai-scam-shield": {
        command: "/Users/macbook/Desktop/ai_scam_shield/apps/server/.venv/bin/python",
        args: [
          "/Users/macbook/Desktop/ai_scam_shield/apps/server/mcp_server.py",
          "--transport",
          "stdio"
        ]
      }
    }
  };

  const sseConfig = {
    command: "apps/server/.venv/bin/python apps/server/mcp_server.py --transport sse --host 0.0.0.0 --port 8001",
    endpoint: "http://localhost:8001/sse"
  };

  const getSnippetToCopy = () => {
    if (activeClient === 'cursor') {
      return JSON.stringify(cursorConfig, null, 2);
    } else if (activeClient === 'claude') {
      return JSON.stringify(claudeConfig, null, 2);
    } else {
      return sseConfig.command;
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getSnippetToCopy());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-[#E6E8EF] overflow-hidden flex flex-col max-h-[92vh] sm:max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start sm:items-center justify-between gap-3 px-5 sm:px-8 pt-6 pb-4 sm:pt-7 sm:pb-5 border-b border-[#E6E8EF] bg-gradient-to-r from-white via-[#FAFBFD] to-[#F3F4FD]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#2E347E] text-white flex items-center justify-center shadow-sm shrink-0">
              <Bot size={22} />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base sm:text-xl font-bold text-[#15171E] tracking-tight">Add to AI Client (MCP)</h3>
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-[#EBF7EE] text-[#1E7E34] border border-[#CDECD2] shrink-0">
                  Live Ready
                </span>
              </div>
              <p className="text-xs text-[#575C6B] mt-0.5">
                Connect AI Scam Shield tools directly to Cursor IDE or Claude Desktop
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-[#F3F4FD] text-[#575C6B] hover:text-[#15171E] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Client Selection Tabs */}
        <div className="flex items-center gap-2 px-5 sm:px-8 pt-3.5 pb-2.5 border-b border-[#F0F2F6] bg-[#FAFAFC] overflow-x-auto whitespace-nowrap">
          <button
            onClick={() => setActiveClient('cursor')}
            className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${activeClient === 'cursor'
              ? 'bg-[#2E347E] text-white shadow-xs'
              : 'text-[#575C6B] hover:text-[#15171E] hover:bg-white'
              }`}
          >
            <Terminal size={15} />
            Cursor IDE
          </button>
          <button
            onClick={() => setActiveClient('claude')}
            className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${activeClient === 'claude'
              ? 'bg-[#2E347E] text-white shadow-xs'
              : 'text-[#575C6B] hover:text-[#15171E] hover:bg-white'
              }`}
          >
            <Cpu size={15} />
            Claude Desktop
          </button>
          <button
            onClick={() => setActiveClient('sse')}
            className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${activeClient === 'sse'
              ? 'bg-[#2E347E] text-white shadow-xs'
              : 'text-[#575C6B] hover:text-[#15171E] hover:bg-white'
              }`}
          >
            <Sparkles size={15} />
            HTTP SSE (Remote)
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-8 overflow-y-auto space-y-5 sm:space-y-6 text-[#15171E]">

          {/* Instructions Step-by-Step */}
          <div className="bg-[#F8F9FC] border border-[#E6E8EF] rounded-2xl p-4 sm:p-4.5 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#2E347E] flex items-center gap-1.5">
              <Info size={14} />
              Setup Instructions
            </h4>

            {activeClient === 'cursor' && (
              <ol className="text-xs text-[#575C6B] space-y-1.5 list-decimal list-inside pl-1 leading-relaxed">
                <li>
                  Open <strong>Cursor Settings</strong> (<kbd className="px-1.5 py-0.5 rounded bg-white border border-[#E0E2EC] text-[#2E347E] text-[11px] font-mono">⌘ ,</kbd> on macOS or <kbd className="px-1.5 py-0.5 rounded bg-white border border-[#E0E2EC] text-[#2E347E] text-[11px] font-mono">Ctrl ,</kbd> on Windows).
                </li>
                <li>Navigate to <strong>Features</strong> → <strong>MCP Servers</strong>.</li>
                <li>
                  Click <strong>+ Add New MCP Server</strong>, or add to your workspace&apos;s <code className="px-1.5 py-0.5 rounded bg-white border border-[#E0E2EC] text-[#2E347E] font-mono text-[11px]">.cursor/mcp.json</code>:
                </li>
              </ol>
            )}

            {activeClient === 'claude' && (
              <ol className="text-xs text-[#575C6B] space-y-1.5 list-decimal list-inside pl-1 leading-relaxed">
                <li>
                  Open your Claude Desktop config file:
                  <div className="mt-1 font-mono text-[11px] text-[#2E347E] bg-white p-2 rounded-lg border border-[#E0E2EC] [overflow-wrap:anywhere]">
                    ~/Library/Application Support/Claude/claude_desktop_config.json
                  </div>
                </li>
                <li>Paste the JSON configuration below inside the root object.</li>
                <li>Restart Claude Desktop. The hammer 🔨 icon will show the 3 Scam Shield tools.</li>
              </ol>
            )}

            {activeClient === 'sse' && (
              <ol className="text-xs text-[#575C6B] space-y-1.5 list-decimal list-inside pl-1 leading-relaxed">
                <li>Run the server in SSE mode via command line:</li>
                <div className="font-mono text-[11px] text-[#2E347E] bg-white p-2 rounded-lg border border-[#E0E2EC] [overflow-wrap:anywhere]">
                  {sseConfig.command}
                </div>
                <li className="[overflow-wrap:anywhere]">
                  Connect your client or MCP Inspector to endpoint: <span className="font-mono text-[#2E347E] font-semibold">{sseConfig.endpoint}</span>
                </li>
              </ol>
            )}
          </div>

          {/* Code Snippet Box */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-[#575C6B] uppercase tracking-wider">
                {activeClient === 'sse' ? 'Launch Command' : 'Configuration JSON'}
              </span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#2E347E] hover:bg-[#252a66] text-white transition-all shadow-xs cursor-pointer active:scale-95"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-green-300" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>Copy Snippet</span>
                  </>
                )}
              </button>
            </div>

            <div className="relative rounded-2xl bg-[#0F1424] text-slate-100 p-4 border border-[#232942] font-mono text-xs overflow-x-auto shadow-inner">
              <pre className="leading-relaxed">
                {getSnippetToCopy()}
              </pre>
            </div>
          </div>

          {/* Available Tools Grid */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#575C6B] mb-3">
              Included MCP Tools (3)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-[#FAFBFD] border border-[#E6E8EF] p-3.5 rounded-xl">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#2E347E] mb-1">
                  <ShieldCheck size={14} className="text-[#1E7E34]" />
                  <code>check_scam</code>
                </div>
                <p className="text-[11px] text-[#575C6B] leading-snug">
                  Analyzes SMS, email, URLs, or alerts with Groq AI + RAG for fraud verdict & red flags.
                </p>
              </div>

              <div className="bg-[#FAFBFD] border border-[#E6E8EF] p-3.5 rounded-xl">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#2E347E] mb-1">
                  <Terminal size={14} className="text-[#2E347E]" />
                  <code>search_scam_database</code>
                </div>
                <p className="text-[11px] text-[#575C6B] leading-snug">
                  Vector similarity search across curated scam tactics, lessons, and patterns.
                </p>
              </div>

              <div className="bg-[#FAFBFD] border border-[#E6E8EF] p-3.5 rounded-xl">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#2E347E] mb-1">
                  <Bot size={14} className="text-[#9C6511]" />
                  <code>ask_scam_question</code>
                </div>
                <p className="text-[11px] text-[#575C6B] leading-snug">
                  Answers scam prevention and emergency recovery questions grounded in lesson docs.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-5 sm:px-8 py-4 border-t border-[#E6E8EF] bg-[#F8F9FC] flex flex-wrap items-center justify-between gap-3">
          <span className="text-[11px] text-[#575C6B]">
            Model Context Protocol v1.0 • Works offline with local database
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-bold text-[#575C6B] hover:text-[#15171E] hover:bg-[#E6E8EF] transition-colors cursor-pointer ml-auto"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};

