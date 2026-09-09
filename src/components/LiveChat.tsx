import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useBodyScrollLock } from '@/hooks';
import { ChatBubbleIcon, XIcon, CheckIcon } from './Icons';

interface ChatMessage { role: 'user' | 'bot'; text: string; time: string }

const INITIAL_REPLIES = [
  '您好！感谢您对百市生态的兴趣。请问有什么可以帮助您的？',
  'Hello! Thank you for reaching out to BestEco. How can I help you today?',
];

const QUICK_REPLIES = [
  { label: '产品报价 / Product Quote', labelEn: 'Product pricing' },
  { label: '合作洽谈 / Partnership', labelEn: 'Partnership inquiry' },
  { label: '样品申请 / Sample Request', labelEn: 'Request samples' },
  { label: '技术咨询 / Technical Info', labelEn: 'Technical questions' },
];

const LiveChat: React.FC = () => {
  const { i18n } = useTranslation();
  const isEn = i18n.language.startsWith('en');
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'bot', text: INITIAL_REPLIES[isEn ? 1 : 0], time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
  ]);
  const [email, setEmail] = useState('');
  const [emailSent, setEmailSent] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useBodyScrollLock(open);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendEmail = () => {
    if (!email || !email.includes('@')) return;
    setEmailSent(true);
    setTimeout(() => {
      setEmailSent(false);
      setOpen(false);
    }, 3000);
  };

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = {
      role: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages(prev => [...prev, userMsg]);
    // Simulate bot reply
    setTimeout(() => {
      const botMsg: ChatMessage = {
        role: 'bot',
        text: isEn
          ? 'Thank you for your message! Our team will respond within 24 hours. You can also email us directly at besteco.info@bestinc.com.hk'
          : '感谢您的留言！我们的团队将在 24 小时内回复。您也可以直接发送邮件至 besteco.info@bestinc.com.hk',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, botMsg]);
    }, 1200);
  };

  return (
    <>
      {/* Chat button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-[var(--z-modal)] w-14 h-14 bg-white text-black rounded-full shadow-2xl flex items-center justify-center text-2xl hover:scale-105 transition-transform"
        title="Live Chat"
        style={{ display: open ? 'none' : 'flex' }}
      >
        <ChatBubbleIcon size={24} />
      </button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-[var(--z-modal)] w-80 sm:w-96 bg-[#0d0d0d] border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
            style={{ maxHeight: '80vh' }}
          >
            {/* Header */}
            <div className="bg-white text-black px-5 py-4 flex items-center justify-between shrink-0">
              <div>
                <div className="font-body font-medium text-sm flex items-center gap-2">
                  BestEco Live
                </div>
                <div className="text-[10px] text-black/50 font-body">besteco.info@bestinc.com.hk</div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center text-black/60 hover:text-black transition-colors"
              >
                <XIcon size={14} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3" style={{ minHeight: 240 }}>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-xs font-body leading-snug ${
                    msg.role === 'user'
                      ? 'bg-white text-black rounded-br-md'
                      : 'bg-white/[0.07] text-white/90 rounded-bl-md'
                  }`}>
                    {msg.text}
                    <div className={`text-[9px] mt-1 ${msg.role === 'user' ? 'text-black/40' : 'text-white/30'}`}>
                      {msg.time}
                    </div>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick replies */}
            <div className="px-4 pb-2 flex flex-wrap gap-1.5 shrink-0">
              {QUICK_REPLIES.map((qr) => (
                <button
                  key={qr.label}
                  onClick={() => sendMessage(qr.label)}
                  className="text-[10px] font-body px-2.5 py-1 rounded-full border border-white/15 text-white/60 hover:text-white hover:border-white/30 transition-colors"
                >
                  {isEn ? qr.labelEn : qr.label}
                </button>
              ))}
            </div>

            {/* Email follow-up */}
            {!emailSent && (
              <div className="px-4 pb-3 shrink-0">
                <div className="text-[10px] text-white/40 font-body mb-1.5 text-center">
                  {isEn ? 'Or leave your email for a callback:' : '留下邮箱，客服回电：'}
                </div>
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={isEn ? 'your@email.com' : 'your@email.com'}
                    className="flex-1 bg-white/[0.06] border border-white/10 rounded-xl px-3 py-2 text-xs font-body text-white placeholder:text-white/30 outline-none focus:border-white/30 transition-colors"
                  />
                  <button
                    onClick={sendEmail}
                    className="px-4 py-2 bg-white text-black rounded-xl text-xs font-body font-medium hover:bg-white/90 transition-colors shrink-0"
                  >
                    {isEn ? 'Send' : '发送'}
                  </button>
                </div>
              </div>
            )}
            {emailSent && (
              <div className="px-4 pb-4 shrink-0 text-center text-[10px] text-[#6dbd6d] font-body flex items-center justify-center gap-1.5">
                <CheckIcon size={12} />
                {isEn ? 'Email sent! We\'ll be in touch soon.' : '已发送，我们会尽快联系您！'}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default LiveChat;
