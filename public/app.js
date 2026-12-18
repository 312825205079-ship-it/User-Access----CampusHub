import {screen,root,card,field,button,el} from './shared.js';
import {profile,destination} from './model.js';
function home(){screen('Welcome','Choose a role and enter a name to explore the access flow.');const c=card('Onboarding'),f=el('form'),[w,n]=field('Display name');n.required=true;
 const l=el('label','Role'),r=el('select');for(const v of ['student','mentor']){const o=el('option',v);o.value=v;r.append(o)}l.append(r);
 const msg=el('p','','status'),submit=el('button','Continue');f.append(w,l,submit,msg);f.onsubmit=e=>{e.preventDefault();try{const u=profile(n.value,r.value);sessionStorage.setItem('demo-profile',JSON.stringify(u));dashboard(u)}catch(x){msg.textContent=x.message}};c.append(f);root.append(c,el('small','Local demonstration only. No real account or authentication is created.'));
}
function dashboard(u){screen(destination(u.role),'Welcome, '+u.name+'.');const c=card('Available features');c.append(el('p',u.role==='mentor'?'Review student progress and feedback.':'Plan tasks and track study progress.'));root.append(c,button('End demo session',()=>{sessionStorage.removeItem('demo-profile');home()}))}
try{const u=JSON.parse(sessionStorage.getItem('demo-profile'));if(u)dashboard(profile(u.name,u.role));else home()}catch{home()}
