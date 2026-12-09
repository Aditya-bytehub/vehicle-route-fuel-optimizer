import React, {useEffect, useMemo, useState} from 'react';
import {createRoot} from 'react-dom/client';
import pages from './pages.json';
import '../css/styles.css';
import '../css/app.css';
import './tailwind.css';
import './redesign.css';

const scriptsFor = (name) => {
  const common = ['js/optimizer.js','js/core.js','js/api.js'];
  const pageScripts = pages[name]?.scripts || [];
  const scripts = [...new Set([...common,...pageScripts])];
  if(name==='login.html') scripts.push('js/login.js');
  if(name==='signup.html') scripts.push('js/signup.js');
  if(name==='dashboard.html') scripts.push('js/dashboard.js');
  if(name==='plan-route.html') scripts.push('js/planner.js');
  if(name==='route-result.html') scripts.push('js/result.js');
  if(name.startsWith('admin-')) scripts.push('js/admin.js');
  if(['routes.html','history.html','vehicles.html','analytics.html','profile.html','settings.html'].includes(name)) scripts.push('js/generic.js');
  return [...new Set(scripts)];
};
function App(){
  const [path,setPath]=useState(location.pathname);
  const name=useMemo(()=>{const f=path.split('/').filter(Boolean).pop()||'index.html';return f.includes('.')?f:'index.html'},[path]);
  const page=pages[name]||pages['index.html'];
  useEffect(()=>{
    const onPop=()=>setPath(location.pathname); window.addEventListener('popstate',onPop);
    return ()=>window.removeEventListener('popstate',onPop);
  },[]);
  useEffect(()=>{
    let cancelled=false; const loaded=[];
    (async()=>{for(const src of scriptsFor(name)){if(cancelled) return; await new Promise((resolve)=>{const s=document.createElement('script');s.src='/'+src;s.async=false;s.onload=()=>{loaded.push(s);resolve()};s.onerror=()=>resolve();document.body.appendChild(s)});} if(!cancelled) document.dispatchEvent(new Event('DOMContentLoaded'));})();
    return ()=>{cancelled=true;loaded.forEach(s=>s.remove())};
  },[name]);
  useEffect(()=>{
    [...document.body.attributes].filter(a=>a.name.startsWith('data-')||a.name==='class').forEach(a=>document.body.removeAttribute(a.name));
    const attrs=page?.bodyAttrs||''; for(const m of attrs.matchAll(/([\w-]+)(?:=\"([^\"]*)\")?/g)){ if(m[1]!=='class' && m[1]!=='data-page' && m[1]!=='data-title' && m[1]!=='data-subtitle') continue; document.body.setAttribute(m[1],m[2]||''); }
  },[name]);
  useEffect(()=>{document.title=(name==='index.html'?'RouteForge — Intelligent Route Operations':name.replace('.html','').replaceAll('-',' ')+' · RouteForge')},[name]);
  return <div className="react-page" key={name} dangerouslySetInnerHTML={{__html:page?.html||''}}/>;
}

createRoot(document.getElementById('root')).render(<App/>);
