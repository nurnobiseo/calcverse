const groups = [
  {name:"Basic",icon:"⌗",tools:[
    ["Basic Arithmetic","＋","basic","Numbers and the four basic operations.",[["a","First number"],["op","Operation","select",[["+","Add"],["-","Subtract"],["*","Multiply"],["/","Divide"],["%","Remainder"],["^","Power"]]],["b","Second number"]]],
    ["Percentage Calculator","％","percent","Percent of, percentage change, increase and decrease.",[["mode","Calculation","select",[["of","X% of Y"],["is","X is what % of Y"],["change","Percentage change X → Y"],["increase","Increase X by Y%"],["decrease","Decrease X by Y%"]]],["a","Value X"],["b","Value Y / percent"]]],
    ["Fraction Calculator","½","fraction","Add, subtract, multiply and divide fractions.",[["a","Numerator A"],["b","Denominator A"],["op","Operation","select",[["+","Add"],["-","Subtract"],["*","Multiply"],["/","Divide"]]],["c","Numerator B"],["d","Denominator B"]]],
    ["Ratio Calculator","∶","ratio","Simplify a ratio and optionally scale it.",[["a","First value"],["b","Second value"],["scale","Scale factor (optional)"]]],
    ["Average Calculator","x̄","average","Mean, median, mode and range.",[["nums","Numbers (comma separated)","text"]]],
    ["Rounding Calculator","≈","round","Round a number to decimal places.",[["a","Number"],["b","Decimal places","number",null,"2"],["mode","Rounding","select",[["round","Nearest"],["ceil","Up"],["floor","Down"]]]]],
    ["Random Number Generator","⚄","random","Generate random integers in a chosen range.",[["a","Minimum","number",null,"1"],["b","Maximum","number",null,"100"],["n","How many?","number",null,"1"]]]
  ]},
  {name:"Scientific & Math",icon:"∑",tools:[
    ["Scientific Calculator","∑","scientific","Evaluate basic scientific expressions.",[["expr","Expression (e.g. sqrt(25)+sin(pi/2))","text"]]],
    ["Quadratic Equation Solver","x²","quadratic","Solve ax² + bx + c = 0.",[["a","Coefficient a"],["b","Coefficient b"],["c","Coefficient c"]]],
    ["Linear Equation Solver","＝","linear","Solve ax + b = c.",[["a","Coefficient a"],["b","Constant b"],["c","Result c"]]],
    ["Prime & Factor Calculator","№","prime","Check whether an integer is prime and list factors.",[["a","Integer"]]],
    ["GCD & LCM Calculator","⋂","gcd","Find greatest common divisor and least common multiple.",[["a","First integer"],["b","Second integer"]]],
    ["Exponent & Root Calculator","√","power","Calculate powers and nth roots.",[["a","Base / radicand"],["b","Exponent / root degree"],["mode","Operation","select",[["pow","Power"],["root","Root"]]]]],
    ["Permutation & Combination","n!","combinatorics","Calculate nPr and nCr.",[["a","n (total items)"],["b","r (selected items)"],["mode","Calculation","select",[["npr","Permutation"],["ncr","Combination"]]]]]
  ]},
  {name:"Finance",icon:"＄",tools:[
    ["Loan / EMI Calculator","＄","loan","Monthly payment and total interest.",[["a","Loan amount"],["b","Annual interest rate (%)"],["c","Term (years)"]]],
    ["Mortgage Calculator","⌂","mortgage","Estimate monthly mortgage payments.",[["a","Home price"],["b","Down payment"],["c","Annual interest rate (%)"],["d","Term (years)"]]],
    ["Compound Interest Calculator","↗","compound","Estimate compounded growth and regular contributions.",[["a","Initial principal"],["b","Annual rate (%)"],["c","Years"],["d","Contribution per period","number",null,"0"],["freq","Periods per year","select",[["1","Annually"],["2","Semi-annually"],["4","Quarterly"],["12","Monthly"],["365","Daily"]]]]],
    ["Simple Interest Calculator","％","simpleinterest","Calculate simple interest and final balance.",[["a","Principal"],["b","Annual rate (%)"],["c","Time (years)"]]],
    ["Savings Goal Calculator","◎","savings","Find the monthly saving needed to reach a target.",[["a","Savings goal"],["b","Current savings"],["c","Annual rate (%)"],["d","Months to goal"]]],
    ["Tip & Split Calculator","÷","tip","Split a bill including tip.",[["a","Bill amount"],["b","Tip (%)"],["c","People","number",null,"1"]]],
    ["Discount Calculator","%","discount","Calculate sale price and savings.",[["a","Original price"],["b","Discount (%)"]]],
    ["Profit Margin Calculator","↗","margin","Calculate profit, margin and markup.",[["a","Cost"],["b","Selling price"]]],
    ["VAT / Tax Calculator","▤","tax","Add tax to a price or remove tax from a total.",[["a","Amount"],["b","Tax rate (%)"],["mode","Operation","select",[["add","Add tax"],["remove","Remove tax from total"]]]]],
    ["Currency Calculator","¤","currency","Convert using an exchange rate you enter.",[["a","Amount"],["b","Rate (target per 1 source)"],["from","From currency","text",null,"USD"],["to","To currency","text",null,"BDT"]]]
  ]},
  {name:"Health & Fitness",icon:"♥",tools:[
    ["BMI Calculator","♥","bmi","Body mass index estimate.",[["a","Weight (kg)"],["b","Height (cm)"]]],
    ["BMR Calculator","♨","bmr","Estimate basal metabolic rate.",[["a","Weight (kg)"],["b","Height (cm)"],["c","Age (years)"],["sex","Sex","select",[["male","Male"],["female","Female"]]]]],
    ["Calorie Needs Calculator","⚡","calories","Estimate daily maintenance calories.",[["a","Weight (kg)"],["b","Height (cm)"],["c","Age (years)"],["sex","Sex","select",[["male","Male"],["female","Female"]]],["activity","Activity","select",[["1.2","Sedentary"],["1.375","Light"],["1.55","Moderate"],["1.725","Very active"],["1.9","Extra active"]]]]],
    ["Ideal Weight Calculator","⚖","idealweight","Estimate ideal weight using the Devine formula.",[["a","Height (cm)"],["sex","Formula","select",[["male","Male"],["female","Female"]]]]],
    ["Water Intake Calculator","◒","water","Rough daily hydration estimate.",[["a","Weight (kg)"],["b","Activity minutes per day","number",null,"30"]]]
  ]},
  {name:"Date & Time",icon:"◷",tools:[
    ["Age Calculator","🎂","age","Calculate age in years, months and days.",[["a","Date of birth","date"],["b","As of date","date",null,new Date().toISOString().slice(0,10)]]],
    ["Date Difference Calculator","▦","datediff","Calculate the days between two dates.",[["a","Start date","date"],["b","End date","date"]]],
    ["Add / Subtract Dates","＋","dateadd","Add or subtract days from a date.",[["a","Start date","date"],["b","Number of days (negative to subtract)"]]],
    ["Time Duration Calculator","◷","time","Calculate duration between two times.",[["a","Start time","time"],["b","End time","time"]]]
  ]},
  {name:"Conversion",icon:"⇄",tools:[
    ["Unit Converter","⇄","units","Convert length, mass, temperature, area, volume and speed.",[["kind","Unit type","select",[["length","Length"],["mass","Mass"],["temp","Temperature"],["area","Area"],["volume","Volume"],["speed","Speed"]]],["a","Value"]]],
    ["Data Storage Converter","▣","data","Convert bytes, KB, MB, GB and TB.",[["a","Value"],["from","From","select",[["B","Bytes"],["KB","Kilobytes"],["MB","Megabytes"],["GB","Gigabytes"],["TB","Terabytes"]]],["to","To","select",[["B","Bytes"],["KB","Kilobytes"],["MB","Megabytes"],["GB","Gigabytes"],["TB","Terabytes"]]]]],
    ["Number Base Converter","01","base","Convert binary, octal, decimal and hexadecimal.",[["a","Number","text"],["from","From base","select",[["2","Binary"],["8","Octal"],["10","Decimal"],["16","Hexadecimal"]]],["to","To base","select",[["2","Binary"],["8","Octal"],["10","Decimal"],["16","Hexadecimal"]]]]]
  ]},
  {name:"Developer Tools",icon:"⌘",tools:[
    ["CSS Unit & Aspect Ratio","{ }","css","Convert pixels to rem and calculate aspect ratio.",[["a","Pixels"],["b","Root font size (px)","number",null,"16"],["c","Width"],["d","Height"]]],
    ["Unix Timestamp Converter","⌁","unix","Convert Unix timestamps and date/time.",[["a","Timestamp or ISO date","text"]]],
    ["JSON Formatter","{}","json","Validate and pretty-print JSON.",[["json","JSON input","textarea"]]],
    ["Character & Word Counter","¶","words","Count words, characters, sentences and lines.",[["text","Text to analyze","textarea"]]]
  ]}
];
const $=s=>document.querySelector(s), nav=$("#nav"), cards=$("#cards"), workspace=$("#workspace"), result=$("#result");
const all=groups.flatMap(g=>g.tools.map(t=>({name:t[0],icon:t[1],id:t[2],desc:t[3],fields:t[4],category:g.name})));
let category="Popular",searching=false;
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function drawNav(){nav.innerHTML='<div class="nav-label">CALCULATOR CATEGORIES</div>'+groups.map(g=>'<button data-cat="'+esc(g.name)+'" class="'+(category===g.name?'active':'')+'"><span>'+g.icon+'</span>'+esc(g.name)+'</button>').join("");nav.querySelectorAll("button").forEach(b=>b.onclick=()=>showCategory(b.dataset.cat))}
function showCategory(c){category=c;searching=false;workspace.classList.add("hidden");$("#sectionTitle").textContent=c==="Popular"?"Popular calculators":c+" calculators";$("#sectionSub").textContent=c==="Popular"?"Explore the most-used tools in the collection.":"Select a calculator to open its workspace.";drawCards(c==="Popular"?all.slice(0,12):all.filter(t=>t.category===c));drawNav()}
function drawCards(list){$("#count").textContent=list.length+" tools";cards.innerHTML=list.length?list.map(t=>'<button class="calc-card" data-id="'+t.id+'"><span class="calc-icon">'+t.icon+'</span><strong>'+esc(t.name)+'</strong><small>'+esc(t.desc)+'</small></button>').join(""):'<div class="empty">No calculators found.</div>';cards.querySelectorAll("button").forEach(b=>b.onclick=()=>openTool(b.dataset.id))}
function fieldMarkup(f){let name=f[0],label=f[1],type=f[2]||"number",opts=f[3],value=f[4]||"";if(type==="select")return '<div class="field"><label>'+esc(label)+'</label><select name="'+name+'">'+opts.map(o=>'<option value="'+esc(o[0])+'">'+esc(o[1])+'</option>').join("")+'</select></div>';if(type==="textarea")return '<div class="field"><label>'+esc(label)+'</label><textarea name="'+name+'" rows="6" placeholder="Paste or type here…"></textarea></div>';return '<div class="field"><label>'+esc(label)+'</label><input name="'+name+'" type="'+type+'" value="'+esc(value)+'" '+(type==="number"?'step="any"':'')+'></div>'}
function openTool(id){let t=all.find(x=>x.id===id);if(!t)return;$("#toolTitle").textContent=t.name;$("#toolDesc").textContent=t.desc;$("#workCategory").textContent=t.category;$("#toolUI").innerHTML='<form id="calcForm"><div class="form-grid">'+t.fields.map(fieldMarkup).join("")+(id==="units"?'<div class="field"><label>From unit</label><select name="from" id="unitFrom"></select></div><div class="field"><label>To unit</label><select name="to" id="unitTo"></select></div>':'')+'</div><div class="calc-actions"><button class="primary">Calculate</button><button type="reset" class="secondary">Reset</button></div></form>';result.classList.add("hidden");workspace.classList.remove("hidden");workspace.scrollIntoView({behavior:"smooth",block:"start"});let f=$("#calcForm");if(id==="units"){f.elements.kind.onchange=fillUnits;fillUnits()}f.onsubmit=e=>{e.preventDefault();try{calculate(id,new FormData(f))}catch(err){show("Cannot calculate",err.message||String(err))}}}
const n=(f,k)=>{let x=Number(f.get(k));if(!Number.isFinite(x))throw Error("Please enter valid numbers.");return x},fmt=x=>Number(x).toLocaleString(undefined,{maximumFractionDigits:8}),gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),fact=x=>{if(x<0||x>170||!Number.isInteger(x))throw Error("Use a whole number from 0 to 170.");let r=1;for(let i=2;i<=x;i++)r*=i;return r};
function show(v,d){result.innerHTML='<div class="result-label">Result</div><div class="result-value"></div><div class="result-detail"></div>';result.querySelector(".result-value").textContent=String(v);result.querySelector(".result-detail").textContent=d||"";result.classList.remove("hidden")}
function calculate(id,f){let a,b,c,v,d="",op;switch(id){
case"basic":a=n(f,"a");b=n(f,"b");op=f.get("op");if(op==="/"&&b===0)throw Error("Cannot divide by zero.");v=op==="+"?a+b:op==="-"?a-b:op==="*"?a*b:op==="/"?a/b:op==="%"?a%b:a**b;break;
case"percent":a=n(f,"a");b=n(f,"b");op=f.get("mode");if((op==="is"||op==="change")&&a===0)throw Error("The base value cannot be zero.");v=op==="of"?a*b/100:op==="is"?a/b*100:op==="change"?(b-a)/a*100:op==="increase"?a*(1+b/100):a*(1-b/100);d=op==="change"?"Percentage change":op==="is"?"Percent":"Calculated value";break;
case"fraction":{let an=n(f,"a"),ad=n(f,"b"),bn=n(f,"c"),bd=n(f,"d");if(!ad||!bd)throw Error("Denominators cannot be zero.");op=f.get("op");let nu=op==="+"?an*bd+bn*ad:op==="-"?an*bd-bn*ad:op==="*"?an*bn:an*bd,de=op==="+"||op==="-"?ad*bd:op==="*"?ad*bd:ad*bn,g=gcd(nu,de);v=(nu/g)+"/"+(de/g);d="Decimal: "+fmt(nu/de);break}
case"ratio":a=n(f,"a");b=n(f,"b");if(!a&&!b)throw Error("Both values cannot be zero.");let g=gcd(a,b);v=(a/g)+" : "+(b/g);if(f.get("scale"))d="Scaled: "+fmt(a*n(f,"scale"))+" : "+fmt(b*n(f,"scale"));break;
case"average":{let ar=f.get("nums").trim().split(/[,\s]+/).filter(Boolean).map(Number);if(!ar.length||ar.some(x=>!Number.isFinite(x)))throw Error("Enter numbers separated by commas or spaces.");let s=[...ar].sort((x,y)=>x-y),mean=ar.reduce((x,y)=>x+y,0)/ar.length,mid=Math.floor(s.length/2),median=s.length%2?s[mid]:(s[mid-1]+s[mid])/2,counts={};ar.forEach(x=>counts[x]=(counts[x]||0)+1);let max=Math.max(...Object.values(counts)),modes=Object.keys(counts).filter(k=>counts[k]===max);v=fmt(mean);d="Median: "+fmt(median)+"\nMode: "+(max===1?"No repeated value":modes.join(", "))+"\nRange: "+fmt(s[s.length-1]-s[0])+"\nCount: "+ar.length;break}
case"round":a=n(f,"a");b=Math.max(0,Math.min(12,Math.floor(n(f,"b"))));let p=10**b,fn=f.get("mode")==="ceil"?Math.ceil:f.get("mode")==="floor"?Math.floor:Math.round;v=fmt(fn(a*p)/p);break;
case"random":a=Math.ceil(n(f,"a"));b=Math.floor(n(f,"b"));c=Math.min(100,Math.max(1,Math.floor(n(f,"n"))));if(b<a)throw Error("Maximum must be at least minimum.");v=Array.from({length:c},()=>Math.floor(Math.random()*(b-a+1))+a).join(", ");break;
case"scientific":{let ex=f.get("expr").replace(/\^/g,"**").replace(/\bpi\b/gi,"Math.PI").replace(/\be\b/g,"Math.E").replace(/\bsqrt\s*\(/g,"Math.sqrt(").replace(/\bsin\s*\(/g,"Math.sin(").replace(/\bcos\s*\(/g,"Math.cos(").replace(/\btan\s*\(/g,"Math.tan(").replace(/\blog\s*\(/g,"Math.log10(").replace(/\bln\s*\(/g,"Math.log(").replace(/\babs\s*\(/g,"Math.abs(");if(!/^[\d\s+\-*/().,%MathPIElogqsincoabtrt]+$/.test(ex))throw Error("Use numbers, operators, parentheses, pi, e, sqrt, sin, cos, tan, log, ln or abs.");v=Function('"use strict";return ('+ex+')')();if(!Number.isFinite(v))throw Error("Expression is undefined.");break}
case"quadratic":a=n(f,"a");b=n(f,"b");c=n(f,"c");if(!a)throw Error("Coefficient a cannot be zero.");let disc=b*b-4*a*c;if(disc>=0)v=fmt((-b+Math.sqrt(disc))/(2*a))+(disc?" and "+fmt((-b-Math.sqrt(disc))/(2*a)):"");else v=fmt(-b/(2*a))+" ± "+fmt(Math.sqrt(-disc)/(2*a))+"i";d="Discriminant: "+fmt(disc);break;
case"linear":a=n(f,"a");b=n(f,"b");c=n(f,"c");if(!a)throw Error("Coefficient a cannot be zero.");v=fmt((c-b)/a);d="Solution for x";break;
case"prime":a=Math.floor(n(f,"a"));if(!Number.isSafeInteger(a))throw Error("Enter a safe integer.");let prime=a>1;for(let i=2;i<=Math.sqrt(a);i++)if(a%i===0){prime=false;break}let fs=[];for(let i=1;i<=Math.abs(a)&&i<=100000;i++)if(a%i===0)fs.push(i);v=prime?"Prime":"Not prime";d="Positive factors: "+fs.join(", ");break;
case"gcd":a=Math.abs(Math.floor(n(f,"a")));b=Math.abs(Math.floor(n(f,"b")));v="GCD: "+gcd(a,b)+" · LCM: "+(a&&b?Math.abs(a*b)/gcd(a,b):0);break;
case"power":a=n(f,"a");b=n(f,"b");v=f.get("mode")==="pow"?a**b:Math.sign(a)*Math.abs(a)**(1/b);break;
case"combinatorics":a=Math.floor(n(f,"a"));b=Math.floor(n(f,"b"));if(b>a||a<0||b<0)throw Error("Require n ≥ r ≥ 0.");v=f.get("mode")==="npr"?fact(a)/fact(a-b):fact(a)/(fact(b)*fact(a-b));break;
case"loan":case"mortgage":{let principal=id==="loan"?n(f,"a"):n(f,"a")-n(f,"b"),rate=n(f,id==="loan"?"b":"c")/1200,months=n(f,id==="loan"?"c":"d")*12;if(principal<0||months<=0)throw Error("Check principal and term.");let pay=rate?principal*rate/(1-(1+rate)**-months):principal/months;v=fmt(pay)+" / month";d="Total paid: "+fmt(pay*months)+"\nTotal interest: "+fmt(pay*months-principal);break}
case"compound":{let p0=n(f,"a"),rate=n(f,"b")/100,years=n(f,"c"),con=n(f,"d"),freq=n(f,"freq"),periods=freq*years,base=1+rate/freq,total=p0*Math.pow(base,periods);if(rate===0)total=p0+con*periods;else total+=con*((Math.pow(base,periods)-1)/(rate/freq));v=fmt(total);d="Contributions: "+fmt(con*periods)+"\nEstimated growth excluding contributions: "+fmt(total-p0-con*periods);break}
case"simpleinterest":a=n(f,"a");b=n(f,"b");c=n(f,"c");v=fmt(a+a*b/100*c);d="Interest: "+fmt(a*b/100*c);break;
case"savings":{a=n(f,"a")-n(f,"b");b=n(f,"c")/1200;c=n(f,"d");if(c<=0)throw Error("Months must be greater than zero.");v=fmt(b?a*b/(Math.pow(1+b,c)-1):a/c)+" / month";break}
case"tip":a=n(f,"a");b=n(f,"b");c=Math.max(1,Math.floor(n(f,"c")));v=fmt((a+a*b/100)/c)+" per person";d="Tip: "+fmt(a*b/100)+"\nTotal bill: "+fmt(a+a*b/100);break;
case"discount":a=n(f,"a");b=n(f,"b");v=fmt(a*(1-b/100));d="You save: "+fmt(a*b/100);break;
case"margin":a=n(f,"a");b=n(f,"b");if(!b||!a)throw Error("Cost and selling price must be non-zero.");v=fmt((b-a)/b*100)+"% margin";d="Profit: "+fmt(b-a)+"\nMarkup: "+fmt((b-a)/a*100)+"%";break;
case"tax":a=n(f,"a");b=n(f,"b");v=f.get("mode")==="add"?fmt(a*(1+b/100)):fmt(a/(1+b/100));d="Tax amount: "+fmt(f.get("mode")==="add"?a*b/100:a-a/(1+b/100));break;
case"currency":v=fmt(n(f,"a")*n(f,"b"))+" "+f.get("to").toUpperCase();d="Rate: 1 "+f.get("from").toUpperCase()+" = "+f.get("b")+" "+f.get("to").toUpperCase()+"\nRate is manually entered, not live.";break;
case"bmi":a=n(f,"a");b=n(f,"b")/100;if(!b)throw Error("Height must be greater than zero.");v=fmt(a/(b*b));d=v<18.5?"Underweight":v<25?"Normal range":v<30?"Overweight":"Obesity range";break;
case"bmr":case"calories":a=n(f,"a");b=n(f,"b");c=n(f,"c");let bmr=10*a+6.25*b-5*c+(f.get("sex")==="male"?5:-161);v=fmt(id==="bmr"?bmr:bmr*n(f,"activity"))+" kcal/day";d=id==="bmr"?"Estimated basal metabolic rate":"Estimated daily maintenance calories";break;
case"idealweight":a=n(f,"a")/2.54;v=fmt((f.get("sex")==="male"?50:45.5)+2.3*(a-60))+" kg";d="Devine formula estimate; not a medical target.";break;
case"water":a=n(f,"a");b=n(f,"b");v=fmt(a*35+b*12)+" ml/day";d="Rough estimate; needs vary with climate, health and activity.";break;
case"age":{let dob=new Date(f.get("a")+"T00:00:00"),as=new Date(f.get("b")+"T00:00:00");if(!f.get("a")||isNaN(dob)||as<dob)throw Error("Check the dates.");let y=as.getFullYear()-dob.getFullYear(),m=as.getMonth()-dob.getMonth(),days=as.getDate()-dob.getDate();if(days<0){m--;days+=new Date(as.getFullYear(),as.getMonth(),0).getDate()}if(m<0){y--;m+=12}v=y+" years, "+m+" months, "+days+" days";break}
case"datediff":{let x=new Date(f.get("a")+"T00:00:00"),y=new Date(f.get("b")+"T00:00:00");v=fmt(Math.round(Math.abs(y-x)/86400000))+" days";break}
case"dateadd":{let x=new Date(f.get("a")+"T00:00:00");x.setDate(x.getDate()+n(f,"b"));v=x.toLocaleDateString(undefined,{dateStyle:"full"});break}
case"time":{let x=f.get("a").split(":").map(Number),y=f.get("b").split(":").map(Number),diff=y[0]*60+y[1]-x[0]*60-x[1];if(diff<0)diff+=1440;v=Math.floor(diff/60)+" hours "+diff%60+" minutes";break}
case"units":{a=n(f,"a");let kind=f.get("kind"),u=f.get("from"),t=f.get("to"),maps={length:{m:1,km:1000,cm:.01,mm:.001,mi:1609.344,ft:.3048,in:.0254,yd:.9144},mass:{kg:1,g:.001,mg:1e-6,lb:.45359237,oz:.0283495,ton:1000},area:{m2:1,km2:1e6,cm2:.0001,ft2:.092903,acre:4046.856},volume:{L:1,mL:.001,m3:1000,gal:3.78541,cup:.236588},speed:{mps:1,kph:1/3.6,mph:.44704,kn:.514444}};if(kind==="temp"){let cel=u==="C"?a:u==="F"?(a-32)*5/9:a-273.15;v=fmt(t==="C"?cel:t==="F"?cel*9/5+32:cel+273.15)+" "+t}else v=fmt(a*maps[kind][u]/maps[kind][t])+" "+t;break}
case"data":{let map={B:1,KB:1024,MB:1048576,GB:1073741824,TB:1099511627776};v=fmt(n(f,"a")*map[f.get("from")]/map[f.get("to")])+" "+f.get("to");break}
case"base":{let x=parseInt(f.get("a"),Number(f.get("from")));if(!Number.isFinite(x))throw Error("Invalid number for the selected base.");v=x.toString(Number(f.get("to"))).toUpperCase();break}
case"css":a=n(f,"a");b=n(f,"b");c=n(f,"c");let h=n(f,"d");if(!b||!h)throw Error("Root font size and height must be non-zero.");v=fmt(a/b)+" rem";d="Aspect ratio: "+fmt(c/h)+" : 1";break;
case"unix":{let raw=f.get("a"),dt=/^-?\d+$/.test(raw)?new Date(Number(raw)*(raw.length>10?1:1000)):new Date(raw);if(isNaN(dt))throw Error("Enter a valid timestamp or ISO date.");v=dt.toISOString();d="Unix seconds: "+Math.floor(dt.getTime()/1000)+"\nLocal: "+dt.toLocaleString();break}
case"json":{let obj=JSON.parse(f.get("json"));v="Valid JSON";d=JSON.stringify(obj,null,2);break}
case"words":{let s=f.get("text"),words=s.trim()?s.trim().split(/\s+/).length:0,sentences=s.trim()?s.split(/[.!?]+/).filter(x=>x.trim()).length:0;v=words+" words";d="Characters: "+s.length+"\nCharacters (no spaces): "+s.replace(/\s/g,"").length+"\nSentences: "+sentences+"\nLines: "+(s?s.split(/\r\n|\r|\n/).length:0);break}
}show(typeof v==="number"?fmt(v):v,d)}
const unitSets={length:[["m","Meter"],["km","Kilometer"],["cm","Centimeter"],["mm","Millimeter"],["mi","Mile"],["ft","Foot"],["in","Inch"],["yd","Yard"]],mass:[["kg","Kilogram"],["g","Gram"],["mg","Milligram"],["lb","Pound"],["oz","Ounce"],["ton","Metric tonne"]],temp:[["C","Celsius"],["F","Fahrenheit"],["K","Kelvin"]],area:[["m2","Square meter"],["km2","Square kilometer"],["cm2","Square centimeter"],["ft2","Square foot"],["acre","Acre"]],volume:[["L","Liter"],["mL","Milliliter"],["m3","Cubic meter"],["gal","US gallon"],["cup","US cup"]],speed:[["mps","Meters/second"],["kph","Kilometers/hour"],["mph","Miles/hour"],["kn","Knot"]]};
function fillUnits(){let set=unitSets[$("#calcForm").elements.kind.value];["unitFrom","unitTo"].forEach((id,i)=>$("#"+id).innerHTML=set.map((x,j)=>'<option value="'+x[0]+'" '+(j===(i?1:0)?"selected":"")+'>'+x[1]+'</option>').join(""))}
$("#search").oninput=e=>{searching=true;category="Search";let q=e.target.value.toLowerCase();$("#sectionTitle").textContent="Search results";$("#sectionSub").textContent='Results matching "'+e.target.value+'"';drawCards(all.filter(t=>(t.name+" "+t.desc+" "+t.category).toLowerCase().includes(q)));drawNav()};
$("#themeBtn").onclick=()=>{document.body.classList.toggle("dark");$("#themeBtn").textContent=document.body.classList.contains("dark")?"☀":"☾"};
$("#backBtn").onclick=()=>{workspace.classList.add("hidden");showCategory(searching?"Popular":category)};
drawNav();showCategory("Popular");
