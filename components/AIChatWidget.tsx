'use client'

import { useState, useRef, useEffect } from 'react'
import { X, Send, Loader2, Sparkles } from 'lucide-react'
import { useT } from '@/lib/i18n/context'
import { DEMO } from '@/lib/demo'
import { track } from '@/lib/analytics'

interface Msg { role: 'user' | 'assistant'; text: string }

function intent(s: string): string {
  const t = s.toLowerCase()
  if (/(book|reserv|table|брон|стол|κράτηση|τραπέζι)/.test(t)) return 'book'
  if (/(vegan|vegetar|веган|вегетар|χορτοφ|νηστ)/.test(t)) return 'vegan'
  if (/(hour|open|when|время|часы|когда|ώρα|ανοιχτ)/.test(t)) return 'hours'
  if (/(where|location|address|direction|map|где|адрес|карт|πού|διεύθυνση)/.test(t)) return 'location'
  if (/(menu|food|dish|eat|меню|блюд|еда|μενού|πιάτο|φαγητό)/.test(t)) return 'menu'
  if (/(hello|^hi|hey|привет|γεια)/.test(t)) return 'greeting'
  return 'fallback'
}

const SEEN_KEY = 'lr_chat_seen'

export default function AIChatWidget() {
  const { t } = useT()
  const [open, setOpen] = useState(false)
  const [returning, setReturning] = useState(false)
  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const [leadOpen, setLeadOpen] = useState(false)
  const [leadDone, setLeadDone] = useState(false)
  const [lead, setLead] = useState({ name: '', phone: '' })
  const end = useRef<HTMLDivElement>(null)
  const openedOnce = useRef(false)

  useEffect(() => {
    try { if (localStorage.getItem(SEEN_KEY)) setReturning(true) } catch {}
  }, [])

  // Greeting (skips the long intro for returning visitors), + track open once.
  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ role: 'assistant', text: returning ? t('chat.greetingBack') : t('chat.greeting') }])
    }
    if (open && !openedOnce.current) {
      openedOnce.current = true
      track('chat_open', { returning })
      try { localStorage.setItem(SEEN_KEY, '1') } catch {}
    }
  }, [open, messages.length, returning, t])

  useEffect(() => { if (open) end.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, open])

  const send = (text: string) => {
    const msg = text.trim()
    if (!msg) return
    setInput('')
    setMessages((m) => [...m, { role: 'user', text: msg }])
    setThinking(true)
    setTimeout(() => {
      setMessages((m) => [...m, { role: 'assistant', text: t(`chat.r.${intent(msg)}`) }])
      setThinking(false)
      setMessages((m) => {
        const userCount = m.filter((x) => x.role === 'user').length
        if (userCount >= 1 && !leadOpen && !leadDone) {
          setTimeout(() => {
            setMessages((mm) => [...mm, { role: 'assistant', text: t('chat.leadPrompt') }])
            setLeadOpen(true)
          }, 700)
        }
        return m
      })
    }, 600)
  }

  const submitLead = () => {
    if (!lead.name || !lead.phone) return
    setLeadDone(true)
    setLeadOpen(false)
    track('chat_lead_captured', {})
    setMessages((m) => [
      ...m,
      { role: 'assistant', text: t('chat.leadDone', { name: lead.name }) },
      { role: 'assistant', text: t('chat.transcript') },
    ])
  }

  // Escalation carries context (the visitor's messages) to WhatsApp.
  const context = messages.filter((m) => m.role === 'user').map((m) => m.text).join(' · ').slice(0, 160)
  const waHref = `https://wa.me/${DEMO.whatsapp}?text=${encodeURIComponent(`Hi! I was chatting on your site${context ? ` about: ${context}` : ''}.`)}`

  const quick = ['chat.q.menu', 'chat.q.hours', 'chat.q.book', 'chat.q.vegan']

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        className="ai-pulse fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105"
        style={{ background: 'linear-gradient(135deg, var(--terra), #e0a24a)' }}
        aria-label="AI assistant"
      >
        {open ? <X size={22} /> : <Sparkles size={22} />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[348px] max-w-[calc(100vw-24px)] rounded-md shadow-2xl flex flex-col overflow-hidden" style={{ background: 'var(--paper)', border: '1px solid var(--line)' }}>
          {/* Header */}
          <div className="px-4 py-3 flex items-center gap-3 text-white" style={{ background: 'var(--dark)' }}>
            <span className="ai-glow w-9 h-9 rounded-md flex items-center justify-center shrink-0"><Sparkles size={17} /></span>
            <div className="flex-1">
              <div className="font-semibold text-sm">{t('chat.header')}</div>
              <div className="text-xs flex items-center gap-1.5" style={{ color: 'rgba(255,255,255,0.6)' }}>
                <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: '#4ade80' }} /> {t('chat.status')}
              </div>
            </div>
            <a href={waHref} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { from: 'chat_header' })} className="text-[11px] underline underline-offset-2" style={{ color: 'rgba(255,255,255,0.8)' }}>
              {t('chat.escalate')}
            </a>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 max-h-80" style={{ background: 'var(--cream)' }}>
            {messages.map((m, idx) => (
              <div key={idx} className={`chat-message-enter max-w-[86%] px-3 py-2 rounded-md text-sm leading-relaxed ${m.role === 'assistant' ? 'self-start text-[var(--ink)]' : 'self-end text-white'}`} style={m.role === 'assistant' ? { background: 'var(--paper)', border: '1px solid var(--line)' } : { background: 'var(--terra)' }}>
                {m.text}
              </div>
            ))}
            {thinking && <div className="self-start px-3 py-2 rounded-md text-sm text-[var(--ink-3)] flex items-center gap-1" style={{ background: 'var(--paper)', border: '1px solid var(--line)' }}><Loader2 size={12} className="animate-spin" /> …</div>}
            {leadOpen && !leadDone && (
              <div className="self-start rounded-md p-3 flex flex-col gap-2 w-full chat-message-enter" style={{ background: 'var(--paper)', border: '1px solid var(--line)' }}>
                <input type="text" placeholder={t('chat.leadName')} value={lead.name} onChange={(e) => setLead((l) => ({ ...l, name: e.target.value }))} className="field" />
                <input type="tel" placeholder={t('chat.leadPhone')} value={lead.phone} onChange={(e) => setLead((l) => ({ ...l, phone: e.target.value }))} className="field" />
                <button onClick={submitLead} className="btn btn-primary py-2.5">{t('chat.leadCta')}</button>
              </div>
            )}
            <div ref={end} />
          </div>

          {/* Quick replies */}
          {!leadOpen && (
            <div className="px-3 py-2 flex gap-1.5 overflow-x-auto no-scrollbar" style={{ borderTop: '1px solid var(--line)', background: 'var(--paper)' }}>
              {quick.map((q) => (
                <button key={q} onClick={() => send(t(q))} className="shrink-0 text-xs px-2.5 py-1.5 rounded-full transition-colors" style={{ border: '1px solid var(--line)', color: 'var(--ink-2)' }}>{t(q)}</button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="flex items-center gap-2 p-3" style={{ borderTop: '1px solid var(--line)', background: 'var(--paper)' }}>
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') send(input) }} placeholder={t('chat.placeholder')} className="field flex-1" />
            <button onClick={() => send(input)} disabled={!input.trim()} className="w-9 h-9 flex items-center justify-center text-white rounded-sm disabled:opacity-40 shrink-0" style={{ background: 'var(--terra)' }}><Send size={15} /></button>
          </div>
          <div className="px-3 pb-2 text-[10px] text-center" style={{ background: 'var(--paper)', color: 'var(--ink-3)' }}>{t('chat.powered')}</div>
        </div>
      )}
    </>
  )
}
