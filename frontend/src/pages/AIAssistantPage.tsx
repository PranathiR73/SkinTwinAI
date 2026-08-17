import React, { useState, useEffect, useRef } from 'react';
import {
  MessageSquareText, Send, Sparkles, User, BookOpen,
  ShieldCheck, AlertTriangle, RefreshCw, HelpCircle
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { MedicalDisclaimer } from '../components/common/MedicalDisclaimer';
import { aiService, authService } from '../services';
import { AIChatMessage } from '../types';

interface AIAssistantPageProps {
  initialQuery?: string;
}

export const AIAssistantPage: React.FC<AIAssistantPageProps> = ({ initialQuery }) => {
  const user = authService.getStoredUser();
  const [messages, setMessages] = useState<AIChatMessage[]>([
    {
      role: 'assistant',
      content: `Hello ${user?.name || 'Pranathi'}! I am SkinTwin AI, your personalized skincare digital twin companion. I have active context on your combination profile, current AM/PM routine, and tracked observations. How can I help you today?`,
      timestamp: 'Just now',
      sources: ['SkinTwin Curated Knowledge Base']
    }
  ]);
  const [inputMessage, setInputMessage] = useState(initialQuery || '');
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || loading) return;

    const userMsg: AIChatMessage = {
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setLoading(true);

    try {
      const res = await aiService.chat(text, messages);
      const assistantMsg: AIChatMessage = {
        role: 'assistant',
        content: res.response,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sources: res.sources
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (err: any) {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: 'I encountered an issue processing your request. Please try again.',
          timestamp: 'Now'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const suggestedQuestions = [
    'Explain my current skincare routine synergy.',
    'What does Niacinamide generally do for my skin barrier?',
    'Can I use Salicylic Acid and Retinol together in the same routine?',
    'Do I have acne or eczema?', // Medical limitation test
    'What does an unknown_ingredient_xyz do?', // Non-hallucination test
  ];

  return (
    <div className="space-y-6 animate-in fade-in max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-skin-200">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <Badge variant="sage">Twin Context Injected</Badge>
            <span className="text-xs text-stone-500">RAG Grounded • Non-Diagnostic</span>
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-stone-900">
            SkinTwin AI Skincare Assistant
          </h1>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setMessages([messages[0]])}
          icon={<RefreshCw className="w-3.5 h-3.5" />}
        >
          Reset Chat
        </Button>
      </div>

      {/* Chat Messages Container */}
      <Card className="flex-1 p-4 md:p-6 overflow-y-auto space-y-4 bg-white/90 shadow-sm border-skin-200">
        {messages.map((msg, idx) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={idx}
              className={`flex gap-3 max-w-2xl ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-sm text-xs font-bold ${
                  isUser ? 'bg-skin-800 text-white' : 'bg-skin-200 text-skin-900'
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
              </div>

              <div className="space-y-1.5">
                <div
                  className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    isUser
                      ? 'bg-skin-700 text-white rounded-tr-none'
                      : 'bg-skin-50/80 border border-skin-100 text-stone-800 rounded-tl-none'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.content}</p>
                </div>

                {/* Grounded Source Citations */}
                {!isUser && msg.sources && msg.sources.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-0.5 text-[11px] text-stone-500">
                    <BookOpen className="w-3 h-3 text-skin-600" />
                    <span className="font-medium">Sources:</span>
                    {msg.sources.map((s, sIdx) => (
                      <span key={sIdx} className="px-2 py-0.5 rounded-md bg-stone-100 border border-stone-200 text-stone-600">
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex gap-3 max-w-lg mr-auto">
            <div className="w-8 h-8 rounded-xl bg-skin-200 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-skin-800 animate-spin" />
            </div>
            <div className="p-4 rounded-2xl bg-skin-50 border border-skin-100 text-xs text-stone-500 italic">
              Retrieving knowledge base documents and checking safety constraints...
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </Card>

      {/* Suggested Prompts & Input Box */}
      <div className="space-y-3">
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {suggestedQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(q)}
              className="px-3 py-1.5 rounded-full bg-white border border-skin-200 text-xs text-stone-700 hover:border-skin-400 hover:bg-skin-50 shrink-0 transition-colors cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        <div className="relative flex items-center">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSendMessage();
            }}
            placeholder="Ask SkinTwin about ingredients, routine layering, or barrier health..."
            className="w-full pl-4 pr-12 py-3 rounded-2xl border border-skin-300 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-skin-400/50 shadow-sm"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={!inputMessage.trim() || loading}
            className="absolute right-2.5 p-2 rounded-xl bg-skin-700 hover:bg-skin-800 text-white disabled:opacity-40 transition-all cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

        <MedicalDisclaimer compact />
      </div>
    </div>
  );
};
