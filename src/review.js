/* ---------- Final Review: built from Sam's actual ExamFX misses (Dec 2026) ----------
   Every fact here comes from an ExamFX question he got wrong or from the textbook. */
const REVIEW={
habits:[
 ["Direction · Dollars · Total","Before looking at the options, say the full answer: gain or loss, the amount, and per contract or total. Then find that exact option. (Cost you 4 marks on Final #4.)"],
 ["Absolute word or specific number","Always, never, all, every, only, or an exact figure like 'monthly' or 'every six months': be suspicious. But CHECK it against what you know: 'at least quarterly' (Disclosure Document performance) is TRUE."],
 ["Split positions","Two prices = two calculations. 4 contracts at one price + 6 at another: work each part, then add. Don't multiply the whole lot by one move."],
 ["'Ruled out' / 'NOT' / 'irrelevant'","Flip the question: find the ONE option that doesn't fit. Expecting a rise? Selling calls is the one that's ruled out."],
 ["Who · What · Qualifier","Pin down who (FCM, IB, AP, CPO, CTA; buyer or writer; long or short), the action, and EXCEPT/NOT/FIRST before reading the options."],
 ["Only change with a reason","Change an answer only if you can name the word or rule that makes it wrong. 'Feels off' is not a reason."],
 ["Pace","2½ hours for 120 questions = about 1¼ minutes each. Flag slow ones and come back. Never leave a blank."]
],
dump:[
 ["Grains","5,000 bu · 1¢ = $50"],["Crude","1,000 bbl · 1¢ = $10 · $1 = $1,000"],["Gold","100 oz · $1 = $100"],["Silver","5,000 oz"],
 ["Live / feeder cattle","40,000 lb / 50,000 lb"],["Orange juice","15,000 lb"],
 ["T-bond futures","1/32 = $31.25 · 1 point = $1,000"],["T-bond options","1/64 = $15.625"],
 ["T-bill & Eurodollar","0.01 (1 bp) = $25"],["S&P / E-mini","$250 / $50 per point"],
 ["Euro / Swiss franc / yen","€125,000 / CHF 125,000 / ¥12,500,000"],
 ["FCM / independent IB capital","$1,000,000 / $45,000"],["CPO exemption","≤ $400,000 AND ≤ 15 participants"],
 ["Discretionary","Written POA · 2 yrs experience · $5,000 minimum"],["Records","5 years, first 2 readily accessible"],
 ["Price limit after 3 limit days (CBOT)","150% of the old limit (10¢ → 15¢)"],["NFA max fine","$500,000 per violation"],["Arbitration","File within 2 years"]
],
regs:[
 ["A CPO that also advises its own pool…","MUST also register as a CTA."],
 ["Who sets minimum customer margins?","The exchange (via SPAN), not the CFTC."],
 ["Purpose of daily price limits","To limit volatility, not to 'protect investors'. And not ALL contracts have them."],
 ["NFA Business Conduct Committee","Its DECISIONS are made public. Complaints are NOT."],
 ["Disclosure Document performance data","At least QUARTERLY (not monthly)."],
 ["CTA Disclosure Document background","ALWAYS: 5 years of business background, commodity AND other business. Not just for new CTAs."],
 ["Block orders (Rule 2-10)","Customer and proprietary accounts CAN be combined and allocated after execution."],
 ["Clearing member and a correspondent firm","Must know the correspondent's positions, but NOT whether its customers are fully margined."],
 ["Risk vs potential profit","DIRECTLY related: more risk, more potential return."],
 ["Elastic in supply","Supply rises when the price rises. Read supply vs demand!"],
 ["IMM (International Monetary Market)","A division of the CME (Chicago Mercantile Exchange)."],
 ["CME Globex regular hours","SUNDAY 5:00 p.m. CT to Friday 4:00 p.m. CT."],
 ["Disclosure Document performance data (missed twice)","At least QUARTERLY = TRUE. Monthly = false."]
],
markets:[
 ["Customer misses a margin call","The FCM MAY close out the position, but is NOT obliged to."],
 ["One customer's funds for another's margin","NOT allowed without written authorisation."],
 ["Discretionary account: financial statement?","NOT required."],
 ["Discretionary power of attorney (CME/CBOT)","Good until revoked (revocation in writing). No six-monthly renewal."],
 ["$5,000 minimum equity applies to…","Discretionary accounts only, NOT options accounts."],
 ["KYC (Rule 2-30) for some customers","Proper risk disclosure can be telling them futures are too risky for them."],
 ["Market-if-touched (MIT)","A limit's twin: sell MIT sits ABOVE the market and triggers at or above. Buy MIT sits below."],
 ["AP and stop-loss orders","An AP may say a stop can limit losses, but can NEVER guarantee it, or the fill price."],
 ["What does a hedger watch most?","The BASIS (cash vs futures), not price direction."],
 ["Short-term interest rates and the grain basis","They ARE a factor (cost of carry)."],
 ["Owns grain and will sell it","Short hedge: SELL futures. Sellers sell."],
 ["Long put exercised","Short futures AT THE STRIKE price. Exercise is always at the strike."],
 ["Assignment","On exercise, BOTH the buyer and the writer are assigned futures positions."],
 ["Long-term vs intermediate bonds","Long-term prices react MORE sharply to yield changes."],
 ["KYC: 'too risky' (missed twice)","TRUE: some customers need only be told futures are too risky and unsuitable for them."],
 ["Intra-market vs inter-market (missed twice)","INTRA = within ONE exchange (same or different commodity). INTER = two exchanges. Think intrastate vs interstate."],
 ["Block orders: allocation","Allocation is set beforehand on a list on file, NOT written on the order ticket. 'Order states the allocation' = FALSE."],
 ["Buy stop","Sits ABOVE the market: closes out a SHORT in a RISING market."],
 ["Exporter delivering soybeans at market price","Seller hedges by SELLING futures, against falling soybean prices."],
 ["Why a hedge isn't full protection","The BASIS may change while the hedge is on. (Not 'all of the above'.)"],
 ["Thinly traded markets","LITTLE speculation = MORE volatile. Speculators add liquidity and smooth prices."],
 ["Short-term vs long-term rates","Hedge short rates (T-bills) with SHORT-term futures (Eurodollar/T-bill), not T-bonds. Expect yields to fall and plan to buy → BUY futures. GNMAs are long-term, so they correlate LEAST with 3-month T-bills."],
 ["Foreign firm, dollar rising","Hedge in the FOREIGN currency's futures. French firm paying dollars, dollar rising → SELL French franc futures."]
],
calcs:[
 ["Stock index hedge","Protecting a portfolio = SELL. Contracts = value ÷ (index × $ per point), round DOWN. $750,000 ÷ (401 × $250) = 7.48 → sell 7."],
 ["Spread result","Each leg sell − buy, then add. Decide gain or LOSS before choosing. Eurodollar spread: −0.10 + 0.07 = −3 bp × $25 × 12 = $900 LOSS."],
 ["T-bond spread","Work in 32nds: Sept −2 21/32, Dec +3 10/32 → +21/32 × $31.25 × 10 = $6,562.50 GAIN."],
 ["Multiple contracts and commissions","Per contract first, then × contracts, then − commission × contracts. OJ: 6.05¢ × 15,000 = $907.50 × 2 = $1,815 − $150 = $1,665."],
 ["Eurodollar outright","Bought 94.44, sold 94.14 = −30 bp × $25 = $750 loss. NOT $31.25 (that's the T-bond 32nd)."],
 ["% loss on margin","Price × % move = loss per unit, ÷ margin per unit. $2.25 × 4% = 9¢; 9¢ ÷ 12.5¢ margin = 72% loss."],
 ["Split sale: live cattle","4 at −0.05¢ × 40,000 = −$80; 6 at −1.60¢ × 40,000 = −$3,840. Total −$3,920. Do BOTH parts."]
]};
function reviewCards(){const c=[];["regs","markets","calcs"].forEach(k=>REVIEW[k].forEach(([f,b])=>c.push({id:null,f:`<div class="fq">${esc(f)}</div>`,b:`<div class="fa" style="font-size:16px">${esc(b)}</div>`})));
  REVIEW.dump.forEach(([f,b])=>c.push({id:null,f:`<div class="lbl">Brain dump</div><div class="fq">${esc(f)}</div>`,b:`<div class="fa">${esc(b)}</div>`}));return c}
function finalReview(){
  stopTimer();R=null;closeModal();window.scrollTo(0,0);
  const list=(arr,col)=>arr.map(([f,b])=>`<div class="rvw"><div class="rvw-q">${esc(f)}</div><div class="rvw-a" style="color:${col||"var(--green)"}">${esc(b)}</div></div>`).join("");
  $("#app").innerHTML=`<div class="hud"><button class="quit" onclick="home()">&#10005;</button><div class="brand" style="font-size:20px">Where I'm<em>Going Wrong</em></div><div></div></div>
   <p style="color:var(--mute);font-size:13px;margin-bottom:10px">Built from your ExamFX misses. Read it, then test yourself with the flashcards: covering the answer and recalling it beats rereading.</p>
   <button class="next" style="margin-top:0" onclick="R={mode:'flash',cards:shuffle(reviewCards()),i:0,knew:0,again:[],label:'My misses'};playFlash()">Flashcards: all ${reviewCards().length} cards</button>
   <div class="sect">1 · Exam habits <span class="lbl">worth ~5 marks</span></div><div class="card">${list(REVIEW.habits,"var(--amber)")}</div>
   <div class="sect">2 · Brain dump <span class="lbl">write on the scratch board at the start</span></div><div class="card"><table class="cs-t">${REVIEW.dump.map(([a,b])=>`<tr><td>${esc(a)}</td><td><b>${esc(b)}</b></td></tr>`).join("")}</table></div>
   <div class="sect">3 · Regulations I got wrong</div><div class="card">${list(REVIEW.regs)}</div>
   <div class="sect">4 · Market rules I got wrong</div><div class="card">${list(REVIEW.markets)}</div>
   <div class="sect">5 · Calculations I fumbled</div><div class="card">${list(REVIEW.calcs)}</div>
   <div class="row" style="margin-top:12px"><button class="next ghost" onclick="home()">Floor</button><button class="next" onclick="calcMenu()">Calc Gym</button></div>`;
}

/* ---------- Exam Day: Tue 8 Dec, 8:30 ---------- */
const EXAMDAY={
 tonight:["ID and exam confirmation laid out","Route and travel time checked","Alarm set for 6:30","Revision away by 9pm","Water, not another beer","Bed early"],
 morning:[["6:30","Up. Proper breakfast. No new material."],["7:00","Brain dump from memory on paper, 5 minutes. Then check it against the list below. Put it away."],["7:30","Leave. Aim to arrive by 8:00."],["8:15","Toilet. Three slow breaths. Phone away."],["8:30","Go."]],
 evidence:[["Regs part","66% → 86% → 97% in a week"],["Random Final #1","86% (108 of 125)"],["Quick mocks tonight","4 out of 4 passed"],["Your misses","Slips and misreads, not gaps. Slowing down fixes them."]],
 routine:[["1 · Last line first","Know what they're asking before you read the setup."],["2 · Who · what · qualifier","FCM/IB/AP/CPO/CTA? Buyer or writer? NOT / EXCEPT / ruled out?"],["3 · Say the answer","Gain or loss, the amount, per contract or total, BEFORE looking at the options."],["4 · Match exactly","Check the option matches your figure before you tap. Then move on."],["5 · Flag, don't stall","Over 2 minutes? Flag it and come back. Never leave a blank."]],
 hooks:[["Afraid of prices rising?","BUY futures (long hedge). Afraid of a fall? SELL (short hedge)."],["Basis","Cash − futures. Short hedge wins when basis strengthens; long hedge when it weakens."],["Eurodollar / T-bill","1 bp = $25. T-bond futures 1/32 = $31.25; T-bond OPTIONS in 64ths."],["Intra-market vs inter-market","Intra = ONE exchange. Inter = two exchanges."],["Two prices in the question","Two calculations, then add."],["Buy stop","Above the market: closes a short in a rising market."],["Hedging short-term rates","Use Eurodollar / T-bill futures, not T-bonds."],["Foreign firm, dollar rising","Hedge in its OWN currency's futures: sell them."],["KYC: 'too risky'","TRUE: you can just tell them futures are too risky."],["Disclosure Document performance","At least QUARTERLY = TRUE."],["Call / put breakeven","Call = strike + premium. Put = strike − premium."],["CPO exemption","≤ $400,000 AND ≤ 15 participants."]],
 nerves:[["Heart racing","Breathe in 4, hold 4, out 6. Three times. Then reread the question slowly."],["Blank on a question","Flag it and move on. The answer often turns up in a later question."],["Feeling behind","You've been finishing with 30+ minutes spare. You have time."],["One bad question","It's under 1% of the exam. Let it go."]]
};
function edCards(){return EXAMDAY.hooks.map(([f,b])=>({id:null,f:`<div class="lbl">Exam day hook</div><div class="fq">${esc(f)}</div>`,b:`<div class="fa" style="font-size:16px">${esc(b)}</div>`}))}
function edTick(k){S.ed=S.ed||{};S.ed[k]=!S.ed[k];save();examDay()}
function examDay(){
  stopTimer();R=null;closeModal();
  const y=window.scrollY,ed=S.ed||{};
  const ex=new Date(2026,11,8,8,30),ms=ex-Date.now();
  const cd=ms>0?(ms>864e5?Math.floor(ms/864e5)+"d "+Math.floor(ms%864e5/36e5)+"h":Math.floor(ms/36e5)+"h "+Math.floor(ms%36e5/6e4)+"m")+" to go":"Go and pass it.";
  const list=(arr,col)=>arr.map(([f,b])=>`<div class="rvw"><div class="rvw-q">${esc(f)}</div><div class="rvw-a" style="color:${col||"var(--green)"}">${esc(b)}</div></div>`).join("");
  $("#app").innerHTML=`<div class="hud"><button class="quit" onclick="home()">&#10005;</button><div class="brand" style="font-size:20px">Exam<em>Day</em></div><div></div></div>
   <div class="card" style="text-align:center;border-color:var(--green)"><div class="lbl">Series 3 · Tuesday 8 December · 8:30</div><div style="font:800 28px var(--mono);color:var(--green);margin-top:6px">${cd}</div><div style="color:var(--mute);font-size:13px;margin-top:4px">70% in each part. You've been clearing it.</div></div>
   <div class="sect">1 · Tonight</div><div class="card">${EXAMDAY.tonight.map((t,k)=>`<button class="toggle" onclick="edTick('t${k}')"><span style="${ed["t"+k]?"text-decoration:line-through;color:var(--mute)":""}">${esc(t)}</span><span class="${ed["t"+k]?"pos":""}" style="font-size:18px">${ed["t"+k]?"&#10003;":"&#9675;"}</span></button>`).join("")}</div>
   <div class="sect">2 · The morning</div><div class="card"><table class="cs-t">${EXAMDAY.morning.map(([a,b])=>`<tr><td style="vertical-align:top;width:52px"><b>${esc(a)}</b></td><td style="text-align:left;font-family:var(--sans)">${esc(b)}</td></tr>`).join("")}</table></div>
   <div class="sect">3 · Why you're ready</div><div class="card">${list(EXAMDAY.evidence)}</div>
   <div class="sect">4 · Every question <span class="lbl">this stops the slips</span></div><div class="card">${list(EXAMDAY.routine,"var(--amber)")}</div>
   <div class="sect">5 · Last-look hooks</div>
   <button class="next" style="margin-top:0" onclick="R={mode:'flash',cards:shuffle(edCards()),i:0,knew:0,again:[],label:'Exam day hooks'};playFlash()">Flashcards: ${EXAMDAY.hooks.length} hooks</button>
   <div class="card">${list(EXAMDAY.hooks)}</div>
   <div class="sect">6 · Brain dump <span class="lbl">write it from memory first</span></div><div class="card"><table class="cs-t">${REVIEW.dump.map(([a,b])=>`<tr><td>${esc(a)}</td><td><b>${esc(b)}</b></td></tr>`).join("")}</table></div>
   <div class="sect">7 · If the nerves hit</div><div class="card">${list(EXAMDAY.nerves,"var(--amber)")}</div>
   <button class="next ghost" style="margin-top:12px" onclick="home()">Floor</button>`;
  window.scrollTo(0,y);
}
