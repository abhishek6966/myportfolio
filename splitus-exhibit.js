(() => {
'use strict';
const people=['Asha','Ben','Maya','Leo','Priya','Sam'];
const sample=[4,5,3,2,1,1], total=16, unit=300;
const money=cents=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(cents/100);
const stories=[
 ['Live bill rooms','Friends join the same bill and claim their own items or quantities. The group can see what is still unclaimed.','Share a room code → Claim items → See shares'],
 ['Trips with different payers','Log the hotel, fuel and dinner under whoever paid, then see a single balance for each person instead of settling each receipt separately.','Asha paid $120 · Ben $60 · Maya $60'],
 ['Room rent and shared bills','Split rent by shares or exact amounts, and keep shared household bills alongside it.','Rent · utilities · household costs'],
 ['Expense history and charts','Track expenses over time and compare categories or periods to see where spending rose.','Categories · trends · date ranges'],
 ['AI spending advisor','Ask about a date, a month, or the year. The advisor reviews saved transactions in that period to explain where spending changed and where you might cut back.','“Which category did I spend the most on this year?”'],
 ['Receipt scanning and split rules','Bring in an itemized receipt, then divide by items, equal shares, exact amounts, percentages, or custom shares.','Receipt → Items and quantities → Shares']
];
function calculate(q){
 const assigned=q.reduce((a,b)=>a+b,0);
 if(q.length!==people.length||!q.every(n=>Number.isInteger(n)&&n>=0)||assigned>total)throw new RangeError('Invalid unit allocation');
 return {assigned,unclaimed:total-assigned,shares:q.map(n=>n*unit),reimbursement:(assigned-q[0])*unit};
}
function render(){
 return `<div class="splitus-layout"><section class="splitus-sandbox" aria-labelledby="splitus-sample-title">
  <div class="splitus-sample-head"><div><p class="kicker">Interactive example · Sample data</p><h4 id="splitus-sample-title">One shared item, six different shares</h4></div><b>${money(total*unit)} paid</b></div>
  <p>Asha paid for 16 snack packs at $3 each. Change a quantity to see how each share changes.</p>
  <div class="splitus-quantity-list">${people.map((name,i)=>`<div class="splitus-person">
   <label for="splitus-units-${i}">${name}${i===0?' <small>Paid the bill</small>':''}</label>
   <input id="splitus-units-${i}" type="number" min="0" max="16" step="1" inputmode="numeric" value="${sample[i]}" aria-label="${name}’s quantity" data-splitus-unit="${i}">
   <b data-splitus-share="${i}">${money(sample[i]*unit)}</b></div>`).join('')}</div>
  <div class="splitus-summary"><output id="splitus-sample-result" aria-live="polite"></output><button type="button" id="splitus-reset">Reset example</button></div>
 </section><aside class="splitus-insights" aria-labelledby="splitus-insights-title">
  <p class="kicker">Spending insights · Sample data</p><h4 id="splitus-insights-title">What changed this month?</h4>
  <div class="splitus-chart-legend"><i></i> Previous month <i></i> This month</div>
  <ul class="splitus-chart" aria-label="Sample spending by category">${[['Dining',120,180],['Groceries',148,130],['Transport',82,110]].map(([k,a,b])=>`<li><strong>${k}</strong><span aria-label="${k}: ${money(a*100)} previous month, ${money(b*100)} this month"><i style="--bar:${a/2}%"></i><i style="--bar:${b/2}%"></i></span><b>${money(b*100)}</b></li>`).join('')}</ul>
  <div class="splitus-advisor"><small>Example advisor question</small><strong>“Where did I spend more this month?”</strong><p>Dining rose by $60, the largest increase in these sample transactions.</p></div>
 </aside></div><div class="splitus-features" aria-label="Key Splitus capabilities">${stories.map(([title,body,line])=>`<section><h4>${title}</h4><p>${body}</p><small>${line}</small></section>`).join('')}</div>`;
}
function mount(scope){
 const controls=[...scope.querySelectorAll('[data-splitus-unit]')],shares=[...scope.querySelectorAll('[data-splitus-share]')];
 const q=sample.slice(), output=scope.querySelector('#splitus-sample-result');
 function show(){
  const r=calculate(q);
  for(let j=0;j<q.length;j++){controls[j].max=total-r.assigned+q[j];shares[j].textContent=money(r.shares[j]);}
  output.textContent=`${r.assigned} of ${total} packs assigned · ${money(r.reimbursement)} back to Asha${r.unclaimed?' · '+r.unclaimed+' still unclaimed':''}`;
 }
 controls.forEach((el,i)=>{
  el.addEventListener('input',()=>{
   if(el.value==='')return;
   const assignedOthers=q.reduce((a,b,j)=>j===i?a:a+b,0);
   q[i]=Math.max(0,Math.min(total-assignedOthers,Math.trunc(Number(el.value)||0)));
   if(Number(el.value)!==q[i])el.value=q[i];
   show();
  });
  el.addEventListener('blur',()=>{el.value=q[i];});
 });
 scope.querySelector('#splitus-reset').addEventListener('click',()=>{q.splice(0,q.length,...sample);controls.forEach((el,i)=>{el.value=q[i];});show();});
 show();
}
window.splitusExhibit={render,mount,calculate};
})();
