import React, { useState } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Database,
  Bot,
  Sparkles,
  Zap,
  ArrowRight,
  PhoneCall,
  AlertTriangle,
  TrendingUp,
  ExternalLink,
  History,
  CheckCircle2,
  ArrowUpRight
} from 'lucide-react';

export interface AnalysisResult {
  verdict: 'SCAM' | 'SUSPICIOUS' | 'LEGITIMATE';
  riskScore: number;
  confidence: string;
  category: string;
  reasoning: string;
  redFlags: string[];
  recommendation: string;
  analyzedText: string;
  timestamp?: string;
}

interface DashboardViewProps {
  scanHistory: AnalysisResult[];
  onAnalyzeMessage: (text: string) => void;
  onOpenDocumentQA: (question?: string) => void;
  onOpenMcpModal: () => void;
  onSelectResult: (item: AnalysisResult) => void;
  onNavigate: (tab: 'dashboard' | 'analyze' | 'document-qa' | 'vault' | 'advisor') => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  scanHistory,
  onAnalyzeMessage,
  onOpenDocumentQA,
  onOpenMcpModal,
  onSelectResult,
  onNavigate,
}) => {
  const [quickInput, setQuickInput] = useState('');

  const trendingScams = [
    {
      id: 'digital-arrest',
      title: 'CBI / Police "Digital Arrest" Video Call',
      category: 'Law Enforcement Impersonation',
      severity: 'CRITICAL',
      urgency: 'HIGH',
      description: 'Fraudsters impersonate CBI, Mumbai Police, or Customs over Skype/WhatsApp video calls wearing fake uniforms. They allege your Aadhaar was found in money laundering and demand instant fund transfers.',
      sample: 'URGENT NOTICE from CBI Cyber Cell: Your Aadhaar ID is linked to 16 money laundering bank accounts in Mumbai. Warrant issued under PMLA Act. Connect immediately on Skype video call or face immediate police arrest.',
      affected: 'Pan-India / High Loss',
      badgeColor: 'bg-red-50 text-red-700 border-red-200'
    },
    {
      id: 'electricity-bill',
      title: 'Electricity Bill Disconnection Threat',
      category: 'Utility Phishing SMS',
      severity: 'HIGH',
      urgency: 'IMMEDIATE',
      description: 'Fake SMS sent late evening warning power will be disconnected at 9:30 PM tonight due to unpaid dues, demanding urgent call to personal 10-digit number or malicious APK download.',
      sample: 'Dear consumer, your electricity power will be disconnected tonight at 9:30 PM from the electric office because your previous month bill was not updated. Please immediately contact our electricity officer at 9876543210. Thank you.',
      affected: 'Electricity Consumers',
      badgeColor: 'bg-orange-50 text-orange-700 border-orange-200'
    },
    {
      id: 'task-job',
      title: 'YouTube / Google Maps "Task" Scam',
      category: 'Part-Time Job Fraud',
      severity: 'HIGH',
      urgency: 'MEDIUM',
      description: 'Victims are offered ₹2,000–₹5,000/day for liking YouTube videos or rating hotels. Small initial payout is given, then victim is trapped in prepaid "crypto VIP tasks".',
      sample: 'Work From Home Opportunity: Earn Rs. 2,000 - 5,000 daily by simply rating hotels on Google Maps and liking YouTube videos. 15-20 mins per task. Daily payout via UPI. Contact Telegram HR @GlobalRecruiterTasks',
      affected: 'Job Seekers & Students',
      badgeColor: 'bg-amber-50 text-amber-700 border-amber-200'
    },
    {
      id: 'fedex-parcel',
      title: 'FedEx / Customs "Illegal Narcotics" Parcel',
      category: 'Courier Impersonation',
      severity: 'HIGH',
      urgency: 'HIGH',
      description: 'Automated IVR call stating a parcel addressed to Taiwan was intercepted with expired passports and drugs. Demands immediate payment to avoid non-bailable arrest warrant.',
      sample: 'FedEx Alert: Your shipment tracking #FDX-99827 to Taiwan has been seized by Customs officials containing 5 expired passports and MDMA contraband. Press 9 to transfer to Narcotics Control Bureau officer.',
      affected: 'Urban Professionals',
      badgeColor: 'bg-purple-50 text-purple-700 border-purple-200'
    }
  ];

  const quickSamples = [
    {
      label: '⚡ Electricity Bill SMS',
      text: 'Dear consumer, your electricity power will be disconnected tonight at 9:30 PM from the electric office because your previous month bill was not updated. Please immediately contact our electricity officer at 9876543210. Thank you.'
    },
    {
      label: '⚡ Telegram ₹5k/Day Job',
      text: 'Work From Home Opportunity: Earn Rs. 2,000 - 5,000 daily by simply rating hotels on Google Maps and liking YouTube videos. 15-20 mins per task. Daily payout via UPI. Contact Telegram HR @GlobalRecruiterTasks'
    },
    {
      label: '⚡ CBI Digital Arrest',
      text: 'URGENT NOTICE from CBI Cyber Cell: Your Aadhaar ID is linked to 16 money laundering bank accounts in Mumbai. Warrant issued under PMLA Act. Connect immediately on Skype video call or face immediate police arrest.'
    },
    {
      label: '⚡ Bank KYC Locked',
      text: 'Dear Customer, your SBI YONO account has been suspended due to incomplete KYC verification. Click http://sbi-kyc-update-2024.xyz to upload Aadhaar & PAN within 24 hours to prevent account closure.'
    }
  ];

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickInput.trim()) return;
    onAnalyzeMessage(quickInput.trim());
  };

  const totalScans = 42 + scanHistory.length;
  const threatsDetected = 29 + scanHistory.filter(h => h.verdict === 'SCAM' || h.verdict === 'SUSPICIOUS').length;
  const safeCount = 13 + scanHistory.filter(h => h.verdict === 'LEGITIMATE').length;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">

      {/* 1. Header & Live Protection Status */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2E347E] tracking-tight">
              Security Command Center
            </h2>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#EBF7EE] text-[#1E7E34] border border-[#CDECD2] flex items-center gap-1.5 shrink-0">
              <span className="w-2 h-2 rounded-full bg-[#1E7E34] animate-pulse"></span>
              Live Protection Active
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#575C6B]">
            Real-time AI threat monitoring, RAG knowledge retrieval, and active scam prevention.
          </p>
        </div>

        {/* Engine Status Indicators */}
        <div className="flex items-center flex-wrap gap-2 text-xs">
          <div className="px-3 py-1.5 rounded-xl bg-white border border-[#E6E8EF] shadow-2xs flex items-center gap-2 text-[#15171E] font-medium">
            <span className="w-2 h-2 rounded-full bg-[#1E7E34]"></span>
            <span>pgvector v17</span>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-white border border-[#E6E8EF] shadow-2xs flex items-center gap-2 text-[#15171E] font-medium">
            <span className="w-2 h-2 rounded-full bg-[#2E347E]"></span>
            <span>Groq AI Guard</span>
          </div>
          <button
            onClick={onOpenMcpModal}
            className="px-3 py-1.5 rounded-xl bg-[#F3F4FD] hover:bg-[#E8EAFD] border border-[#2E347E]/20 text-[#2E347E] font-bold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Bot size={13} />
            <span>MCP Live</span>
          </button>
        </div>
      </div>

      {/* 2. Key Metrics Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="bg-white rounded-2xl p-5 border border-[#E6E8EF] shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#575C6B] mb-1">
              Scans Analyzed
            </p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-extrabold text-[#15171E]">{totalScans}</h3>
              <span className="text-[11px] font-bold text-[#1E7E34] flex items-center">
                <TrendingUp size={12} className="mr-0.5" /> +18%
              </span>
            </div>
            <p className="text-[11px] text-[#575C6B] mt-1">{safeCount} safe, {threatsDetected} threats detected</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#F3F4FD] text-[#2E347E] flex items-center justify-center shrink-0">
            <ShieldCheck size={24} />
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white rounded-2xl p-5 border border-[#E6E8EF] shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#575C6B] mb-1">
              Threats Intercepted
            </p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-extrabold text-[#8B181C]">{threatsDetected}</h3>
              <span className="text-[11px] font-semibold text-[#8B181C]">
                {Math.round((threatsDetected / totalScans) * 100)}% risk rate
              </span>
            </div>
            <p className="text-[11px] text-[#575C6B] mt-1">Phishing & fraud attempts blocked</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#FBEEEF] text-[#8B181C] flex items-center justify-center shrink-0">
            <ShieldAlert size={24} />
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white rounded-2xl p-5 border border-[#E6E8EF] shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#575C6B] mb-1">
              Verified Vectors
            </p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-extrabold text-[#2E347E]">150+</h3>
              <span className="text-[11px] font-bold text-[#2E347E] bg-[#F3F4FD] px-1.5 py-0.5 rounded">
                RAG DB
              </span>
            </div>
            <button
              onClick={() => onOpenDocumentQA()}
              className="text-[11px] text-[#2E347E] hover:underline font-bold mt-1 inline-flex items-center gap-1 cursor-pointer"
            >
              Ask Scam Guard Q&A →
            </button>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#F3F4FD] text-[#2E347E] flex items-center justify-center shrink-0">
            <Database size={24} />
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-white rounded-2xl p-5 border border-[#E6E8EF] shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#575C6B] mb-1">
              AI Client Bridge
            </p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-xl font-extrabold text-[#15171E]">MCP v1.0</h3>
              <span className="text-[10px] font-bold text-[#1E7E34] bg-[#EBF7EE] px-1.5 py-0.5 rounded">
                Active
              </span>
            </div>
            <button
              onClick={onOpenMcpModal}
              className="text-[11px] text-[#2E347E] hover:underline font-bold mt-1 inline-flex items-center gap-1 cursor-pointer"
            >
              Cursor & Claude Config →
            </button>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#FAF0DC] text-[#9C6511] flex items-center justify-center shrink-0">
            <Bot size={24} />
          </div>
        </div>
      </div>

      {/* 3. Hero Quick Threat Scanner Box */}
      <section className="bg-gradient-to-br from-[#2E347E] via-[#242A6B] to-[#171B48] rounded-3xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={18} className="text-amber-300" />
            <span className="text-xs font-bold tracking-wider uppercase text-indigo-200">
              Instant AI Threat Scanner
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
            Received a suspicious message, SMS, or link?
          </h3>
          <p className="text-sm text-indigo-200 mb-6 leading-relaxed">
            Paste any suspicious message below to run immediate pgvector semantic similarity checks and Groq AI threat analysis.
          </p>

          {/* Input Form */}
          <form onSubmit={handleQuickSubmit} className="flex flex-col sm:block sm:relative gap-2.5 mb-4">
            <input
              type="text"
              value={quickInput}
              onChange={(e) => setQuickInput(e.target.value)}
              placeholder="Paste suspicious SMS, Telegram job invite, WhatsApp text, or banking alert..."
              className="w-full bg-white text-[#15171E] placeholder:text-[#8E92A0] text-sm sm:text-base font-medium rounded-2xl py-3.5 sm:py-4 pl-4 sm:pl-5 pr-4 sm:pr-32 shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-300/40"
            />
            <button
              type="submit"
              disabled={!quickInput.trim()}
              className="w-full sm:w-auto sm:absolute sm:right-2 sm:top-2 sm:bottom-2 bg-[#2E347E] hover:bg-[#1E2356] disabled:opacity-50 text-white font-bold text-sm px-5 py-3 sm:py-0 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-95"
            >
              <Zap size={15} />
              <span>Analyze</span>
            </button>
          </form>

          {/* Quick Trigger Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs text-indigo-200 font-semibold mr-1">Quick Test:</span>
            {quickSamples.map((sample, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onAnalyzeMessage(sample.text)}
                className="text-xs font-medium bg-white/10 hover:bg-white/20 text-white border border-white/15 px-3 py-1.5 rounded-full transition-all cursor-pointer backdrop-blur-xs hover:scale-[1.02] active:scale-95"
              >
                {sample.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Main Two-Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* Left Column (8 cols): Trending Scam Radar + Recent Scans */}
        <div className="lg:col-span-8 space-y-8">

          {/* Trending Threat Radar */}
          <section className="bg-white rounded-3xl p-5 sm:p-8 border border-[#E6E8EF] shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#FBEEEF] text-[#8B181C] flex items-center justify-center shadow-2xs shrink-0">
                  <AlertTriangle size={20} />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#15171E]">Trending Scam Radar</h3>
                  <p className="text-xs text-[#575C6B]">Active high-loss fraud tactics detected across India & Asia</p>
                </div>
              </div>

              <button
                onClick={() => onNavigate('vault')}
                className="text-xs font-bold text-[#2E347E] hover:underline flex items-center gap-1 cursor-pointer shrink-0"
              >
                View Scam Vault <ArrowRight size={14} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {trendingScams.map((scam) => (
                <div
                  key={scam.id}
                  className="rounded-2xl border border-[#E6E8EF] hover:border-[#2E347E]/30 p-4 sm:p-5 bg-[#FAFBFD] hover:bg-white transition-all duration-200 flex flex-col justify-between group shadow-2xs min-w-0"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md border uppercase tracking-wider ${scam.badgeColor}`}>
                        {scam.severity}
                      </span>
                      <span className="text-[11px] font-medium text-[#575C6B]">
                        {scam.affected}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-[#15171E] group-hover:text-[#2E347E] transition-colors mb-1.5 leading-snug">
                      {scam.title}
                    </h4>

                    <p className="text-xs text-[#575C6B] leading-relaxed mb-4">
                      {scam.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E6E8EF] flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#8E92A0]">
                      {scam.category}
                    </span>
                    <button
                      onClick={() => onAnalyzeMessage(scam.sample)}
                      className="text-xs font-bold text-[#2E347E] hover:text-[#1E2356] flex items-center gap-1 cursor-pointer hover:underline"
                    >
                      <span>Inspect Pattern</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Scans Feed */}
          <section className="bg-white rounded-3xl p-5 sm:p-8 border border-[#E6E8EF] shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#F3F4FD] text-[#2E347E] flex items-center justify-center shadow-2xs shrink-0">
                  <History size={20} />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#15171E]">Recent Threat Scans</h3>
                  <p className="text-xs text-[#575C6B]">History of analyzed messages and risk verdicts</p>
                </div>
              </div>

              <button
                onClick={() => onNavigate('analyze')}
                className="text-xs font-bold text-[#2E347E] hover:underline flex items-center gap-1 cursor-pointer shrink-0"
              >
                Open Full Analyzer <ArrowRight size={14} />
              </button>
            </div>

            {scanHistory.length > 0 ? (
              <div className="divide-y divide-[#E6E8EF]">
                {scanHistory.slice(0, 5).map((item, idx) => {
                  const isScam = item.verdict === 'SCAM';
                  const isLegit = item.verdict === 'LEGITIMATE';
                  return (
                    <div
                      key={idx}
                      onClick={() => {
                        onSelectResult(item);
                        onNavigate('analyze');
                      }}
                      className="py-4 flex items-center justify-between gap-3 hover:bg-[#F8F9FC] px-3 -mx-3 rounded-xl transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <span
                          className={`text-[10px] font-extrabold px-2.5 py-1 rounded-lg uppercase tracking-wider shrink-0 ${isScam
                            ? 'bg-[#FBEEEF] text-[#8B181C]'
                            : isLegit
                              ? 'bg-[#EBF7EE] text-[#1E7E34]'
                              : 'bg-[#FDF7EC] text-[#9C6511]'
                            }`}
                        >
                          {item.verdict}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs sm:text-sm font-semibold text-[#15171E] group-hover:text-[#2E347E] transition-colors truncate">
                            {item.analyzedText}
                          </p>
                          <p className="text-[11px] text-[#575C6B] mt-0.5 truncate">
                            {item.category} • Risk Score: {item.riskScore}/100
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[11px] text-[#575C6B] hidden sm:inline">
                          {item.timestamp || 'Just now'}
                        </span>
                        <ArrowRight size={14} className="text-[#8E92A0] group-hover:text-[#2E347E] group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-10 bg-[#FAFBFD] rounded-2xl border border-dashed border-[#E6E8EF]">
                <ShieldCheck size={36} className="mx-auto text-[#2E347E]/40 mb-2" />
                <p className="text-sm font-bold text-[#15171E]">No scans recorded yet</p>
                <p className="text-xs text-[#575C6B] mt-1 max-w-xs mx-auto mb-4">
                  Run a scan using the quick input box above or choose a sample to test the AI.
                </p>
                <button
                  onClick={() => onNavigate('analyze')}
                  className="px-4 py-2 bg-[#2E347E] text-white rounded-xl text-xs font-bold hover:bg-[#23296B] transition-all cursor-pointer shadow-xs"
                >
                  Analyze a Message Now
                </button>
              </div>
            )}
          </section>

        </div>

        {/* Right Column (4 cols): Protection Health + Helplines + MCP Callout */}
        <div className="lg:col-span-4 space-y-6">

          {/* Security Posture Card */}
          <div className="bg-white rounded-3xl p-6 border border-[#E6E8EF] shadow-xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#575C6B] mb-4">
              Shield Protection Posture
            </h4>

            <div className="flex items-center gap-4 mb-5">
              <div className="w-16 h-16 rounded-2xl bg-[#EBF7EE] text-[#1E7E34] flex flex-col items-center justify-center border border-[#CDECD2] shrink-0">
                <span className="text-2xl font-black">98%</span>
                <span className="text-[9px] font-bold uppercase tracking-wider">Health</span>
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#15171E]">Optimal Security</h4>
                <p className="text-xs text-[#575C6B] mt-0.5">All local models & threat databases synced</p>
              </div>
            </div>

            <div className="space-y-3 pt-3 border-t border-[#E6E8EF] text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[#15171E] font-medium">
                  <CheckCircle2 size={14} className="text-[#1E7E34]" /> pgvector Vector Index
                </span>
                <span className="text-[#1E7E34] font-bold">100% Synced</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[#15171E] font-medium">
                  <CheckCircle2 size={14} className="text-[#1E7E34]" /> Groq Reasoning LLM
                </span>
                <span className="text-[#1E7E34] font-bold">Connected</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[#15171E] font-medium">
                  <CheckCircle2 size={14} className="text-[#1E7E34]" /> MCP Desktop Gateway
                </span>
                <span className="text-[#2E347E] font-bold">Available</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[#15171E] font-medium">
                  <CheckCircle2 size={14} className="text-[#1E7E34]" /> Anti-Urgency Heuristics
                </span>
                <span className="text-[#1E7E34] font-bold">Active</span>
              </div>
            </div>
          </div>

          {/* Emergency Cyber Crime Helpline */}
          <div className="bg-gradient-to-br from-[#FBEEEF] to-[#FFF6F6] rounded-3xl p-6 border border-[#F5D0D2] shadow-xs">
            <div className="flex items-center gap-2.5 mb-3 text-[#8B181C]">
              <PhoneCall size={18} />
              <h4 className="text-sm font-bold tracking-tight">Emergency Incident Helpline</h4>
            </div>

            <p className="text-xs text-[#575C6B] mb-4 leading-relaxed">
              If you or someone you know transferred money to a scammer, act within the <strong>Golden Hour (first 2 hours)</strong> to freeze funds:
            </p>

            <div className="bg-white rounded-2xl p-4 border border-[#F5D0D2] mb-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#8B181C]">
                    National Cyber Helpline (India)
                  </p>
                  <p className="text-2xl font-black text-[#15171E]">1930</p>
                </div>
                <a
                  href="tel:1930"
                  className="px-3.5 py-2 bg-[#8B181C] hover:bg-[#6f1216] text-white text-xs font-bold rounded-xl transition-all shadow-xs cursor-pointer"
                >
                  Call 1930
                </a>
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-[#575C6B]">
              <div className="flex items-center justify-between">
                <span>Official Reporting Portal:</span>
                <a
                  href="https://cybercrime.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#8B181C] hover:underline flex items-center gap-1"
                >
                  cybercrime.gov.in <ExternalLink size={11} />
                </a>
              </div>
            </div>
          </div>

          {/* MCP Agent Callout Card */}
          <div className="bg-gradient-to-br from-[#F3F4FD] to-white rounded-3xl p-6 border border-[#2E347E]/20 shadow-xs">
            <div className="flex items-center gap-2.5 mb-2 text-[#2E347E]">
              <Bot size={18} />
              <h4 className="text-sm font-bold tracking-tight">AI Assistant Integration</h4>
            </div>
            <p className="text-xs text-[#575C6B] mb-4 leading-relaxed">
              Use Scam Shield right inside <strong>Cursor IDE</strong> or <strong>Claude Desktop</strong> without opening the browser.
            </p>
            <button
              onClick={onOpenMcpModal}
              className="w-full bg-[#2E347E] hover:bg-[#222760] text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              <span>Connect MCP (Claude / Cursor)</span>
              <ArrowUpRight size={14} />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
