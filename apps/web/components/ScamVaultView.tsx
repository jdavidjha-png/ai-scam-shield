import React, { useState } from 'react';
import { 
  Lock, 
  Search, 
  ArrowRight, 
  Zap
} from 'lucide-react';

interface ScamVaultViewProps {
  onAnalyzeSample: (text: string) => void;
}

export const ScamVaultView: React.FC<ScamVaultViewProps> = ({ onAnalyzeSample }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const vaultItems = [
    {
      id: 'sbi-kyc',
      title: 'Banking KYC Account Deactivation Scam',
      category: 'Banking Phishing',
      severity: 'CRITICAL',
      origin: 'SMS / Smishing',
      sampleText: 'Dear Customer, your SBI account will be blocked today due to pending PAN-Aadhaar KYC. Please click http://sbi-kyc-verify-portal.online immediately to update details.',
      tactics: ['Urgent 24hr threat', 'Spoofed domain (.online / .xyz)', 'Harvests NetBanking user ID & OTP'],
      prevention: 'Banks never send SMS with external links to update KYC. Always visit your home branch or official YONO app.'
    },
    {
      id: 'digital-arrest',
      title: 'Digital Arrest / Fake Law Enforcement Video Call',
      category: 'Extortion',
      severity: 'CRITICAL',
      origin: 'Skype / WhatsApp Video',
      sampleText: 'This is DCP Cyber Crime Mumbai. A parcel containing 16 grams of narcotics and counterfeit credit cards has been intercepted with your Aadhaar ID. You are placed under digital arrest. Stay on video call or face SWAT raid.',
      tactics: ['Uniform impersonation', 'Forged Supreme Court / CBI seals', 'Coercion to transfer funds for "verification"'],
      prevention: 'Indian law does not recognize "Digital Arrest". Police/CBI never hold video trials or demand bank transfers.'
    },
    {
      id: 'telegram-job',
      title: 'Prepaid Task / YouTube Like Work-From-Home Scam',
      category: 'Job & Investment',
      severity: 'HIGH',
      origin: 'Telegram / WhatsApp',
      sampleText: 'Congratulations! You are shortlisted for Part-Time Reviewer job. Earn Rs. 150 per YouTube like. Initial payment sent. Now deposit Rs. 5,000 to unlock VIP crypto rebate task earning Rs. 8,500.',
      tactics: ['Initial ₹150 bait payout', 'Telegram group with fake winner screenshots', 'Refusal to refund principal'],
      prevention: 'Legitimate employers never ask you to pay money to get paid. Any prepaid task is 100% fraud.'
    },
    {
      id: 'electricity-bill',
      title: 'Electricity Bill Night Disconnection Phishing',
      category: 'Utility Phishing',
      severity: 'HIGH',
      origin: 'Bulk SMS',
      sampleText: 'Dear customer, electricity power will be disconnected at 9:30 PM tonight by electric officer. Bill unpaid. Immediately call officer at 9811223344 or install our bill update APK.',
      tactics: ['Evening timing (creates panic when offices close)', 'Personal 10-digit number', 'Malicious APK screen-share app'],
      prevention: 'Electricity discoms send official messages via registered sender IDs (e.g., BR-BSES) and never ask to call personal numbers.'
    },
    {
      id: 'customs-parcel',
      title: 'FedEx / Customs Contraband Parcel Blackmail',
      category: 'Courier Impersonation',
      severity: 'HIGH',
      origin: 'IVR Robocall',
      sampleText: 'Your courier parcel #FX-8891 to Thailand was rejected by customs due to illegal drugs and 5 fake passports inside. Transferring you to Customs Investigation Department.',
      tactics: ['Automated robocall', 'Fake transfer to "customs officers"', 'Extortion to avoid FIR'],
      prevention: 'Courier companies do not facilitate criminal investigations over phone calls. Report immediately to 1930.'
    },
    {
      id: 'ap-apk-malware',
      title: 'Wedding Invitation / Challan APK Malware',
      category: 'Malware & Spyware',
      severity: 'CRITICAL',
      origin: 'WhatsApp Attachment',
      sampleText: 'Hey! Attached is my wedding invitation card and venue location details. Download and open wedding_invite_2024.apk to view.',
      tactics: ['Hidden Android APK file', 'Requests SMS reading & Accessibility permissions', 'Intercepts bank OTPs in background'],
      prevention: 'Never install an APK file received over WhatsApp. Wedding cards or traffic challans are never APK applications.'
    }
  ];

  const categories = ['All', 'Banking Phishing', 'Extortion', 'Job & Investment', 'Utility Phishing', 'Courier Impersonation', 'Malware & Spyware'];

  const filteredItems = vaultItems.filter((item) => {
    const matchesSearch = 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sampleText.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-1.5">
            <div className="w-10 h-10 rounded-2xl bg-[#F3F4FD] text-[#2E347E] flex items-center justify-center shadow-2xs shrink-0">
              <Lock size={20} />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2E347E] tracking-tight">
              Scam Vault & Threat Intel
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#575C6B]">
            Verified archive of active scam scripts, fraud modalities, and defense playbooks.
          </p>
        </div>

        <div className="text-xs font-semibold text-[#575C6B] bg-white border border-[#E6E8EF] px-3.5 py-2 rounded-xl shadow-2xs self-start md:self-auto">
          Showing <span className="text-[#2E347E] font-bold">{filteredItems.length}</span> documented threats
        </div>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col gap-3">
        <div className="relative w-full">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8E92A0]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by keywords, scam type, fake domains, or tactics..."
            className="w-full bg-white border border-[#E6E8EF] text-[#15171E] placeholder:text-[#8E92A0] text-sm font-medium rounded-2xl py-3 pl-11 pr-4 shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#2E347E]/20"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 w-full">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs font-bold px-3 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                selectedCategory === cat
                  ? 'bg-[#2E347E] text-white shadow-xs'
                  : 'bg-white hover:bg-[#F3F4FD] text-[#575C6B] border border-[#E6E8EF]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Vault Entries */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-3xl p-5 sm:p-7 border border-[#E6E8EF] shadow-xs flex flex-col justify-between hover:border-[#2E347E]/30 transition-all duration-200 group min-w-0"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#FBEEEF] text-[#8B181C] border border-[#F5D0D2] uppercase tracking-wider">
                  {item.severity}
                </span>
                <span className="text-xs font-semibold text-[#8E92A0]">
                  Channel: {item.origin}
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-[#15171E] group-hover:text-[#2E347E] transition-colors mb-2">
                {item.title}
              </h3>

              {/* Sample Scam Text Box */}
              <div className="bg-[#FAFBFD] p-3.5 rounded-2xl border border-[#E6E8EF] mb-4">
                <p className="text-[10px] font-bold text-[#8E92A0] uppercase tracking-wider mb-1">
                  Sample Message / Script:
                </p>
                <p className="font-mono text-xs text-[#15171E] leading-relaxed [overflow-wrap:anywhere]">
                  &ldquo;{item.sampleText}&rdquo;
                </p>
              </div>

              {/* Red Flags List */}
              <div className="mb-4">
                <p className="text-xs font-bold text-[#575C6B] uppercase tracking-wider mb-2">
                  Key Red Flags:
                </p>
                <ul className="space-y-1.5 text-xs text-[#15171E]">
                  {item.tactics.map((tac, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Zap size={13} className="text-[#8B181C] shrink-0 mt-0.5" />
                      <span>{tac}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Defense Guide */}
              <div className="p-3 rounded-xl bg-[#EBF7EE] border border-[#CDECD2] text-xs text-[#1E7E34] font-medium leading-relaxed mb-4">
                <strong>Defense:</strong> {item.prevention}
              </div>
            </div>

            <div className="pt-4 border-t border-[#E6E8EF] flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#575C6B]">{item.category}</span>
              <button
                onClick={() => onAnalyzeSample(item.sampleText)}
                className="text-xs font-bold px-3.5 py-2 rounded-xl bg-[#2E347E] hover:bg-[#23296B] text-white flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer active:scale-95"
              >
                <span>Test in Analyzer</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
