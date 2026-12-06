/* ---------- Final Review: built from Sam's actual ExamFX misses (Dec 2026) ----------
   Every fact here comes from an ExamFX question he got wrong or from the textbook. */
const REVIEW={
habits:[
 ["Direction · Dollars · Total","Before looking at the options, say the full answer: gain or loss, the amount, and per contract or total. Then find that exact option. (Cost you 4 marks on Final #4.)"],
 ["Absolute word or specific number","Always, never, all, every, only, or an exact figure like 'monthly' or 'every six months': assume FALSE unless you can confirm every word."],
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
 ["Elastic in supply","Supply rises when the price rises. Read supply vs demand!"]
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
 ["Long-term vs intermediate bonds","Long-term prices react MORE sharply to yield changes."]
],
calcs:[
 ["Stock index hedge","Protecting a portfolio = SELL. Contracts = value ÷ (index × $ per point), round DOWN. $750,000 ÷ (401 × $250) = 7.48 → sell 7."],
 ["Spread result","Each leg sell − buy, then add. Decide gain or LOSS before choosing. Eurodollar spread: −0.10 + 0.07 = −3 bp × $25 × 12 = $900 LOSS."],
 ["T-bond spread","Work in 32nds: Sept −2 21/32, Dec +3 10/32 → +21/32 × $31.25 × 10 = $6,562.50 GAIN."],
 ["Multiple contracts and commissions","Per contract first, then × contracts, then − commission × contracts. OJ: 6.05¢ × 15,000 = $907.50 × 2 = $1,815 − $150 = $1,665."],
 ["Eurodollar outright","Bought 94.44, sold 94.14 = −30 bp × $25 = $750 loss. NOT $31.25 (that's the T-bond 32nd)."]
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
