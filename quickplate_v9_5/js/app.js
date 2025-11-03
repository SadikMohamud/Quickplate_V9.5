
export let ENV=null; export let supabaseClient=null;
export async function loadEnv(){ if(ENV) return ENV; const r=await fetch('/api/env'); ENV=await r.json(); return ENV; }
export async function initSupabase(){ if(supabaseClient) return supabaseClient; const e=await loadEnv(); if(!window.supabase) return null; supabaseClient=window.supabase.createClient(e.SUPABASE_URL,e.SUPABASE_ANON_KEY); return supabaseClient; }
export async function getUser(){ const sb=await initSupabase(); if(!sb) return null; const {data:{user}}=await sb.auth.getUser(); return user; }
export async function ensureLoggedUI(){ const l=document.querySelector('[data-login-link]'); const s=document.querySelector('[data-start-link]'); const u=await getUser(); if(l){ if(u){ l.textContent='Go to app'; l.href='/select-restaurant.html'; l.classList.add('solid'); } else { l.textContent='Login'; l.href='/login.html'; } } if(s && u){ s.href='/select-restaurant.html'; } }
