import { useState } from 'react';
import { X, Phone, Mail, Send, CheckCircle } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'call' | 'demo' | 'waitlist' | 'investor';
}

export default function ContactModal({ isOpen, onClose, type }: ContactModalProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const config = {
    call: {
      title: 'Schedule a Call',
      subtitle: 'Speak with our team directly.',
      cta: 'Request a Call',
      icon: Phone,
    },
    demo: {
      title: 'Request a Demo',
      subtitle: 'See Parts Hero in action.',
      cta: 'Request Demo',
      icon: Send,
    },
    waitlist: {
      title: 'Join the Waitlist',
      subtitle: 'Be among the first to access Parts Hero.',
      cta: 'Join Waitlist',
      icon: CheckCircle,
    },
    investor: {
      title: 'Investor Information',
      subtitle: 'Download our investor overview or schedule a call.',
      cta: 'Request Investor Pack',
      icon: Mail,
    },
  };

  const { title, subtitle, cta, icon: Icon } = config[type];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEmail('');
      setName('');
      setCompany('');
      onClose();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4" onClick={onClose}>
      <div
        className="bg-[#0F172A] border border-white/10 rounded-2xl p-8 w-full max-w-md shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors">
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mx-auto mb-3">
            <Icon className="w-6 h-6 text-cyan-400" />
          </div>
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <p className="text-sm text-gray-400 mt-1">{subtitle}</p>
        </div>

        {submitted ? (
          <div className="text-center py-6">
            <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
            <p className="text-lg font-semibold text-white">Thank you!</p>
            <p className="text-sm text-gray-400">We will be in touch soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-cyan-400/50 outline-none transition-all"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-cyan-400/50 outline-none transition-all"
            />
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Company (optional)"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-cyan-400/50 outline-none transition-all"
            />
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold py-3 rounded-xl hover:brightness-110 transition-all"
            >
              {cta}
            </button>
          </form>
        )}

        <div className="mt-4 pt-4 border-t border-white/5 text-center">
          <p className="text-xs text-gray-500">Or reach us directly:</p>
          <p className="text-sm text-cyan-400 mt-1">info@orkaailabs.com</p>
        </div>
      </div>
    </div>
  );
}
