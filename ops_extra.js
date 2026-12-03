(function(){
const L={done:"منجزة",active:"جارية",open:"مفتوحة",paused:"متوقفة",cancelled:"ملغاة",unknown:"غير محددة",closed:"مغلقة"};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let D,f="all",q="";
function build(){
 const root=document.getElementById("root");if(!root||document.getElementById("ops-extra"))return;
 const t=D.tasks,c=s=>t.filter(x=>x.status==s).length,p=D.income.payhip,g=D.cn||{};
 const k=[["مهام مفتوحة وجارية",c("open")+c("active")+c("paused")],["مهام منجزة",c("done")],["منتجات Payhip",g.payhip_products??"-"],["إجمالي الزيارات",g.total_all_time??"-"],["مبيعات Payhip",p.sales],["الدخل $",p.revenue_usd],["مشاهدات اليوم",g.today_views??"-"],["زوار اليوم",g.today_visitors??"-"]];
 const w=document.createElement("div");w.id="ops-extra";
 w.innerHTML='<div class="sec"><h2>ملخص سريع للمهام والدخل</h2><div class="xgrid">'+k.map(x=>'<div class="xk"><b>'+esc(x[1])+'</b><small>'+x[0]+'</small></div>').join("")+'</div></div>'
 +'<div class="sec"><h2>المهام غير المنجزة</h2><div class="card"><div id="xf" class="xf"></div><input id="xq" placeholder="ابحث في المهام أو اكتب رقمًا"><div id="xl"></div></div></div>'
 +'<div class="sec"><h2>روابط سريعة</h2><div class="xlinks">'+D.links.map(l=>'<a href="'+esc(l.u)+'" target="_blank" rel="noopener">'+esc(l.t)+'</a>').join("")+'</div></div>';
 root.insertBefore(w,root.firstChild);
 document.getElementById("xq").oninput=e=>{q=e.target.value.trim();list()};
 filt();list();
}
function filt(){const el=document.getElementById("xf");el.innerHTML=[["all","الكل"],...Object.entries(L).filter(([k])=>k!="done"&&k!="cancelled"&&k!="closed"&&k!="unknown")].map(([k,v])=>'<button data-k="'+k+'" class="'+(k==f?"on":"")+'">'+v+'</button>').join("");el.querySelectorAll("button").forEach(b=>b.onclick=()=>{f=b.dataset.k;filt();list()})}
function list(){const r=D.tasks.filter(t=>t.status!="done"&&t.status!="cancelled"&&t.status!="closed"&&(f=="all"||t.status==f)&&(!q||t.title.includes(q)||String(t.n)==q));
 document.getElementById("xl").innerHTML=r.map(t=>'<div class="xt"><span class="xn">مهمة '+t.n+'</span><span class="xtt">'+esc(t.title)+'</span><span class="xb s-'+t.status+'">'+L[t.status]+'</span></div>').join("")||'<div class="pr">لا نتائج</div>'}
Promise.all([fetch("ops_tasks.json?t="+Date.now(),{cache:"no-store"}).then(r=>r.json()),fetch("counts.json?t="+Date.now(),{cache:"no-store"}).then(r=>r.json()).catch(()=>({}))]).then(([d,cn])=>{D=d;D.cn=cn;
 const iv=setInterval(()=>{if(document.getElementById("root")&&document.getElementById("root").children.length){build();}},400);
 new MutationObserver(()=>{if(!document.getElementById("ops-extra"))build()}).observe(document.getElementById("root"),{childList:true});
 setTimeout(()=>clearInterval(iv),15000);build()}).catch(()=>{});
})();
