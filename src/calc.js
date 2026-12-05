/* ---------- Calc Gym: every calculation type, with generated practice questions ----------
   Each type: id, g (group), t (title), m (method, HTML), gen() -> {q, l?, c (correct), t (traps), s (steps)}.
   Numbers are generated fresh each time, so practice never repeats. Money is worked in whole cents to avoid rounding errors. */
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pk=a=>a[Math.random()*a.length|0];
const r2=x=>Math.round(x*100)/100;
const usd=x=>{x=r2(x);const neg=x<0;x=Math.abs(x);return (neg?"−":"")+"$"+x.toLocaleString("en-US",{minimumFractionDigits:Number.isInteger(x)?0:2,maximumFractionDigits:2})};
const gl=x=>x>=0?usd(x)+" gain":usd(-x)+" loss";
const dc=c=>"$"+(c/100).toFixed(2);           // cents -> "$4.32"
const sg=c=>(c>0?"+":c<0?"−":"")+Math.abs(c); // signed cents
const bs=c=>c===0?"even (0)":Math.abs(c)+(c<0?" under":" over")+" ("+sg(c)+"¢)";
const pc1=x=>(Math.round(x*1000)/10).toFixed(1).replace(/\.0$/,"")+"%";
const t32=n=>{const p=Math.floor(n/32),r=n-p*32;return p+"-"+String(r).padStart(2,"0")};
const GR=[{n:"corn"},{n:"wheat"},{n:"soybeans"},{n:"oats"}];

const CALC=[
/* ===== Contract values & ticks ===== */
{id:"cv",g:"Contract values & price moves",t:"Contract value",
 m:`<div class="cs-eq">Value = price × contract size</div><p>Grains 5,000 bu · crude 1,000 bbl · gold 100 oz · live cattle 40,000 lb · feeder cattle 50,000 lb.</p><p><b>Trap:</b> livestock is quoted in <b>cents</b> per lb: 182.50 means $1.8250.</p>`,
 gen(){const k=ri(0,3);
  if(k===0){const g=pk(GR),p=ri(300,1300);return{q:`${g.n[0].toUpperCase()+g.n.slice(1)} futures are at ${dc(p)} a bushel. What is one contract worth?`,c:usd(p*50),t:[usd(p*5),usd(p*500),usd(p*10)],s:[`Grain contract = 5,000 bu`,`${dc(p)} × 5,000 = ${usd(p*50)}`]}}
  if(k===1){const p=ri(5500,9500);return{q:`Crude oil is at ${dc(p)} a barrel. Value of one contract?`,c:usd(p*10),t:[usd(p),usd(p*100),usd(p*420)],s:[`Crude = 1,000 barrels`,`${dc(p)} × 1,000 = ${usd(p*10)}`]}}
  if(k===2){const p=ri(18000,26000)/10;return{q:`Gold is at $${p.toFixed(1)} an ounce. Value of one contract?`,c:usd(p*100),t:[usd(p*1000),usd(p*10),usd(p*5000)],s:[`Gold = 100 troy oz`,`$${p.toFixed(1)} × 100 = ${usd(p*100)}`]}}
  const q4=ri(480,880)*25;const pr=q4/100;// cents/lb with quarters
  return{q:`Live cattle are quoted at ${pr.toFixed(2)}. Value of one contract?`,c:usd(pr*400),t:[usd(pr*500),usd(pr*40000),usd(pr*40)],s:[`Quote is cents per lb: ${pr.toFixed(2)}¢ = $${(pr/100).toFixed(4)}`,`Live cattle = 40,000 lb`,`$${(pr/100).toFixed(4)} × 40,000 = ${usd(pr*400)}`]}}},
{id:"tick",g:"Contract values & price moves",t:"Tick & point values",
 m:`<table class="cs-t"><tr><td>Grains</td><td>1¢ = $50</td></tr><tr><td>Crude</td><td>$1 = $1,000 (1¢ = $10)</td></tr><tr><td>Gold</td><td>$1 = $100</td></tr><tr><td>T-bond futures</td><td>1/32 = $31.25 · 1 point = $1,000</td></tr><tr><td>T-bond options</td><td>1/64 = $15.625</td></tr><tr><td>3-month T-bill</td><td>1 bp = $25</td></tr></table><p><b>Trap:</b> mixing up 32nds (futures) and 64ths (options).</p>`,
 gen(){const k=ri(0,3);
  if(k===0){const m=ri(2,25),g=pk(GR);return{q:`${g.n[0].toUpperCase()+g.n.slice(1)} futures rise ${m}¢. Change in value per contract?`,c:usd(m*50),t:[usd(m*5),usd(m*500),usd(m*12.5)],s:[`Grains: 1¢ × 5,000 bu = $50`,`${m} × $50 = ${usd(m*50)}`]}}
  if(k===1){const m=ri(3,30);return{q:`A T-bond future rises ${m}/32. Change in value per contract?`,c:usd(m*31.25),t:[usd(m*15.625),usd(m*10),usd(m*312.5)],s:[`T-bond futures: 1/32 = $31.25`,`${m} × $31.25 = ${usd(m*31.25)}`]}}
  if(k===2){const b=ri(4,45);return{q:`A 3-month T-bill future moves ${b} basis points. Change in value per contract?`,c:usd(b*25),t:[usd(b*100),usd(b*10),usd(b*2.5)],s:[`3-month T-bill: 1 bp = $25`,`${b} × $25 = ${usd(b*25)}`,`Trap: $100 per bp is the 12-month figure.`]}}
  const c=ri(8,240);return{q:`Crude rises ${dc(c)} a barrel. Change in value per contract?`,c:usd(c*10),t:[usd(c),usd(c*100),usd(c*420)],s:[`Crude: 1,000 bbl, so 1¢ = $10`,`${c}¢ × $10 = ${usd(c*10)}`]}}},
{id:"tb32",g:"Contract values & price moves",t:"T-bond moves in 32nds",
 m:`<ol><li>Convert both prices to 32nds: 98-08 = 98×32 + 8.</li><li>Subtract (sell − buy for the trader's side).</li><li>× $31.25 × contracts.</li></ol><p><b>Trap:</b> treating 98-08 as 98.08. The number after the dash is 32nds, not decimals.</p>`,
 gen(){const a=ri(95,125)*32+ri(0,31);let d=0;while(Math.abs(d)<4)d=ri(-110,110);const b=a+d,n=ri(1,5),lg=Math.random()<.5;
  const pl=(lg?d:-d)*31.25*n,dec=((Math.floor(b/32)+(b%32)/100)-(Math.floor(a/32)+(a%32)/100))*1000*n*(lg?1:-1);
  return{q:`A trader is ${lg?"long":"short"} ${n} T-bond future${n>1?"s":""} at ${t32(a)} and closes at ${t32(b)}. Result?`,c:gl(pl),t:[gl(-pl),gl(dec),gl(pl/2)],
   s:[`${t32(a)} = ${a}/32 · ${t32(b)} = ${b}/32`,`Move = ${b} − ${a} = ${sg(d)}/32`,`${lg?"Long gains when price rises":"Short gains when price falls"}: ${sg(lg?d:-d)}/32 for this trader`,`${Math.abs(d)} × $31.25 = ${usd(Math.abs(d)*31.25)} per contract`,`× ${n} = ${gl(pl)}`]}}},
/* ===== Margin ===== */
{id:"mcall",g:"Margin",t:"Margin call amount",
 m:`<ol><li>Equity = deposit ± gains and losses.</li><li>If equity &lt; <b>maintenance</b>, a call goes out.</li><li>Call = <b>initial</b> − equity.</li></ol><p><b>Trap:</b> topping up only to maintenance.</p>`,
 gen(){const I=ri(10,60)*100,M=Math.round(I*.75/50)*50,n=ri(1,4),g=ri(0,8)*50,L2=g+(I-M)*n+ri(1,10)*50,E=I*n+g-L2;
  return{q:`Initial margin is ${usd(I)} and maintenance ${usd(M)} per contract. A customer deposits initial margin for ${n} contract${n>1?"s":""}. Day 1 the position ${g?"gains "+usd(g):"is flat"}; day 2 it loses ${usd(L2)}. What margin call is issued?`,
   c:usd(I*n-E),t:[usd(M*n-E),usd(L2),usd(I*n),usd(M*n)],s:[`Deposit = ${usd(I)} × ${n} = ${usd(I*n)}`,`Equity = ${usd(I*n)}${g?" + "+usd(g):""} − ${usd(L2)} = ${usd(E)}`,`Maintenance for ${n} = ${usd(M*n)}. Equity is below it, so there's a call.`,`Call = initial − equity = ${usd(I*n)} − ${usd(E)} = ${usd(I*n-E)}`]}}},
{id:"trig",g:"Margin",t:"Margin call trigger price",
 m:`<ol><li>Cushion = initial − maintenance (per contract).</li><li>÷ contract size = cushion per unit.</li><li><b>Long:</b> entry − cushion. <b>Short:</b> entry + cushion.</li></ol><p><b>Trap:</b> going the wrong direction for a short, or multiplying by the number of contracts (it doesn't change the price).</p>`,
 gen(){const lg=Math.random()<.6,n=ri(1,4);
  if(Math.random()<.6){const g=pk(GR),p=ri(350,1250),cu=ri(2,10)*50,I=ri(15,30)*100,M=I-cu,cpb=cu/50;// cents/bu
   const tr=lg?p-cpb:p+cpb;return{q:`${lg?"Long":"Short"} ${n} ${g.n} futures at ${dc(p)}. Initial margin ${usd(I)}, maintenance ${usd(M)} per contract. At what price does a margin call start?`,
    c:dc(tr),t:[dc(lg?p+cpb:p-cpb),dc(lg?p-I/50:p+I/50),dc(lg?p-cpb*n:p+cpb*n)],s:[`Cushion = ${usd(I)} − ${usd(M)} = ${usd(cu)}`,`Per bushel = ${usd(cu)} ÷ 5,000 = ${cpb}¢`,`${lg?"Long loses as price falls":"Short loses as price rises"}: ${dc(p)} ${lg?"−":"+"} ${cpb}¢ = ${dc(tr)}`,`The ${n} contract${n>1?"s don't":" doesn't"} change the trigger price.`]}}
  const p=ri(6000,9500),cu=ri(5,20)*100,I=ri(50,80)*100,M=I-cu,cpb=cu/10;const tr=lg?p-cpb:p+cpb;
  return{q:`${lg?"Long":"Short"} ${n} crude futures at ${dc(p)}. Initial ${usd(I)}, maintenance ${usd(M)} per contract. At what price does a margin call start?`,
   c:dc(tr),t:[dc(lg?p+cpb:p-cpb),dc(lg?p-I/10:p+I/10),dc(lg?p-cpb*Math.max(2,n):p+cpb*Math.max(2,n))],s:[`Cushion = ${usd(I)} − ${usd(M)} = ${usd(cu)}`,`Per barrel = ${usd(cu)} ÷ 1,000 = ${dc(cpb)}`,`${lg?"Long: entry − cushion":"Short: entry + cushion"} = ${dc(tr)}`]}}},
{id:"exc",g:"Margin",t:"Excess equity (withdrawable)",
 m:`<div class="cs-eq">Excess = equity − INITIAL margin</div><p>Only equity above <b>initial</b> margin can be withdrawn or used for new trades.</p><p><b>Trap:</b> using maintenance.</p>`,
 gen(){const I=ri(10,60)*100,M=Math.round(I*.75/50)*50,n=ri(2,8),E=I*n+ri(2,40)*250;
  return{q:`A customer holds ${n} contracts. Initial margin ${usd(I)}, maintenance ${usd(M)} per contract. Account equity is ${usd(E)}. How much can be withdrawn?`,
   c:usd(E-I*n),t:[usd(E-M*n),usd(E),usd((E-I*n)/n)],s:[`Initial for ${n} = ${usd(I)} × ${n} = ${usd(I*n)}`,`Excess = ${usd(E)} − ${usd(I*n)} = ${usd(E-I*n)}`]}}},
{id:"stk",g:"Margin",t:"Stock used as margin",
 m:`<div class="cs-eq">Stock counts at 70% of its value</div><p>Margin value = 70% × stock + cash. Compare with the requirement.</p>`,
 gen(){const S=ri(10,50)*1000,C=ri(0,10)*500,v=S*.7+C,R=Math.max(1000,Math.round((v+ri(-8,8)*500)/500)*500);const x=v-R;
  const f=y=>y>=0?"Excess of "+usd(y):"Deficit of "+usd(-y);
  return{q:`A customer posts ${usd(S)} of stock${C?" and "+usd(C)+" cash":""} against a ${usd(R)} margin requirement. Result?`,c:f(x),t:[f(S+C-R),f(S*.3+C-R),f(S*.7-R)],
   s:[`Stock counts at 70%: ${usd(S)} × 0.70 = ${usd(S*.7)}`,C?`Plus cash ${usd(C)} = ${usd(v)}`:`Margin value = ${usd(v)}`,`${usd(v)} − ${usd(R)} = ${f(x)}`]}}},
/* ===== Speculation ===== */
{id:"pnl",g:"Speculation",t:"Futures P&L with commissions",
 m:`<ol><li>Per unit: sell − buy (flip for a short).</li><li>× contract size × contracts = gross.</li><li>− commission × contracts (round turn = both sides).</li></ol><p><b>Trap:</b> charging commission once, or forgetting the number of contracts.</p>`,
 gen(){const g=pk(GR),lg=Math.random()<.55,n=ri(2,8),e=ri(350,1250);let mv=0;while(!mv)mv=ri(-30,40);const x=e+mv,cm=ri(4,10)*5;
  const per=(lg?mv:-mv)*50,gross=per*n,net=gross-cm*n;
  return{q:`A speculator ${lg?"buys":"sells"} ${n} ${g.n} futures at ${dc(e)} and ${lg?"sells":"buys them back"} at ${dc(x)}. Commission is ${usd(cm)} per round turn. Net result?`,
   c:gl(net),t:[gl(gross),gl(gross-cm),gl(-gross-cm*n),gl(gross-2*cm*n)],
   s:[`${lg?"Long":"Short"}: ${lg?`${dc(x)} − ${dc(e)}`:`${dc(e)} − ${dc(x)}`} = ${sg(lg?mv:-mv)}¢`,`${sg(lg?mv:-mv)}¢ × $50 = ${gl(per)} per contract`,`× ${n} = ${gl(gross)} gross`,`Commission ${usd(cm)} × ${n} = ${usd(cm*n)}`,`Net = ${gl(net)}`]}}},
{id:"rom",g:"Speculation",t:"Return on margin",
 m:`<div class="cs-eq">Return = net profit ÷ margin deposited</div><p>Use the <b>net</b> profit (after commissions) and the <b>total</b> margin for all contracts, or work per contract throughout.</p>`,
 gen(){const n=ri(1,6),m=ri(8,40)*100,G=ri(4,40)*100*n,c=ri(4,10)*5,net=G-c*n;
  return{q:`A trader deposits ${usd(m)} margin per contract on ${n} contract${n>1?"s":""}. The trade makes ${usd(G)} in total before commissions of ${usd(c)} per contract. Return on margin?`,
   c:pc1(net/(m*n)),t:[pc1(G/(m*n)),pc1(net/m),pc1((G-c)/(m*n))],
   s:[`Net = ${usd(G)} − ${usd(c)} × ${n} = ${usd(net)}`,`Total margin = ${usd(m)} × ${n} = ${usd(m*n)}`,`${usd(net)} ÷ ${usd(m*n)} = ${pc1(net/(m*n))}`]}}},
{id:"mpct",g:"Speculation",t:"Margin as % of contract value",
 m:`<div class="cs-eq">Margin % = margin ÷ (price × size)</div><p>Shows the leverage: a small deposit controls a big position.</p>`,
 gen(){if(Math.random()<.5){const p=ri(18000,25000)/10,m=ri(6,15)*1000;const v=p*100;return{q:`Gold is at $${p.toFixed(1)}/oz and margin is ${usd(m)}. Margin as a % of contract value?`,c:pc1(m/v),t:[pc1(m/(p*1000)),pc1(m/p/10),pc1(v/m/100)],s:[`Contract = $${p.toFixed(1)} × 100 oz = ${usd(v)}`,`${usd(m)} ÷ ${usd(v)} = ${pc1(m/v)}`]}}
  const p=ri(350,1200),m=ri(10,40)*100,v=p*50;return{q:`Corn is at ${dc(p)}/bu and margin is ${usd(m)}. Margin as a % of contract value?`,c:pc1(m/v),t:[pc1(m/(p*5)),pc1(m/(p*500)),pc1(m/v*2)],s:[`Contract = ${dc(p)} × 5,000 = ${usd(v)}`,`${usd(m)} ÷ ${usd(v)} = ${pc1(m/v)}`]}}},
/* ===== Hedging & basis ===== */
{id:"basis",g:"Hedging & basis",t:"Calculating the basis",
 m:`<div class="cs-eq">Basis = Cash − Futures</div><p>Cash below futures = <b>under</b> (negative). Cash above = <b>over</b> (positive).</p><p><b>Trap:</b> doing futures − cash.</p>`,
 gen(){const g=pk(GR),F=ri(350,1250);let b=0;while(!b)b=ri(-60,30);const C=F+b,mo=pk(["March","May","July","September","December"]);
  return{q:`Cash ${g.n} is ${dc(C)} and ${mo} futures are ${dc(F)}. What is the basis?`,c:bs(b),t:[bs(-b),bs(b<0?b-10:b+10),bs(b<0?-b+5:-b-5)],s:[`Basis = cash − futures`,`${dc(C)} − ${dc(F)} = ${sg(b)}¢`,`${b<0?"Cash below futures = under":"Cash above futures = over"}: ${bs(b)}`]}}},
{id:"bstr",g:"Hedging & basis",t:"Basis: strengthen or weaken?",
 m:`<p>Look at the <b>number</b>: up = <b>stronger</b>, down = <b>weaker</b>. −20 → −10 is stronger. +5 → −3 is weaker.</p><div class="cs-eq">Short hedge likes Strong · Long hedge likes Weak</div>`,
 gen(){let b1=ri(-40,20),b2=b1;while(b2===b1)b2=ri(-40,20);const sh=Math.random()<.5,d=b2-b1,k=Math.abs(d),st=d>0,gain=sh?st:!st;
  const o=(s,gn)=>`${s?"Strengthened":"Weakened"} by ${k}¢: ${gn?"gain":"loss"}`;
  return{q:`A ${sh?"short":"long"} hedger opens when the basis is ${bs(b1)} and closes at ${bs(b2)}. What happened?`,c:o(st,gain),t:[o(st,!gain),o(!st,gain),o(!st,!gain)],
   s:[`${sg(b1)} → ${sg(b2)}: the number went ${st?"UP":"DOWN"} ${k}, so the basis ${st?"strengthened":"weakened"}`,`${sh?"Short hedgers gain when it strengthens":"Long hedgers gain when it weakens"}`,`Result: ${o(st,gain)}`]}}},
{id:"shnet",g:"Hedging & basis",t:"Short hedge: net price received",
 m:`<ol><li>Futures P&L = sold − bought.</li><li>Net = cash sale price + futures gain (− loss).</li><li>Check: original futures + closing basis.</li></ol>`,
 gen(){const g=pk(GR),F1=ri(400,1200),b1=ri(-40,5),C1=F1+b1;let mv=0;while(!mv)mv=ri(-60,60);const F2=F1+mv,b2=b1+ri(-15,15),C2=F2+b2,fut=F1-F2,net=C2+fut;
  return{q:`A farmer short hedges ${g.n}. What is the net price received per bushel?`,l:[`Opens: cash ${dc(C1)} · sells futures at ${dc(F1)}`,`Closes: sells cash at ${dc(C2)} · buys futures back at ${dc(F2)}`],
   c:dc(net),t:[dc(C2-fut),dc(C2),dc(F1),dc(C1+fut)],
   s:[`Futures: sold ${dc(F1)} − bought ${dc(F2)} = ${sg(fut)}¢`,`Net = cash ${dc(C2)} ${fut>=0?"+":"−"} ${Math.abs(fut)}¢ = ${dc(net)}`,`Check: original futures ${dc(F1)} + closing basis ${sg(b2)}¢ = ${dc(F1+b2)}`]}}},
{id:"lhnet",g:"Hedging & basis",t:"Long hedge: net cost",
 m:`<ol><li>Futures P&L = sold − bought.</li><li>Net cost = cash price paid − futures gain (+ loss).</li><li>Check: original futures + closing basis.</li></ol>`,
 gen(){const g=pk(GR),F1=ri(400,1200),b1=ri(-40,5);let mv=0;while(!mv)mv=ri(-60,60);const F2=F1+mv,b2=b1+ri(-15,15),C2=F2+b2,fut=F2-F1,net=C2-fut;
  return{q:`A processor long hedges ${g.n}. What is the net cost per bushel?`,l:[`Opens: buys futures at ${dc(F1)} (cash ${dc(F1+b1)})`,`Closes: buys cash at ${dc(C2)} · sells futures at ${dc(F2)}`],
   c:dc(net),t:[dc(C2+fut),dc(C2),dc(F1),dc(F2+b1)],
   s:[`Futures: sold ${dc(F2)} − bought ${dc(F1)} = ${sg(fut)}¢`,`Net cost = cash ${dc(C2)} ${fut>=0?"−":"+"} ${Math.abs(fut)}¢ = ${dc(net)}`,`Check: original futures ${dc(F1)} + closing basis ${sg(b2)}¢ = ${dc(F1+b2)}`]}}},
{id:"nct",g:"Hedging & basis",t:"How many contracts to hedge",
 m:`<div class="cs-eq">Contracts = quantity ÷ contract size</div><p>Not a whole number? <b>Futures:</b> round DOWN (slightly under-hedged; extra is speculation). <b>Options:</b> round UP (slightly over-hedged).</p>`,
 gen(){const g=pk(GR),k=ri(4,30),x=ri(1,4)*1000,q=k*5000+x,opt=Math.random()<.5;
  const f=n=>n+" contracts";
  return{q:`A ${g.n} grower expects ${q.toLocaleString("en-US")} bushels and hedges with ${opt?"PUT OPTIONS":"FUTURES"}. How many contracts?`,c:f(opt?k+1:k),t:[f(opt?k:k+1),f(opt?k+2:k-1),f(opt?k-1:k+2)],
   s:[`${q.toLocaleString("en-US")} ÷ 5,000 = ${(q/5000).toFixed(1)}`,opt?`Options: round UP to ${k+1}`:`Futures: round DOWN to ${k}`]}}},
/* ===== Financial futures ===== */
{id:"tbill",g:"Financial futures",t:"T-bill / short-rate futures",
 m:`<p>Price = 100 − rate. P&L = basis-point change × $25 × contracts (3-month contract).</p><p><b>Trap:</b> $100/bp is the 12-month value.</p>`,
 gen(){const lg=Math.random()<.5,n=ri(2,8),a=ri(9400,9700);let d=0;while(Math.abs(d)<4)d=ri(-60,60);const b=a+d,pl=(lg?d:-d)*25*n;
  return{q:`A trader ${lg?"buys":"sells"} ${n} three-month T-bill futures at ${(a/100).toFixed(2)} and closes at ${(b/100).toFixed(2)}. Result?`,c:gl(pl),t:[gl(-pl),gl(pl*4),gl(pl/n)],
   s:[`${lg?"Long":"Short"}: ${lg?`${(b/100).toFixed(2)} − ${(a/100).toFixed(2)}`:`${(a/100).toFixed(2)} − ${(b/100).toFixed(2)}`} = ${sg(lg?d:-d)} bp`,`× $25 × ${n} = ${gl(pl)}`,`Rate went from ${((10000-a)/100).toFixed(2)}% to ${((10000-b)/100).toFixed(2)}%`]}}},
{id:"idx",g:"Financial futures",t:"Stock index hedge",
 m:`<div class="cs-eq">Contracts = portfolio ÷ (index × multiplier)</div><p>S&amp;P 500 = $250 · E-mini S&amp;P = $50. Protecting a portfolio against a fall = <b>sell</b>.</p>`,
 gen(){const em=Math.random()<.5,m=em?50:250,I=ri(40,64)*100,k=em?ri(10,60):ri(2,12),P=k*I*m,o=em?250:50;
  return{q:`A manager hedges a ${usd(P)} stock portfolio with ${em?"E-mini":"full-size"} S&P futures at ${I.toLocaleString("en-US")}. How many contracts?`,c:"Sell "+k,t:["Buy "+k,"Sell "+r2(P/(I*o)),"Sell "+Math.round(P/I/1000)],
   s:[`One contract = ${I.toLocaleString("en-US")} × $${m} = ${usd(I*m)}`,`${usd(P)} ÷ ${usd(I*m)} = ${k}`,`Worried about a fall: SELL ${k}`]}}},
{id:"fx",g:"Financial futures",t:"Currency hedge",
 m:`<p>Contracts = amount ÷ contract size (euro €125,000 · Swiss franc CHF 125,000 · yen ¥12,500,000).</p><div class="cs-eq">Will PAY the currency → BUY · Will RECEIVE it → SELL</div>`,
 gen(){const c=pk([{n:"euros",s:125000,sym:"€"},{n:"Swiss francs",s:125000,sym:"CHF "},{n:"yen",s:12500000,sym:"¥"}]),k=ri(2,12),A=k*c.s,pay=Math.random()<.5,w=c.s===12500000?Math.round(A/1250000):Math.round(A/62500);
  return{q:`A US company will ${pay?"pay":"receive"} ${c.sym}${A.toLocaleString("en-US")} in 3 months. How should it hedge?`,c:`${pay?"Buy":"Sell"} ${k} contracts`,t:[`${pay?"Sell":"Buy"} ${k} contracts`,`${pay?"Buy":"Sell"} ${w} contracts`,`${pay?"Sell":"Buy"} ${w} contracts`],
   s:[`${c.sym}${A.toLocaleString("en-US")} ÷ ${c.sym}${c.s.toLocaleString("en-US")} = ${k}`,pay?`Paying ${c.n} later: worried they get dearer, so BUY`:`Receiving ${c.n}: worried they fall, so SELL`]}}},
/* ===== Spreads ===== */
{id:"spr",g:"Spreads",t:"Spread profit or loss",
 m:`<ol><li>Each leg: sell − buy.</li><li>Add the two legs.</li><li>× contract size × number of spreads.</li></ol><p><b>Long/bull spread</b> = buy nearby, sell deferred. <b>Bear</b> = the reverse.</p>`,
 gen(){const g=pk(GR),[m1,m2]=pk([["March","May"],["July","September"],["September","November"],["May","July"]]),a=ri(400,1200),b=a+ri(-10,25);let a2,b2,net=0;
  while(!net){a2=a+ri(-20,20);b2=b+ri(-20,20);net=(a2-a)+(b-b2)}
  const bull=Math.random()<.5,n=ri(1,5),L1=bull?a2-a:a-a2,L2=bull?b-b2:b2-b,tot=(L1+L2)*50*n;
  return{q:`A trader puts on a ${bull?"bull":"bear"} spread in ${g.n}: ${n} spread${n>1?"s":""}. Result?`,l:[`${bull?"Buy":"Sell"} ${m1} at ${dc(a)} · ${bull?"sell":"buy"} ${m2} at ${dc(b)}`,`Later: ${m1} ${dc(a2)} · ${m2} ${dc(b2)}`],
   c:gl(tot),t:[gl(-tot),gl((L1-L2)*50*n),gl((L1+L2)*50)].concat(n===1?[gl((L1+L2)*500)]:[]),
   s:[`${m1} (${bull?"bought":"sold"} ${dc(a)}, now ${dc(a2)}): ${sg(L1)}¢`,`${m2} (${bull?"sold":"bought"} ${dc(b)}, now ${dc(b2)}): ${sg(L2)}¢`,`Net ${sg(L1+L2)}¢ × $50 = ${gl((L1+L2)*50)} per spread`,`× ${n} = ${gl(tot)}`]}}},
{id:"carry",g:"Spreads",t:"Full carrying charge",
 m:`<ol><li>Finance per month = price × annual rate ÷ 12.</li><li>Add storage per month.</li><li>× number of months, then add to the nearby price.</li></ol><p>Generally the largest carrying charge is finance.</p>`,
 gen(){const P=ri(250,700),r=ri(50,110)/10,s=ri(2,6),mo=ri(2,4);const fin=P*r/100/12,cpm=fin+s,car=cpm*mo,F=Math.round(P+car);
  return{q:`Nearby corn is ${dc(P)}. Finance is ${r}% a year and storage ${s}¢ a bushel a month. What's the full-carry price ${mo} months later?`,c:dc(F),t:[dc(P+s*mo),dc(Math.round(P+fin*mo)),dc(Math.round(P+cpm))],
   s:[`Finance: ${dc(P)} × ${r}% ÷ 12 = ${fin.toFixed(2)}¢ a month`,`+ storage ${s}¢ = ${cpm.toFixed(2)}¢ a month`,`× ${mo} months = ${car.toFixed(2)}¢`,`${dc(P)} + ${car.toFixed(1)}¢ ≈ ${dc(F)}`]}}},
/* ===== Options ===== */
{id:"prem",g:"Options",t:"Premium in dollars",
 m:`<table class="cs-t"><tr><td>Corn/grain option</td><td>1¢ = $50</td></tr><tr><td>Gold option</td><td>1 point = $100</td></tr><tr><td>Crude option</td><td>$1 = $1,000</td></tr><tr><td>T-bond option</td><td>quoted in <b>64ths</b>: 2-40 = 2 + 40/64 points, × $1,000</td></tr></table>`,
 gen(){const k=ri(0,3),n=ri(1,4);
  if(k===0){const p=ri(5,40)+pk([0,.25,.5,.75]);return{q:`${n} corn call${n>1?"s":""} at ${p}¢ premium. Total premium?`,c:usd(p*50*n),t:[usd(p*5*n),usd(p*500*n),usd(p*50)],s:[`${p}¢ × $50 = ${usd(p*50)} per option`,`× ${n} = ${usd(p*50*n)}`]}}
  if(k===1){const p=ri(150,450)/10;return{q:`${n} gold put${n>1?"s":""} at ${p.toFixed(1)} premium. Total premium?`,c:usd(p*100*n),t:[usd(p*1000*n),usd(p*10*n),usd(p*100)],s:[`Gold: 1 point = $100. ${p.toFixed(1)} × $100 = ${usd(p*100)}`,`× ${n} = ${usd(p*100*n)}`]}}
  if(k===2){const c=ri(80,450);return{q:`${n} crude call${n>1?"s":""} at ${(c/100).toFixed(2)} premium. Total premium?`,c:usd(c*10*n),t:[usd(c*n),usd(c*100*n),usd(c*10)],s:[`Crude: $1 = $1,000. ${(c/100).toFixed(2)} × $1,000 = ${usd(c*10)}`,`× ${n} = ${usd(c*10*n)}`]}}
  const pt=ri(0,4),x=ri(1,63);return{q:`A T-bond futures option is quoted at ${pt}-${String(x).padStart(2,"0")}. Premium for one option?`,c:usd(pt*1000+x*15.625),t:[usd(pt*1000+x*31.25),usd(pt*1000+x*10),usd((pt+x/100)*1000)],s:[`Options on T-bond futures are in 64ths`,`${pt} points = ${usd(pt*1000)}`,`${x}/64 × $15.625 = ${usd(x*15.625)}`,`Total = ${usd(pt*1000+x*15.625)}`]}}},
{id:"intr",g:"Options",t:"Intrinsic value",
 m:`<div class="cs-eq">Call = futures − strike · Put = strike − futures</div><p>If the answer is negative, intrinsic value is <b>0</b> (out of the money). Always use the <b>futures</b> price, not cash.</p>`,
 gen(){const call=Math.random()<.5,K=ri(40,120)*10,F=K+ri(-40,40),iv=Math.max(0,call?F-K:K-F),pr=iv+ri(2,15);
  const t=iv?[String(0)+"¢",(iv+pr)+"¢",pr+"¢"]:[Math.abs(F-K)+"¢",pr+"¢",(Math.abs(F-K)+pr)+"¢"];
  return{q:`A corn ${call?"call":"put"} with a ${dc(K)} strike trades at ${pr}¢. Futures are ${dc(F)}. Intrinsic value?`,c:iv+"¢",t,
   s:[call?`Call: futures − strike = ${dc(F)} − ${dc(K)} = ${sg(F-K)}¢`:`Put: strike − futures = ${dc(K)} − ${dc(F)} = ${sg(K-F)}¢`,iv?`Intrinsic = ${iv}¢ (in the money)`:`Negative, so intrinsic = 0 (out of the money)`]}}},
{id:"tval",g:"Options",t:"Time value",
 m:`<div class="cs-eq">Time value = premium − intrinsic</div><p>Out of the money? The whole premium is time value.</p>`,
 gen(){const call=Math.random()<.5,K=ri(40,120)*10,F=K+ri(-25,40)*(call?1:-1),iv=Math.max(0,call?F-K:K-F),tv=ri(1,12),pr=iv+tv;
  return{q:`A wheat ${call?"call":"put"}, strike ${dc(K)}, premium ${pr}¢. Futures are ${dc(F)}. Time value?`,c:tv+"¢",t:[pr+"¢",(iv||Math.abs(F-K))+"¢",(pr+(iv||Math.abs(F-K)))+"¢"],
   s:[`Intrinsic: ${call?`${dc(F)} − ${dc(K)}`:`${dc(K)} − ${dc(F)}`} = ${call?sg(F-K):sg(K-F)}¢ → ${iv}¢`,`Time value = ${pr} − ${iv} = ${tv}¢`]}}},
{id:"be",g:"Options",t:"Breakeven",
 m:`<div class="cs-eq">Call = strike + premium · Put = strike − premium</div><p>Same breakeven for the buyer and the writer. The futures price on the day doesn't matter.</p>`,
 gen(){const call=Math.random()<.5,c=pk([{n:"crude",K:ri(60,95),p:ri(80,450)/100,f:x=>"$"+x.toFixed(2)},{n:"gold",K:ri(19,26)*100,p:ri(15,60),f:x=>"$"+x.toLocaleString("en-US",{maximumFractionDigits:2})}]);const be=call?c.K+c.p:c.K-c.p,F=c.K+(Math.random()<.5?1:-1)*c.p*.7;
  return{q:`Buy a ${c.n} ${c.f(c.K)} ${call?"call":"put"} for ${c.n==="crude"?c.p.toFixed(2):c.p}. Futures are at ${c.f(r2(F))}. Breakeven?`,c:c.f(r2(be)),t:[c.f(r2(call?c.K-c.p:c.K+c.p)),c.f(c.K),c.f(r2(call?F+c.p:F-c.p))],
   s:[call?`Call: strike + premium`:`Put: strike − premium`,`${c.f(c.K)} ${call?"+":"−"} ${c.n==="crude"?c.p.toFixed(2):c.p} = ${c.f(r2(be))}`,`The current futures price is a distraction.`]}}},
{id:"exp",g:"Options",t:"Profit or loss at expiry",
 m:`<ol><li>Value at expiry = intrinsic value.</li><li><b>Buyer:</b> intrinsic − premium. <b>Writer:</b> premium − intrinsic.</li><li>× point value × contracts.</li></ol><p>Corn 1¢ = $50 · crude $1 = $1,000 · gold $1 = $100.</p>`,
 gen(){const call=Math.random()<.5,wr=Math.random()<.4,n=ri(1,3);
  const c=pk([{n:"corn",u:"¢",K:ri(40,60)*10,p:ri(6,25),mv:()=>ri(-40,50),v:50,f:x=>x+"¢"},{n:"crude",u:"",K:ri(65,90),p:ri(15,40)/10,mv:()=>ri(-60,60)/10,v:1000,f:x=>"$"+r2(x).toFixed(2)},{n:"gold",u:"",K:ri(19,26)*100,p:ri(20,60),mv:()=>ri(-90,120),v:100,f:x=>"$"+r2(x).toLocaleString("en-US")}]);
  const F=r2(c.K+c.mv()),iv=r2(Math.max(0,call?F-c.K:c.K-F)),per=r2(wr?c.p-iv:iv-c.p),tot=per*c.v*n;
  return{q:`A trader ${wr?"writes (sells)":"buys"} ${n} ${c.n} ${c.f(c.K)} ${call?"call":"put"}${n>1?"s":""} at ${c.f(c.p)}. At expiry futures are ${c.f(F)}. Result?`,c:gl(tot),t:[gl(-tot)].concat(iv?[gl((wr?-iv:iv)*c.v*n)]:[]).concat([gl(per*c.v*(n>1?1:10)),gl(r2(wr?c.p:-c.p)*c.v*n*(iv?1:2))]),
   s:[`Intrinsic: ${call?`${c.f(F)} − ${c.f(c.K)}`:`${c.f(c.K)} − ${c.f(F)}`} → ${c.f(iv)}${iv?"":" (expires worthless)"}`,(wr?`Writer: premium − intrinsic = ${c.f(c.p)} − ${c.f(iv)} = `:`Buyer: intrinsic − premium = ${c.f(iv)} − ${c.f(c.p)} = `)+(per<0?"−"+c.f(-per):"+"+c.f(per)),`× ${usd(c.v)} × ${n} = ${gl(tot)}`]}}},
{id:"delta",g:"Options",t:"Delta",
 m:`<div class="cs-eq">Premium change ≈ futures change × delta</div><p>Delta = premium change ÷ futures change. At the money ≈ 0.5.</p>`,
 gen(){if(Math.random()<.5){const d=pk([.25,.3,.4,.5,.6,.75]),f=ri(2,40)/2;return{q:`Futures rise ${f.toFixed(2)} and the option's delta is ${d}. About how much does the premium rise?`,c:r2(f*d).toFixed(2),t:[r2(f/d).toFixed(2),f.toFixed(2),r2(f*(1-d)).toFixed(2)],s:[`Premium change ≈ ${f.toFixed(2)} × ${d} = ${r2(f*d).toFixed(2)}`]}}
  const f=ri(4,40)/2,d=pk([.25,.4,.5,.6,.75]),p=r2(f*d);return{q:`Futures move ${f.toFixed(2)} and the premium moves ${p.toFixed(2)}. What's the delta?`,c:d.toFixed(2),t:[r2(f/p).toFixed(2),r2(1-d).toFixed(2),r2(f*p).toFixed(2)],s:[`Delta = premium change ÷ futures change`,`${p.toFixed(2)} ÷ ${f.toFixed(2)} = ${d.toFixed(2)}`]}}},
{id:"strad",g:"Options",t:"Straddle breakevens",
 m:`<div class="cs-eq">Breakevens = strike ± (call premium + put premium)</div><p>A long straddle profits outside that range. A short straddle profits inside it.</p>`,
 gen(){const K=ri(19,26)*100,c=ri(20,60),p=ri(20,60),T=c+p,f=x=>x.toLocaleString("en-US");
  return{q:`Buy a gold ${f(K)} straddle: call at ${c}, put at ${p}. Breakevens?`,c:`${f(K-T)} and ${f(K+T)}`,t:[`${f(K-c)} and ${f(K+p)}`,`${f(K-T/2)} and ${f(K+T/2)}`,`${f(K-p)} and ${f(K+c)}`],
   s:[`Total premium = ${c} + ${p} = ${T}`,`${f(K)} − ${T} = ${f(K-T)}`,`${f(K)} + ${T} = ${f(K+T)}`]}}},
{id:"vert",g:"Options",t:"Vertical spreads",
 m:`<p><b>Bull call:</b> buy the lower call, sell the higher. <b>Bear put:</b> buy the higher put, sell the lower.</p><ol><li>Net debit = premium paid − premium received = <b>max loss</b>.</li><li>Max profit = gap between strikes − debit.</li><li>Breakeven: bull call = lower strike + debit; bear put = higher strike − debit.</li></ol>`,
 gen(){const bull=Math.random()<.5,lo=ri(68,85),hi=lo+pk([3,4,5]),pa=ri(20,45)/10,pb=r2(pa-ri(8,18)/10),deb=r2(pa-pb),ask=ri(0,2),f=x=>x.toFixed(2);
  const L=bull?[`Buy crude ${lo} call at ${f(pa)}`,`Sell crude ${hi} call at ${f(pb)}`]:[`Buy crude ${hi} put at ${f(pa)}`,`Sell crude ${lo} put at ${f(pb)}`];
  const be=bull?lo+deb:hi-deb,mp=r2(hi-lo-deb);
  if(ask===0)return{q:`What is the breakeven of this ${bull?"bull call":"bear put"} spread?`,l:L,c:"$"+f(be),t:["$"+f(bull?hi-deb:lo+deb),"$"+f(bull?lo+pa:hi-pa),"$"+f(bull?lo-deb:hi+deb)],s:[`Net debit = ${f(pa)} − ${f(pb)} = ${f(deb)}`,bull?`Breakeven = lower strike + debit = ${lo} + ${f(deb)} = ${f(be)}`:`Breakeven = higher strike − debit = ${hi} − ${f(deb)} = ${f(be)}`]};
  if(ask===1)return{q:`What is the MAXIMUM PROFIT of this ${bull?"bull call":"bear put"} spread (crude, 1,000 bbl)?`,l:L,c:usd(mp*1000),t:[usd((hi-lo)*1000),usd(deb*1000),usd((hi-lo+deb)*1000)],s:[`Net debit = ${f(deb)}`,`Max profit = (${hi} − ${lo}) − ${f(deb)} = ${f(mp)}`,`× 1,000 bbl = ${usd(mp*1000)}`]};
  return{q:`What is the MAXIMUM LOSS of this ${bull?"bull call":"bear put"} spread (crude, 1,000 bbl)?`,l:L,c:usd(deb*1000),t:[usd(pa*1000),usd(mp*1000),usd((hi-lo)*1000)],s:[`Max loss = net debit = ${f(pa)} − ${f(pb)} = ${f(deb)}`,`× 1,000 bbl = ${usd(deb*1000)}`]}}}
];
const calcById=Object.fromEntries(CALC.map(c=>[c.id,c]));
function calcQ(id){for(let k=0;k<20;k++){const x=calcById[id].gen(),opts=[...new Set([x.c].concat(x.t))].filter(Boolean);if(opts.length>=3){const o=shuffle(opts.slice(0,4));return Object.assign(x,{id,opts:o,ans:o.indexOf(x.c)})}}}

/* ---------- Calc Gym screens ---------- */
function calcStat(id){const s=(S.calc||{})[id];return s?{n:s.r+s.w,p:Math.round(100*s.r/(s.r+s.w))}:null}
function calcWeakIds(){return CALC.filter(c=>(S.calcWeak||{})[c.id]).map(c=>c.id)}
function calcToggle(id,el){S.calcWeak=S.calcWeak||{};S.calcWeak[id]?delete S.calcWeak[id]:S.calcWeak[id]=1;save();
  if(el){el.classList.toggle("on",!!S.calcWeak[id]);el.innerHTML=S.calcWeak[id]?"&#9733;":"&#9734;"}const w=$("#cweakn");if(w)w.textContent=calcWeakIds().length}
function calcMenu(){
  stopTimer();R=null;closeModal();window.scrollTo(0,0);
  const groups=[...new Set(CALC.map(c=>c.g))];let num=0;
  $("#app").innerHTML=`<div class="hud"><button class="quit" onclick="home()">&#10005;</button><div class="brand" style="font-size:20px">Calc<em>Gym</em></div><div></div></div>
   <p style="color:var(--mute);font-size:13px;margin-bottom:10px">Every calculation the exam asks. Tap &#9734; to mark the ones you're weak on, then drill just those. Numbers change every time.</p>
   <div class="row" style="margin-bottom:6px"><button class="next" style="margin:0" onclick="calcRun(calcWeakIds(),10,'My weak ones')">Drill my &#9733; (<span id="cweakn">${calcWeakIds().length}</span>)</button><button class="next ghost" style="margin:0" onclick="calcRun(CALC.map(c=>c.id),12,'Mixed')">Mixed practice</button></div>
   ${groups.map(g=>`<div class="sect">${esc(g)}</div><div class="card" style="padding:2px 12px">${CALC.filter(c=>c.g===g).map(c=>{num++;const st=calcStat(c.id);
     return `<div class="crow"><button class="cstar ${(S.calcWeak||{})[c.id]?"on":""}" onclick="calcToggle('${c.id}',this)">${(S.calcWeak||{})[c.id]?"&#9733;":"&#9734;"}</button>
      <button class="ctitle" onclick="calcType('${c.id}')"><span class="cnum">${num}</span>${esc(c.t)}</button>
      <span class="cst" style="color:${!st?"var(--mute)":st.p>=80?"var(--green)":st.p>=60?"var(--amber)":"var(--red)"}">${st?st.p+"% · "+st.n:"–"}</span></div>`}).join("")}</div>`).join("")}
   <button class="next ghost" onclick="home()">Back to the floor</button>`;
}
function calcType(id,ex){
  window.scrollTo(0,0);const c=calcById[id],x=ex||calcQ(id),w=(S.calcWeak||{})[id];
  $("#app").innerHTML=`<div class="hud"><button class="quit" onclick="calcMenu()">&larr;</button><div class="brand" style="font-size:20px">Calc<em>Gym</em></div><div></div></div>
   <div class="card cs"><div class="lbl">${esc(c.g)}</div><h3 style="display:flex;justify-content:space-between;align-items:center">${esc(c.t)}<button class="cstar ${w?"on":""}" onclick="calcToggle('${id}',this)">${w?"&#9733;":"&#9734;"}</button></h3>${c.m}</div>
   <div class="card" style="margin-top:10px"><div class="lbl" style="color:var(--amber)">Worked example</div>
    <div class="qtext" style="font-size:16px;margin-top:8px">${esc(x.q)}</div>${x.l?`<div class="posbox">${x.l.map(esc).join("<br>")}</div>`:""}
    <div class="work"><ol>${x.s.map(z=>`<li>${esc(z)}</li>`).join("")}</ol></div>
    <div class="fa" style="margin-top:10px">Answer: ${esc(x.c)}</div></div>
   <div class="row"><button class="next ghost" onclick="calcType('${id}')">Another example</button><button class="next" onclick="calcRun(['${id}'],5,'${esc(c.t).replace(/'/g,"")}')">Practise 5</button></div>
   <button class="next ghost" onclick="calcMenu()">All calculations</button>`;
}
function calcRun(ids,n,label){
  if(!ids.length)return modal(`<h2>Nothing marked yet</h2><p>Tap the &#9734; next to the calculations you struggle with, then come back here.</p><button class="next" onclick="closeModal()">OK</button>`);
  let order=[];while(order.length<n)order=order.concat(shuffle(ids));
  R={mode:"calc",items:order.slice(0,n).map(calcQ),i:0,right:0,answered:null,label,ids,res:{}};calcPlay();
}
function calcPlay(){
  window.scrollTo(0,0);const x=R.items[R.i],n=R.items.length,c=calcById[x.id];R.answered=null;
  $("#app").innerHTML=`<div class="hud"><button class="quit" onclick="calcMenu()">&#10005;</button><div class="prog"><i style="width:${100*R.i/n}%"></i></div><div class="hudr">${R.i+1}/${n}</div></div>
   <div class="chips"><span class="chip" style="color:var(--amber);border-color:var(--amberD)">CALC GYM</span><span class="chip">${esc(c.t)}</span><span class="chip">Right <b>${R.right}</b>/${R.i}</span></div>
   <div class="qcard"><div class="qtext">${esc(x.q)}</div>${x.l?`<div class="posbox">${x.l.map(esc).join("<br>")}</div>`:""}
   <div class="opts">${x.opts.map((o,i)=>`<button class="opt" onclick="calcAns(${i})"><span class="key">${"abcd"[i]}</span><span>${esc(o)}</span></button>`).join("")}</div>
   <div id="cfb"></div></div>`;
}
function calcAns(i){
  if(R.answered!=null)return;const x=R.items[R.i],ok=i===x.ans;R.answered=i;
  S.calc=S.calc||{};const s=S.calc[x.id]||{r:0,w:0};ok?s.r++:s.w++;S.calc[x.id]=s;
  const rs=R.res[x.id]||{r:0,w:0};ok?rs.r++:rs.w++;R.res[x.id]=rs;if(ok)R.right++;save();
  document.querySelectorAll(".opt").forEach((b,k)=>{b.disabled=true;if(k===x.ans)b.classList.add("ok");else if(k===i)b.classList.add("bad")});
  $("#cfb").innerHTML=`<div class="fb ${ok?"ok":"bad"}"><b>${ok?"Correct.":"Not quite. Answer: "+esc(x.c)}</b><div class="work"><div class="lbl">Worked calculation</div><ol>${x.s.map(z=>`<li>${esc(z)}</li>`).join("")}</ol></div></div>
   <button class="next" onclick="calcNext()">${R.i<R.items.length-1?"Next &rarr;":"See results"}</button>`;
  setTimeout(()=>{const b=$("#cfb");b&&b.scrollIntoView({behavior:"smooth",block:"nearest"})},50);
}
function calcNext(){
  R.i++;if(R.i<R.items.length)return calcPlay();
  window.scrollTo(0,0);const pct=Math.round(100*R.right/R.items.length),ids=Object.keys(R.res);
  $("#app").innerHTML=`<div class="res-head"><div class="lbl">Calc Gym &middot; ${esc(R.label)}</div><div class="big">${pct}%</div><div class="lbl" style="margin-top:6px">${R.right}/${R.items.length} right</div></div>
   <div class="card" style="padding:2px 12px">${ids.map(id=>{const r=R.res[id],w=(S.calcWeak||{})[id];return `<div class="crow"><button class="cstar ${w?"on":""}" onclick="calcToggle('${id}',this)">${w?"&#9733;":"&#9734;"}</button><button class="ctitle" onclick="calcType('${id}')">${esc(calcById[id].t)}</button><span class="cst" style="color:${r.w?"var(--red)":"var(--green)"}">${r.r}/${r.r+r.w}</span></div>`}).join("")}</div>
   <p style="color:var(--mute);font-size:12px;margin-top:8px;text-align:center">Tap &#9734; to add a type to your weak list, or a name to see the method.</p>
   <div class="row" style="margin-top:12px"><button class="next ghost" onclick="calcMenu()">All calculations</button><button class="next" onclick="calcRun(R.ids,R.items.length,R.label)">Go again</button></div>`;
}
