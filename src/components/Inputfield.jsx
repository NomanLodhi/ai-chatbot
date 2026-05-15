import React, { useEffect, useRef, useState } from 'react'

const api_key = import.meta.env.VITE_API_KEY;

function Inputfield() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]); // { role: 'user'|'assistant', content: string }
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  // Auto-scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendPrompt = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const userMsg = { role: 'user', content: trimmed };
    const updatedMessages = [...messages, userMsg];

    setMessages(updatedMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${api_key}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free',
          messages: updatedMessages, 
        }),
      });

      const data = await res.json();
      const aiMsg = { role: 'assistant', content: data.choices[0].message.content };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: '⚠️ Something went wrong. Please try again.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-amber-50">

      
      <div className="px-4 py-3 bg-white border-b border-orange-200 flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-orange-400 flex items-center justify-center text-white text-sm font-semibold">AI</div>
        <span className="font-medium text-orange-900 text-sm">Assistant</span>
        {loading && <span className="ml-auto text-xs text-orange-400 animate-pulse">typing...</span>}
      </div>

      
      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">

        {messages.length === 0 && (
          <p className="text-center text-orange-300 text-sm mt-10 select-none">
            Send a message to start chatting
          </p>
        )}

        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[72%] px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap
              ${msg.role === 'user'
                ? 'bg-orange-400 text-white rounded-tl-2xl rounded-tr-sm rounded-br-2xl rounded-bl-2xl'
                : 'bg-white text-orange-900 border border-orange-100 rounded-tl-sm rounded-tr-2xl rounded-br-2xl rounded-bl-2xl'
              }`}>
              {msg.content}
            </div>
          </div>
        ))}

      
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-orange-100 text-orange-400 px-4 py-2.5 text-sm rounded-tl-sm rounded-tr-2xl rounded-br-2xl rounded-bl-2xl flex gap-1 items-center">
              <span className="animate-bounce [animation-delay:0ms]">•</span>
              <span className="animate-bounce [animation-delay:150ms]">•</span>
              <span className="animate-bounce [animation-delay:300ms]">•</span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      
      <form
        onSubmit={sendPrompt}
        className="flex items-center gap-2 px-4 py-3 bg-white border-t border-orange-200"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          disabled={loading}
          className="flex-1 bg-orange-50 border border-orange-200 rounded-full px-4 py-2 text-sm text-orange-900 placeholder-orange-300 outline-none focus:ring-2 focus:ring-orange-300 disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="w-9 h-9 bg-orange-400 hover:bg-orange-500 disabled:opacity-40 rounded-full flex items-center justify-center transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-4 h-4 translate-x-0.5">
            <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
          </svg>
        </button>
      </form>

    </div>
  )
}

export default Inputfield