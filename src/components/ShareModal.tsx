import React, { useState } from 'react';
import {
  X,
  Share2,
  Copy,
  Check,
  MessageCircle,
  Linkedin,
  Facebook,
  Mail
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ShareModal: React.FC = () => {
  const { isShareModalOpen, setIsShareModalOpen, selectedOpportunity, showToast } = useApp();
  const [copied, setCopied] = useState(false);

  if (!isShareModalOpen || !selectedOpportunity) return null;

  const shareUrl = window.location.href;
  const shareText = `Confira esta oportunidade: "${selectedOpportunity.title}" na ${selectedOpportunity.organizationName} (${selectedOpportunity.province}) no portal Oportunidades Moçambique!`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    showToast('Link copiado para a área de transferência!', 'success');
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShareWhatsApp = () => {
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`;
    window.open(url, '_blank');
  };

  const handleShareLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
    window.open(url, '_blank');
  };

  const handleShareFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    window.open(url, '_blank');
  };

  const handleShareEmail = () => {
    const url = `mailto:?subject=${encodeURIComponent('Oportunidade: ' + selectedOpportunity.title)}&body=${encodeURIComponent(shareText + '\n\n' + shareUrl)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 border border-slate-200 shadow-2xl relative">
        <button
          onClick={() => setIsShareModalOpen(false)}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-5">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-2">
            <Share2 className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Partilhar Oportunidade</h3>
          <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
            {selectedOpportunity.title}
          </p>
        </div>

        {/* Share buttons */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <button
            onClick={handleShareWhatsApp}
            className="p-3 rounded-2xl bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#128C7E] border border-[#25D366]/30 flex items-center justify-center gap-2 text-xs font-bold transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 fill-[#25D366] text-white" />
            <span>WhatsApp</span>
          </button>

          <button
            onClick={handleShareLinkedIn}
            className="p-3 rounded-2xl bg-[#0077b5]/10 hover:bg-[#0077b5]/20 text-[#0077b5] border border-[#0077b5]/30 flex items-center justify-center gap-2 text-xs font-bold transition-colors cursor-pointer"
          >
            <Linkedin className="w-4 h-4" />
            <span>LinkedIn</span>
          </button>

          <button
            onClick={handleShareFacebook}
            className="p-3 rounded-2xl bg-[#1877F2]/10 hover:bg-[#1877F2]/20 text-[#1877F2] border border-[#1877F2]/30 flex items-center justify-center gap-2 text-xs font-bold transition-colors cursor-pointer"
          >
            <Facebook className="w-4 h-4" />
            <span>Facebook</span>
          </button>

          <button
            onClick={handleShareEmail}
            className="p-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 flex items-center justify-center gap-2 text-xs font-bold transition-colors cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            <span>Email</span>
          </button>
        </div>

        {/* Copy Link Input */}
        <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-2">
          <input
            type="text"
            readOnly
            value={shareUrl}
            className="flex-1 bg-transparent text-xs text-slate-600 outline-none truncate"
          />
          <button
            onClick={handleCopyLink}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all ${
              copied
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copiado' : 'Copiar'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
