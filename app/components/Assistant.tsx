'use client';
import Link from 'next/link';
import { FormEvent, useMemo, useState } from 'react';
import { ArrowUpRight, MessageCircle, Send, X } from 'lucide-react';
import { faq } from '../data/site';

const prompts = ['How does explainability work?', 'Which modalities do you support?', 'Tell me about the demo', 'Is it HIPAA compliant?'];
function answer(question: string) {
  const text = question.toLowerCase();
  if (text.includes('explain') || text.includes('saliency') || text.includes('attention')) return faq.explain;
  if (text.includes('modality') || text.includes('scan') || text.includes('region')) return faq.modality;
  if (text.includes('demo') || text.includes('trial') || text.includes('pilot')) return faq.demo;
  if (text.includes('hipaa') || text.includes('compliance') || text.includes('soc')) return faq.hipaa;
  if (text.includes('deploy') || text.includes('timeline') || text.includes('install')) return faq.deploy;
  if (text.includes('clinician') || text.includes('review') || text.includes('loop')) return faq.clinician;
  return 'For a detailed answer, reach out at hello@imagingiq.ai or visit our contact page. I can help with explainability, modalities, deployment, compliance, or clinician workflow.';
}
export function Assistant() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<{ role: 'assistant' | 'user'; text: string }[]>([{ role: 'assistant', text: "Hi! I'm IQ Assistant. Ask me about ImagingIQ — explainability, modalities, deployment, or anything else. How can I help?" }]);
  const [typing, setTyping] = useState(false);
  const quickPrompts = useMemo(() => prompts.filter(item => !messages.some(message => message.text === item)).slice(0, 4), [messages]);
  function submit(event?: FormEvent, preset?: string) {
    event?.preventDefault();
    const text = (preset ?? question).trim();
    if (!text || typing) return;
    setMessages(current => [...current, { role: 'user', text }]); setQuestion(''); setTyping(true);
    window.setTimeout(() => { setMessages(current => [...current, { role: 'assistant', text: answer(text) }]); setTyping(false); }, 650);
  }
  return <>
    <button className={`assistant-bubble ${open ? 'is-open' : ''}`} aria-label={open ? 'Close IQ Assistant' : 'Open IQ Assistant'} onClick={() => setOpen(current => !current)}><MessageCircle size={24} /><span className="assistant-pulse" /></button>
    <aside className={`assistant-panel ${open ? 'is-open' : ''}`} aria-hidden={!open} aria-label="IQ Assistant">
      <div className="assistant-head"><div className="assistant-avatar">iq</div><div><strong>IQ Assistant</strong><span><i /> ONLINE</span></div><button aria-label="Close assistant" onClick={() => setOpen(false)}><X size={18} /></button></div>
      <div className="assistant-scroll">{messages.map((message, index) => <div className={`assistant-message ${message.role}`} key={`${message.role}-${index}`}>{message.text}</div>)}{typing && <div className="assistant-message assistant typing"><i /><i /><i /></div>}{messages.length <= 2 && !typing && <div className="assistant-prompts">{quickPrompts.map(prompt => <button key={prompt} onClick={() => submit(undefined, prompt)}>{prompt}<ArrowUpRight size={13} /></button>)}</div>}</div>
      <form className="assistant-form" onSubmit={submit}><textarea value={question} onChange={event => setQuestion(event.target.value)} onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); submit(); } }} placeholder="Ask anything about ImagingIQ…" rows={1} aria-label="Ask IQ Assistant" /><button type="submit" disabled={!question.trim()} aria-label="Send question"><Send size={16} /></button></form>
      <Link className="assistant-contact" href="/contact" onClick={() => setOpen(false)}>Talk to the team <ArrowUpRight size={13} /></Link>
    </aside>
  </>;
}
