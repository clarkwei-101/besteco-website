import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useBodyScrollLock, useTranslationObject, useFocusTrap } from '@/hooks';
import { ChatBubbleIcon, XIcon, CheckIcon } from './Icons';

interface ChatMessage { role: 'user' | 'bot'; text: string; time: string }

interface QuickReply { label: string }

const LiveChat: React.FC = () => {
  const { t } = useTranslation();
  const greeting = t('liveChat.greeting');
  const botReply = t('liveChat.botReply');
  const quickReplies = useTranslationObject<QuickReply[]>('liveChat.quickReplies') ?? [];
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'bot', text: greeting, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
  ]);
  const [email, setEmail] = useState('');
  const [emailSent, setEmailSent] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useBodyScrollLock(open);
  useFocusTrap(panelRef, open);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Refresh the greeting line if the user switches language mid-session
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 0) {
        return [{ role: 'bot', text: greeting, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }];
      }
      const first = prev[0];
      if (first.role === 'bot' && first.text === greeting) return prev;
      const updated = [...prev];
      updated[0] = { ...first, text: greeting };
      return updated;
    });
  }, [greeting]);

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
    setTimeout(() => {
      const botMsg: ChatMessage = {
        role: 'bot',
        text: botReply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, botMsg]);
    }, 1200);
  };

  return (
    <>
      {/* Chat button — uses currentColor + theme-aware classes so it
          stays visible in both dark and light themes. */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-[var(--z-modal)] w-14 h-14 bg-sage-500 text-forest-950 rounded-full shadow-2xl flex items-center justify-center text-2xl hover:scale-105 active:scale-95 transition-transform"
        title="Live Chat"
        aria-label="Open live chat"
        style={{ display: open ? 'none' : 'flex' }}
      >
        <ChatBubbleIcon size={24} />
      </button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Live chat"
            tabIndex={-1}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setOpen(false);
            }}
            className="fixed bottom-6 right-6 z-[var(--z-modal)] w-80 sm:w-96 bg-[#0d0d0d] border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
            style={{ maxHeight: '80vh' }}
          >
            {/* Header */}
            <div className="bg-sage-500 text-forest-950 px-5 py-4 flex items-center justify-between shrink-0">
              <div>
                <div className="font-body font-semibold text-sm flex items-center gap-2">
                  BestEco Live
                </div>
                <div className="text-[10px] text-forest-950/60 font-body">besteco.info@bestinc.com.hk</div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close live chat"
                className="w-8 h-8 rounded-full bg-forest-950/15 flex items-center justify-center text-forest-950/70 hover:text-forest-950 transition-colors"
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
                      ? 'bg-sage-500 text-forest-950 rounded-br-md'
                      : 'bg-white/[0.07] text-white/90 rounded-bl-md'
                  }`}>
                    {msg.text}
                    <div className={`text-[9px] mt-1 ${msg.role === 'user' ? 'text-forest-950/55' : 'text-white/30'}`}>
                      {msg.time}
                    </div>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick replies */}
            <div className="px-4 pb-2 flex flex-wrap gap-1.5 shrink-0">
              {quickReplies.map((qr) => (
                <button
                  key={qr.label}
                  onClick={() => sendMessage(qr.label)}
                  className="text-[10px] font-body px-2.5 py-1 rounded-full border border-white/15 text-white/60 hover:text-white hover:border-white/30 transition-colors"
                >
                  {qr.label}
                </button>
              ))}
            </div>

            {/* Email follow-up */}
            {!emailSent && (
              <div className="px-4 pb-3 shrink-0">
                <div className="text-[10px] text-white/40 font-body mb-1.5 text-center">
                  {t('liveChat.followUpPrompt')}
                </div>
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t('liveChat.emailPlaceholder')}
                    aria-label={t('liveChat.emailPlaceholder')}
                    className="flex-1 bg-white/[0.06] border border-white/10 rounded-xl px-3 py-2 text-xs font-body text-white placeholder:text-white/30 outline-none focus:border-white/30 transition-colors"
                  />
                  <button
                    onClick={sendEmail}
                    className="px-4 py-2 bg-sage-500 text-forest-950 rounded-xl text-xs font-body font-semibold hover:bg-sage-400 transition-colors shrink-0"
                  >
                    {t('liveChat.send')}
                  </button>
                </div>
              </div>
            )}
            {emailSent && (
              <div className="px-4 pb-4 shrink-0 text-center text-[10px] text-[#6dbd6d] font-body flex items-center justify-center gap-1.5">
                <CheckIcon size={12} />
                {t('liveChat.emailSent')}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default LiveChat;
