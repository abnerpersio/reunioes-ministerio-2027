// data | sigla | hora | título | local | c=no escopo do CJM | nota
const J='Jundiaí',L='1ª parte ANC + DCN às 14:00. 2ª parte com COM, CJM, ERO e ADM às 15:00',R='1ª parte ANC + DCN às 17:00. 2ª parte com COM, CJM e ERO às 19:30',N='Nacional',MA='Ministério e Administração convocados. Transmissão online';
const rj='Ensinamento para Auxiliares das RJM';
const lm=d=>[d,'RLM','15:00','Reunião Local Ministerial',J,'c',L],rm=d=>[d,'RRM','19:30','Reunião Regional Ministerial',J,'c',R];
const E=[
lm('01-02'),
rm('02-03'),['02-25','AGO','19:30','Assembleia Geral Ordinária',J],

['03-28','RGE','09:00','RGE, ANC, DCN, COM e CJM Brasil e Exterior',N,'c','Transmissão online'],
lm('04-03'),['04-24','TBR','13:00','Treinamento de Brigadistas',J],
rm('05-05'),['05-07','ERJ','09:30',rj,J,'c','O livreto traz sexta-feira de manhã: confirme data e horário'],['05-29','RNA','14:00','Reunião Nacional Administrativa',N,'c',MA],
['06-27','CJM','14:00','Reunião de Cooperadores de Jovens e Menores',N,'c','Transmissão online'],
lm('07-03'),
rm('08-04'),['08-15','ERJ','14:00',rj,J,'c'],
['09-25','DARPE','14:00','Reunião Regional do DARPE',J],['09-26','RAM/RBM','09:00','Aconselhamento / Esclarecimento Bíblico ao Ministério',N,'c','Ministério. Transmissão online'],
lm('10-02'),['10-30','RNA','14:00','Reunião Nacional Administrativa',N,'c',MA],
rm('11-03'),['11-21','ECJ','14:00','Ensinamento para Cooperadores de Jovens e Menores',J,'c'],

].map(([d,s,h,t,l,k='',o=''])=>({d:'2027-'+d,s,h,t,l,k,o}));
const M='Janeiro,Fevereiro,Março,Abril,Maio,Junho,Julho,Agosto,Setembro,Outubro,Novembro,Dezembro'.split(','),W='domingo,segunda,terça,quarta,quinta,sexta,sábado'.split(',');
const $=i=>document.getElementById(i),dt=s=>{const[a,b,c]=s.split('-');return new Date(a,b-1,c)},iso=x=>`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`;
const wd=s=>W[dt(s).getDay()],br=s=>s.slice(8)+'/'+s.slice(5,7),norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const F=[['all','Todas',()=>1],['c','No meu escopo',e=>e.k=='c'],['r','Jundiaí e Regional',e=>e.l==J],['n','Nacionais',e=>e.l==N]];
let st={f:'all',q:'',p:false},T='';
const inDays=s=>{const n=Math.round((dt(s)-dt(T))/864e5);return n==0?'Hoje':n==1?'Amanhã':`Em ${n} dias`};
const when=s=>`${wd(s)}, ${+s.slice(8)} de ${M[s.slice(5,7)-1].toLowerCase()}`;
const tag=e=>e.k=='c'?'<span class="tag c">CJM</span> ':'';
function top(){
 const up=E.filter(e=>e.d>=T),c=up.find(e=>e.k=='c'),a=up[0];
 $('nx').innerHTML=c?`<p>Seu próximo compromisso</p><p class="big">${inDays(c.d)}</p><p class="t">${c.t}</p><p>${when(c.d)}, às ${c.h}${c.s=='RLM'||c.s=='RRM'?' (2ª parte)':''}. ${c.l}</p>`:'<p class="big">Agenda concluída</p><p>Não há mais datas do seu escopo neste livreto.</p>';
 const n=k=>up.filter(e=>e.k==k).length;
 $('cnt').innerHTML=up.length?`Pela frente: <b>${up.length} reuniões</b>, sendo <b>${n('c')}</b> no seu escopo.${a!=c?` A próxima de todas é ${a.t}, ${br(a.d)} às ${a.h.slice(0,5)}.`:''}`:'Todas as reuniões de 2027 já passaram.';
 $('yr').innerHTML=M.map((m,i)=>{let h='<span></span>'.repeat(new Date(2027,i,1).getDay());for(let d=1;d<=new Date(2027,i+1,0).getDate();d++){const s=iso(new Date(2027,i,d)),v=E.filter(e=>e.d==s),k=v.some(e=>e.k=='c')?'c':'',x=`${k} ${s<T?'p':''} ${s==T?'now':''}`;h+=v.length?`<a class="${x}" href="#d-${s}" data-d="${s}" title="${v.map(e=>e.t).join(' · ')}">${d}</a>`:`<span class="${x}">${d}</span>`}return`<div><h3>${m}</h3><div class="g">${h}</div></div>`}).join('');
 const li=k=>E.filter(e=>e.k==k).map(e=>`<li class="${e.d<T?'p':''}"><span><b>${br(e.d)}</b><br><span class="soft">${wd(e.d)}</span></span><p><b>${e.t}</b><br>${e.h}, ${e.l}</p></li>`).join('');
 $('lc').innerHTML=li('c');
}
function list(){
 $('fs').innerHTML=F.map(f=>`<button id="f-${f[0]}" aria-pressed="${f[0]==st.f}" data-f="${f[0]}">${f[1]}</button>`).join('');
 const q=norm(st.q.trim()),fn=F.find(f=>f[0]==st.f)[2],v=E.filter(e=>(st.p||e.d>=T)&&fn(e)&&norm([e.s,e.t,e.l,e.o,br(e.d),wd(e.d)].join(' ')).includes(q));
 $('res').textContent=v.length?`${v.length} ${v.length==1?'reunião':'reuniões'}`:'Nenhuma reunião com esse filtro.';
 $('list').innerHTML=M.map((m,i)=>{const x=v.filter(e=>+e.d.slice(5,7)==i+1);if(!x.length)return'';return`<section class="mo"><div><h3>${m}</h3><p class="soft">${x.length} ${x.length==1?'reunião':'reuniões'}</p></div><div>${[...new Set(x.map(e=>e.d))].map(d=>`<div class="day ${d<T?'p':''}" id="d-${d}"><div><div class="n">${d.slice(8)}</div><div class="w">${wd(d)}</div></div><div>${x.filter(e=>e.d==d).sort((a,b)=>a.h<b.h?-1:a.h>b.h?1:0).map(e=>`<div class="ev"><time>${e.h}</time><div><p>${tag(e)}<b>${e.t}</b></p><p class="s">${e.l}, ${e.s}${e.o?'. '+e.o:''}</p></div></div>`).join('')}</div></div>`).join('')}</div></section>`}).join('');
}
function tick(){const n=iso(new Date());if(n!=T){T=n;top();list()}}
$('fs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){st.f=b.dataset.f;list();$('f-'+st.f).focus()}});
$('q').addEventListener('input',e=>{st.q=e.target.value;list()});$('past').addEventListener('change',e=>{st.p=e.target.checked;list()});
$('yr').addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();st.f='all';st.q=$('q').value='';if(a.dataset.d<T)st.p=$('past').checked=true;list();const r=$('d-'+a.dataset.d);r.classList.add('hit');r.scrollIntoView({block:'center'})});
setInterval(tick,6e4);document.addEventListener('visibilitychange',tick);
tick();
