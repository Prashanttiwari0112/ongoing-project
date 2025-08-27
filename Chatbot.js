import React, { useState } from 'react';

export default function Chatbot(){
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  async function sendMessage(){
    if(!input.trim()) return;
    const userMsg = { sender:'You', text: input };
    setMessages(m=>[...m, userMsg]);
    setInput('');
    setOpen(true);

    const thinking = { sender:'AI', text:'...thinking...' };
    setMessages(m=>[...m, thinking]);

    try{
      const res = await fetch('/api/chat', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ message: input }) });
      const data = await res.json();
      setMessages(m=>{ const copy = [...m]; copy[copy.length-1] = { sender:'AI', text: data.reply || 'No reply' }; return copy; });
    }catch(e){
      setMessages(m=>{ const copy = [...m]; copy[copy.length-1] = { sender:'AI', text: 'Error connecting to server.' }; return copy; });
    }
  }

  return (
    <div>
      <button id="chatbot-btn" onClick={()=>setOpen(o=>!o)}>💬</button>
      {open && (
        <div id="chatbot-box" style={{display:'flex'}}>
          <div id="chatbot-header">AI Assistant</div>
          <div id="chatbot-messages">
            {messages.map((m,i)=>(<div key={i}><b>{m.sender}:</b> {m.text}</div>))}
          </div>
          <div id="chatbot-input">
            <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=> e.key==='Enter' && sendMessage()} placeholder="Ask about clubs/events..." />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
}
