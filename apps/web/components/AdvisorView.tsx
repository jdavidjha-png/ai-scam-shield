import React, { useState } from 'react';
import { 
  Lightbulb, 
  AlertOctagon, 
  CheckCircle2, 
  ArrowRight, 
  BookOpen, 
  FileCheck2,
  ChevronRight
} from 'lucide-react';

interface AdvisorViewProps {
  onAskQuestion: (question: string) => void;
}

export const AdvisorView: React.FC<AdvisorViewProps> = ({ onAskQuestion }) => {
  const [activeChecklist, setActiveChecklist] = useState<Record<string, boolean>>({
    simLock: false,
    upiLimit: true,
    twoFactor: true,
    unknownApk: true,
    callerId: false
  });

  const toggleCheck = (id: string) => {
    setActiveChecklist(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const goldenRules = [
    {
      title: 'UPI PIN is ONLY for Debiting (Sending) Money',
      desc: 'You never need to enter your UPI PIN to receive money, win cashback, or accept a refund. If someone asks for your PIN to "receive payment", it is 100% a scam.',
      tag: 'Critical Rule'
    },
    {
      title: 'There is NO SUCH THING as "Digital Arrest"',
      desc: 'Neither Police, CBI, ED, nor Customs ever arrest citizens or conduct trials over Skype or WhatsApp video calls. Real police summon in person with official documentation.',
      tag: 'Law & Rights'
    },
    {
      title: 'Inspect Official SMS Sender Headers',
      desc: 'Banks and utility discoms use registered alpha-numeric sender codes (e.g., AD-HDFCBK, VM-SBIINB). If a message claiming to be from your bank comes from a 10-digit mobile number (+91...), it is fraudulent.',
      tag: 'Verification'
    },
    {
      title: 'Never Install .APK Files Sent via WhatsApp or SMS',
      desc: 'Scammers send fake "wedding invites", "traffic challans", or "electricity update" APK files that take over your phone, read your SMS, and steal OTPs silently.',
      tag: 'Mobile Security'
    }
  ];

  const emergencyScenarios = [
    {
      q: 'I clicked a fake link and entered my banking password. What should I do right now?',
      urgency: 'Emergency (0-15 mins)'
    },
    {
      q: 'Money was debited from my account without my authorization. How do I initiate a chargeback?',
      urgency: 'Critical (0-2 hours)'
    },
    {
      q: 'I installed an unknown APK file from WhatsApp. How do I sanitize my phone?',
      urgency: 'High (Immediate)'
    },
    {
      q: 'Someone is blackmailing me on video call claiming to be CBI officer. Can they arrest me?',
      urgency: 'High (Psychological)'
    }
  ];

  const checks = [
    { id: 'upiLimit', label: 'Set a low daily UPI transaction limit (e.g. ₹10,000) on your primary bank account.' },
    { id: 'twoFactor', label: 'Enable App-based 2FA (Authenticator app) rather than SMS where supported.' },
    { id: 'unknownApk', label: 'Disable "Install unknown apps from this source" in Android settings.' },
    { id: 'simLock', label: 'Set a SIM card PIN to protect against SIM swap fraud.' },
    { id: 'callerId', label: 'Enable spam call filtering in your phone settings or via your telecom provider (Do Not Disturb).' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-1.5">
            <div className="w-10 h-10 rounded-2xl bg-[#FAF0DC] text-[#9C6511] flex items-center justify-center shadow-2xs shrink-0">
              <Lightbulb size={20} />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2E347E] tracking-tight">
              AI Security Advisor
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#575C6B]">
            Interactive cybersecurity guidelines, defensive playbooks, and personal safety checkups.
          </p>
        </div>

        <button
          onClick={() => onAskQuestion("What are the most essential rules to protect against cyber scams?")}
          className="px-4 py-2.5 bg-[#2E347E] hover:bg-[#23296B] text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer self-start w-full sm:w-auto"
        >
          <BookOpen size={14} />
          <span>Ask Advisor in Q&A</span>
        </button>
      </div>

      {/* Golden Rules Grid */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-[#575C6B]">
          The 4 Non-Negotiable Rules of Digital Defense
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {goldenRules.map((rule, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-[#E6E8EF] shadow-xs flex flex-col justify-between hover:border-[#2E347E]/30 transition-all duration-200"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-md bg-[#F3F4FD] text-[#2E347E] uppercase tracking-wider">
                    {rule.tag}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#8E92A0]">Rule #0{idx + 1}</span>
                </div>

                <h4 className="text-base font-bold text-[#15171E] mb-2 leading-snug">
                  {rule.title}
                </h4>

                <p className="text-xs text-[#575C6B] leading-relaxed">
                  {rule.desc}
                </p>
              </div>

              <div className="mt-4 pt-4 border-t border-[#E6E8EF]">
                <button
                  onClick={() => onAskQuestion(rule.title)}
                  className="text-xs font-bold text-[#2E347E] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Learn more about this rule</span>
                  <ChevronRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Two Column Section: Personal Security Checklist & Emergency Recovery FAQ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Security Checklist */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E8EF] shadow-xs">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-[#EBF7EE] text-[#1E7E34] flex items-center justify-center shadow-2xs">
              <FileCheck2 size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#15171E]">Personal Defense Checklist</h3>
              <p className="text-xs text-[#575C6B]">Tap to check off precautions you have already enabled</p>
            </div>
          </div>

          <div className="space-y-3">
            {checks.map((chk) => {
              const isChecked = activeChecklist[chk.id];
              return (
                <div
                  key={chk.id}
                  onClick={() => toggleCheck(chk.id)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                    isChecked
                      ? 'bg-[#F8FDF9] border-[#CDECD2]'
                      : 'bg-[#FAFBFD] border-[#E6E8EF] hover:bg-white'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border ${
                    isChecked ? 'bg-[#1E7E34] border-[#1E7E34] text-white' : 'border-[#C2C6D4] bg-white'
                  }`}>
                    {isChecked && <CheckCircle2 size={13} />}
                  </div>
                  <p className={`text-xs font-medium leading-relaxed ${isChecked ? 'text-[#1E7E34]' : 'text-[#15171E]'}`}>
                    {chk.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Emergency Recovery Scenarios */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E8EF] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-[#FBEEEF] text-[#8B181C] flex items-center justify-center shadow-2xs">
                <AlertOctagon size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#15171E]">Emergency Response Guide</h3>
                <p className="text-xs text-[#575C6B]">Select any scenario to ask our RAG knowledge database</p>
              </div>
            </div>

            <div className="space-y-2.5">
              {emergencyScenarios.map((scen, idx) => (
                <button
                  key={idx}
                  onClick={() => onAskQuestion(scen.q)}
                  className="w-full text-left p-3.5 rounded-2xl bg-[#FAFBFD] hover:bg-[#F3F4FD] border border-[#E6E8EF] hover:border-[#2E347E]/30 transition-all flex items-center justify-between gap-3 cursor-pointer group"
                >
                  <div>
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-white text-[#8B181C] border border-[#F5D0D2] uppercase tracking-wider mb-1 inline-block">
                      {scen.urgency}
                    </span>
                    <p className="text-xs font-bold text-[#15171E] group-hover:text-[#2E347E] transition-colors leading-snug">
                      {scen.q}
                    </p>
                  </div>
                  <ArrowRight size={15} className="text-[#8E92A0] group-hover:text-[#2E347E] group-hover:translate-x-1 transition-all shrink-0" />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E6E8EF] text-center">
            <span className="text-xs text-[#575C6B]">
              Need immediate official help? Call National Cyber Crime Helpline at <strong className="text-[#8B181C]">1930</strong>.
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};
