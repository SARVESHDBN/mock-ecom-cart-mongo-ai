
import React, { useEffect, useRef, useState } from 'react';
import api from '../api';

export default function ChatWidget() {
  const [open, setOpen] = useState(true);
  const [msgs, setMsgs] = useState([{ from: 'bot', text: 'Hi! Ask me about sizes, brands, quality, or warranty.' }]);
  const [draft, setDraft] = useState('');
  const bodyRef = useRef(null);

  async function send() {
    const text = draft.trim();
    if (!text) return;
    setMsgs(m => [...m, { from: 'me', text }]);
    setDraft('');
    const res = await api.assist(text);
    setMsgs(m => [...m, { from: 'bot', text: res.reply || 'Sorry, I did not get that.' }]);
  }

  useEffect(() => { bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' }); }, [msgs]);

  if (!open) return <button className="btn floating" onClick={()=>setOpen(true)}>Chat</button>;

  return (
    <div className="chatbox">
      <header className="row" style={{justifyContent:'space-between'}}>
        <span>Shopping Assistant</span>
        <button className="btn" onClick={()=>setOpen(false)}>–</button>
      </header>
      <div ref={bodyRef} className="chatbody">
        {msgs.map((m,i)=>(<div key={i} className={"bubble " + (m.from==='me'?'me':'bot')}>{m.text}</div>))}
      </div>
      <div className="chatinput">
        <input value={draft} onChange={e=>setDraft(e.target.value)} placeholder="Ask about size, brand, warranty…" onKeyDown={e=> e.key==='Enter' && send()} />
        <button className="btn" onClick={send}>Send</button>
      </div>
    </div>
  );
}
