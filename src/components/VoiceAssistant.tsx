import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Send, Volume2, User, Bot, Languages, X } from 'lucide-react';
import { geminiService } from '../services/gemini';

export const VoiceAssistant = () => {
  const [messages, setMessages] = useState<{role: 'user' | 'bot', content: string}[]>([
    { role: 'bot', content: 'I am your AGRI AI assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [language, setLanguage] = useState('English');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const resp = await geminiService.askAssistant(userMsg, language);
      setMessages(prev => [...prev, { role: 'bot', content: resp.reply }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', content: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  const toggleListening = () => {
    // Simple mock for voice recognition
    if (!isListening) {
      setIsListening(true);
      // In a real app, use SpeechRecognition API
      setTimeout(() => {
        setIsListening(false);
        // setInput('How to control pests in my rice field?');
      }, 3000);
    } else {
      setIsListening(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] bg-gray-50 lg:h-screen">
      {/* Header */}
      <header className="bg-white p-4 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-emerald-100 rounded-2xl flex items-center justify-center text-xl">
            🌱
          </div>
          <div>
            <h2 className="font-bold text-gray-900 uppercase">Agri AI Assistant</h2>
            <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest flex items-center">
              <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse" />
              Online
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2 bg-gray-100 px-3 py-1.5 rounded-full">
          <Languages size={14} className="text-gray-500" />
          <select 
            className="bg-transparent text-xs font-bold text-gray-700 outline-none"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option>English</option>
            <option>Hindi</option>
            <option>Tamil</option>
            <option>Telugu</option>
            <option>Kannada</option>
          </select>
        </div>
      </header>

      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-emerald-600 text-white rounded-tr-none' 
                  : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
              }`}>
                {msg.content}
                {msg.role === 'bot' && (
                  <button className="mt-2 block text-emerald-600">
                    <Volume2 size={16} />
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-gray-100 flex space-x-1">
              <motion.div 
                animate={{ scale: [1, 1.5, 1] }} 
                transition={{ repeat: Infinity, duration: 1 }}
                className="w-1.5 h-1.5 bg-emerald-400 rounded-full" 
              />
              <motion.div 
                animate={{ scale: [1, 1.5, 1] }} 
                transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
                className="w-1.5 h-1.5 bg-emerald-400 rounded-full" 
              />
              <motion.div 
                animate={{ scale: [1, 1.5, 1] }} 
                transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
                className="w-1.5 h-1.5 bg-emerald-400 rounded-full" 
              />
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-gray-100 pb-24 lg:pb-4">
        <div className="flex items-center space-x-2 bg-gray-50 p-2 rounded-2xl border border-gray-200">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={toggleListening}
            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
              isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-emerald-100 text-emerald-600'
            }`}
          >
            <Mic size={24} />
          </motion.button>
          <input 
            type="text"
            placeholder={isListening ? "Listening..." : "Type your question..."}
            className="flex-1 bg-transparent px-2 text-sm outline-none font-medium"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button 
            disabled={!input.trim() || loading}
            onClick={handleSend}
            className="w-12 h-12 bg-emerald-600 text-white rounded-xl flex items-center justify-center disabled:opacity-50 disabled:bg-gray-300"
          >
            <Send size={20} />
          </button>
        </div>
        
        {/* Suggestion Chips */}
        <div className="flex space-x-2 overflow-x-auto mt-3 no-scrollbar pb-1">
          {['Best crop for June?', 'Pest in Tomato', 'Mandi Rates', 'Soil Health'].map(chip => (
            <button 
              key={chip}
              onClick={() => setInput(chip)}
              className="whitespace-nowrap px-4 py-1.5 bg-white border border-gray-200 rounded-full text-[10px] font-bold text-gray-500 hover:border-emerald-500 hover:text-emerald-600 transition-colors"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
