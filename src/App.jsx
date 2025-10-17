import React, { useState, useEffect } from 'react'
const css = `
:root{--bg:#0b0b0b;--fg:#f5f5f5;--muted:#9aa0a6;--card:#101214;--border:#222428;--brand:#7c3aed;--brand2:#06b6d4;}
*{box-sizing:border-box} body{margin:0;background:var(--bg);color:var(--fg);font-family:system-ui,-apple-system,Segoe UI,Roboto}
.wrap{max-width:1100px;margin:0 auto;padding:16px}
.row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.panel{border:1px solid var(--border);background:var(--card);border-radius:16px;padding:16px}
.btn{border:1px solid var(--border);background:#16181b;color:var(--fg);padding:10px 12px;border-radius:12px;cursor:pointer}
.input,.textarea{background:#0f1113;color:var(--fg);border:1px solid var(--border);border-radius:12px;padding:10px 12px;width:100%}
.chat{display:grid;gap:10px;height:60vh;overflow:auto;padding:8px;border:1px solid var(--border);border-radius:16px;background:#0b0c0d}
.msg{max-width:80%;padding:10px 12px;border-radius:12px;line-height:1.5}
.me{margin-left:auto;background:#1b1f22;border:1px solid #2a2e33}
.ai{background:#0f1113;border:1px solid #1e2226}
.small{color:var(--muted);font-size:12px}
`
function useLocal(key, init){ const [v,setV]=useState(()=>{try{return JSON.parse(localStorage.getItem(key))??init}catch{return init}}); useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(v))}catch{}},[key,v]); return [v,setV]; }
export default function App(){
  const [history,setHistory]=useLocal('lm.v2.history',[{role:'assistant', content:'Willkommen bei **LunaMind Pro – Big v2**!'}])
  const [input,setInput]=useState(''); const [busy,setBusy]=useState(false); const [err,setErr]=useState('')
  async function send(p){ if(!p.trim()||busy) return; setErr(''); setBusy(true); setHistory(h=>[...h,{role:'user',content:p}])
    try{ const res=await fetch('/api/chat',{ method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ model:'gpt-4o-mini', temperature:0.7, messages:[{role:'system',content:'You are LunaMind.'},...history,{role:'user',content:p}] }) })
      if(!res.ok) throw new Error('HTTP '+res.status); const data=await res.json(); const out=data?.choices?.[0]?.message?.content ?? '(keine Antwort)'; setHistory(h=>[...h,{role:'assistant', content: out}])
    }catch(e){ setErr(String(e.message||e)); setHistory(h=>[...h,{role:'assistant', content:'**Fehler:** '+String(e.message||e)}]) } finally{ setBusy(false) } }
  return (<>
    <style>{css}</style>
    <main className='wrap'>
      <h2>🌙 LunaMind Pro – Big v2</h2>
      {err && <div className='panel' style={{borderColor:'rgba(239,68,68,.35)', background:'rgba(239,68,68,.08)'}}>{err}</div>}
      <div className='panel'>
        <div className='chat'>
          {history.map((m,i)=>(<div key={i} className={'msg '+(m.role==='user'?'me':'ai')}>{m.content}</div>))}
        </div>
        <textarea className='textarea' rows={4} placeholder='Schreibe deine Nachricht…' value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{ if(e.key==='Enter' && (e.ctrlKey||e.metaKey)){ e.preventDefault(); const p=input; setInput(''); send(p); } }} />
        <div className='row' style={{justifyContent:'flex-end'}}>
          <button className='btn' disabled={busy || !input.trim()} onClick={()=>{ const p=input; setInput(''); send(p); }} style={{background:'linear-gradient(135deg,var(--brand),var(--brand2))', borderColor:'#2b2f36'}}>Senden</button>
        </div>
        <div className='small'>Diese v2 ist für Vercel **static-build** vorbereitet.</div>
      </div>
    </main>
  </>)
}
