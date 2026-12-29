// id fixo (não muda com a data) | data | sigla | hora | título | local | c=no escopo do CJM | nota
export const J='Jundiaí',N='Nacional';
const L='1ª parte ANC + DCN às 14:00. 2ª parte com COM, CJM, ERO e ADM às 15:00',R='1ª parte ANC + DCN às 17:00. 2ª parte com COM, CJM e ERO às 19:30',MA='Ministério e Administração convocados. Transmissão online';
const rj='Ensinamento para Auxiliares das RJM';
const lm=(i,d)=>['rlm-'+i,d,'RLM','15:00','Reunião Local Ministerial',J,'c',L],rm=(i,d)=>['rrm-'+i,d,'RRM','19:30','Reunião Regional Ministerial',J,'c',R];
export const E=[
lm(1,'01-09'),
rm(1,'02-03'),['ago-1','02-25','AGO','19:30','Assembleia Geral Ordinária',J],
['rge-5','03-28','RGE','09:00','RGE, ANC, DCN, COM e CJM Brasil e Exterior',N,'c','Transmissão online'],
lm(2,'04-03'),['tbr-1','04-24','TBR','13:00','Treinamento de Brigadistas',J],
rm(2,'05-05'),['erj-1','05-07','ERJ','09:30',rj,J,'c','O livreto traz sexta-feira de manhã: confirme data e horário'],['rna-1','05-29','RNA','14:00','Reunião Nacional Administrativa',N,'c',MA],
['cjm-1','06-27','CJM','14:00','Reunião de Cooperadores de Jovens e Menores',N,'c','Transmissão online'],
lm(3,'07-03'),
rm(3,'08-04'),['erj-2','08-15','ERJ','14:00',rj,J,'c'],
['darpe-1','09-25','DARPE','14:00','Reunião Regional do DARPE',J],['ram-rbm-1','09-26','RAM/RBM','09:00','Aconselhamento / Esclarecimento Bíblico ao Ministério',N,'c','Ministério. Transmissão online'],
lm(4,'10-02'),['rna-2','10-30','RNA','14:00','Reunião Nacional Administrativa',N,'c',MA],
rm(4,'11-03'),['ecj-1','11-21','ECJ','14:00','Ensinamento para Cooperadores de Jovens e Menores',J,'c'],
].map(([i,d,s,h,t,l,k='',o=''])=>({i,d:'2027-'+d,s,h,t,l,k,o}));
export const arquivo=e=>`${e.d}-${e.s.toLowerCase().replace(/[^a-z]+/g,'-')}.ics`;
