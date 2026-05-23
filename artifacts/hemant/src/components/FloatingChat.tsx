import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";

export function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (message.trim()) {
      setMessage("");
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-4">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="w-80 glass-card overflow-hidden"
          >
            <div className="bg-primary/10 border-b border-primary/20 px-5 py-4 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-primary font-semibold">Live Support</p>
                <p className="text-xs text-muted-foreground/70 mt-0.5">Typically replies within minutes</p>
              </div>
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            </div>

            <div className="p-5 h-56 flex flex-col">
              <div className="flex-1 flex items-start">
                <div className="max-w-[80%]">
                  <div className="bg-card border border-border/30 rounded-sm rounded-tl-none px-4 py-3">
                    <p className="text-sm text-foreground font-light leading-relaxed">
                      Welcome to Hemant. How may we assist you today?
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground/50 mt-1.5 ml-1">Support Team</p>
                </div>
              </div>
            </div>

            <div className="border-t border-border/20 px-4 py-3 flex items-center gap-3">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type your message..."
                className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/40 outline-none"
                data-testid="input-chat-message"
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSend}
                className="w-8 h-8 bg-primary flex items-center justify-center text-primary-foreground flex-shrink-0"
                data-testid="button-chat-send"
              >
                <Send size={13} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-16 h-16 bg-primary flex items-center justify-center text-primary-foreground shadow-2xl"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        data-testid="button-floating-chat"
      >
        <motion.span
          className="absolute inset-0 bg-primary rounded-none"
          animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={22} />
            </motion.span>
          ) : (
            <motion.span
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle size={22} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
