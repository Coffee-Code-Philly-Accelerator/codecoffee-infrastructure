import{r as g,j as t}from"./index-Bnslv1PB.js";import{C as M}from"./chart-column-c-Op6CvJ.js";import{S as B}from"./sparkles-Rp8_wj9e.js";import{A as W}from"./arrow-right-BwwiYpWS.js";import{C as O}from"./calendar-EMr892fr.js";import{C as f}from"./check-DUsGB10n.js";import{C as A}from"./chevron-down-DXVZ-IIN.js";import{C as z}from"./chevron-right-CVi4gAy9.js";import{C as I}from"./copy-DHu_bC9o.js";import{I as H,L as V}from"./linkedin-CxO0xYSW.js";import{M as G}from"./mail-7PNaBe5C.js";import{S as U}from"./send-CZbgpV8d.js";import{S as Y}from"./star-BcOf_7-c.js";const $="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap",b=[{name:"The Turkish Brew",address:"1444 North 7th Street, Philadelphia, PA 19122",capacity:100,hire:175},{name:"Pennovation Center",address:"3401 Grays Ferry Ave, Philadelphia",capacity:200,hire:500},{name:"Localhost / Nerd Street",address:"401 N Broad St, Philadelphia",capacity:80,hire:200},{name:"Virtual (Discord/Zoom)",address:"Online",capacity:500,hire:0},{name:"Custom Venue",address:"",capacity:50,hire:0}],K=[{label:"Claude Code: Zero to Hero",duration:"3h",price:0,tags:["AI","Anthropic","Coding"]},{label:"AI-Powered Team Productivity",duration:"4h",price:2e3,tags:["AI","Corporate","Productivity"]},{label:"LeetCode Deep Dive",duration:"2h",price:0,tags:["Algorithms","Interview Prep"]},{label:"Machine Learning System Design",duration:"3h",price:0,tags:["ML","Architecture"]},{label:"Intro to Vector Databases (Pinecone)",duration:"2h",price:0,tags:["AI","Databases","Pinecone"]},{label:"Full-Stack AI App Workshop",duration:"6h",price:5e3,tags:["AI","Full-Stack","Corporate"]},{label:"Google Cloud & Gemini CLI Workshop",duration:"3h",price:0,tags:["AI","Google","Cloud"]},{label:"Founder Pitch Prep",duration:"2h",price:0,tags:["Startups","Pitching"]},{label:"Custom Topic",duration:"2h",price:0,tags:[]}],F={topic:"",customTopic:"",instructor:"Tony Siu",coInstructors:"",duration:"2h",capacity:50,price:0,venueIdx:0,customVenue:"",date:"",time:"13:00",description:"",targetAudience:"All levels welcome",prerequisites:"Laptop with internet access"};function q(o,i){const s=o.topic==="Custom Topic"?o.customTopic:o.topic,a=o.price>0?`$${o.price}`:"FREE";return`${s} | Code & Coffee Philadelphia

${a} | ${o.duration} workshop | ${o.capacity} spots

Your Space to Build & Brew

Join us for a hands-on ${s} workshop led by ${o.instructor}${o.coInstructors?` with ${o.coInstructors}`:""}.

WHAT YOU'LL LEARN:
${o.description||`- Deep dive into ${s}
- Hands-on coding exercises
- Real-world applications
- Q&A with experienced practitioners`}

WHO SHOULD ATTEND:
${o.targetAudience}

PREREQUISITES:
${o.prerequisites}

VENUE:
${i.name}
${i.address}

SCHEDULE:
${o.time?new Date("2026-01-01T"+o.time).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"}):"1:00 PM"} - Doors open, networking & coffee
${o.time?(()=>{const c=new Date("2026-01-01T"+o.time);return c.setMinutes(c.getMinutes()+15),c.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"})})():"1:15 PM"} - Workshop begins
End - Wrap-up & networking

Code & Coffee Philadelphia is where developers, designers, and tech enthusiasts come together to learn, build, and grow.

3,500+ members | 217+ events | 4.7 rating

RSVP: phillycodes.rsvp
Discord: discord.gg/5Vev8Ur3HX
Instagram: @philly_codes

Fiscally sponsored by The Hack Foundation (501(c)(3), EIN 81-2908499)`}function X(o){const i=o.topic==="Custom Topic"?o.customTopic:o.topic,s=o.price>0?`$${o.price}`:"FREE",a=o.date?new Date(o.date+"T12:00:00").toLocaleDateString("en-US",{month:"long",day:"numeric"}):"[DATE]";return`${i} Workshop ${s}

${a} | ${o.duration} | ${o.capacity} spots

Come build with us. ${o.instructor} is leading a hands-on workshop on ${i.toLowerCase()}.

Whether you're just starting or leveling up, this is your space to learn by doing.

RSVP link in bio.

#CodeAndCoffee #PhillyTech #CodeCoffeePhilly #Philadelphia #TechCommunity #Workshop #BuildAndBrew`}function _(o){const i=o.topic==="Custom Topic"?o.customTopic:o.topic,s=o.price>0?`$${o.price}`:"Free",a=o.date?new Date(o.date+"T12:00:00").toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"}):"[DATE]";return`New Workshop: ${i}

${a} | ${o.duration} | ${s}

Code & Coffee Philadelphia is hosting a hands-on ${i} workshop led by ${o.instructor}.

We've grown to 3,500+ members and 217+ events because we believe in one thing: builders learn best by building together.

This workshop is for ${o.targetAudience.toLowerCase()}.

${o.capacity} spots available. RSVP at phillycodes.rsvp

Code & Coffee Philadelphia -- Your Space to Build & Brew

#PhillyTech #CodeAndCoffee #Workshop #TechCommunity #Philadelphia`}function J(o,i){const s=o.topic==="Custom Topic"?o.customTopic:o.topic,a=o.date?new Date(o.date+"T12:00:00").toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"}):"[DATE]",c=o.time?new Date("2026-01-01T"+o.time).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"}):"1:00 PM";return`Subject: You're in! ${s} Workshop -- ${a}

Hey there,

You're confirmed for the ${s} workshop with Code & Coffee Philadelphia.

DETAILS:
Date: ${a}
Time: ${c}
Location: ${i.name}, ${i.address}
Duration: ${o.duration}
Instructor: ${o.instructor}${o.coInstructors?` + ${o.coInstructors}`:""}

WHAT TO BRING:
${o.prerequisites}

BEFORE THE WORKSHOP:
- Join our Discord: discord.gg/5Vev8Ur3HX
- Follow us on Instagram: @philly_codes
- Check the #workshops channel for any pre-work

See you there. Come ready to build.

-- Code & Coffee Philadelphia
Your Space to Build & Brew
codephilly.com`}function Q(o){const i=o.topic==="Custom Topic"?o.customTopic:o.topic;return`Subject: Thanks for building with us! ${i} Recap

Hey there,

Thanks for joining the ${i} workshop. We hope you walked away with new skills and new connections.

A FEW THINGS:

1. FEEDBACK: We'd love to hear how it went. Fill out our quick survey: [SURVEY LINK]

2. KEEP BUILDING: Join us every Saturday at The Turkish Brew for our weekly Code & Coffee meetup. 1pm. Bring your laptop.

3. STAY CONNECTED:
   - Discord: discord.gg/5Vev8Ur3HX
   - Instagram: @philly_codes
   - LinkedIn: Code & Coffee Philadelphia
   - Substack: @codecoffeephilly

4. SHARE YOUR STORY: If this workshop helped you land a job, level up a skill, or start a project, we want to hear about it. Reply to this email.

Code & Coffee Philadelphia has helped members land jobs at top startups, start companies, and level up their careers. You're part of a 3,500+ member community that does more with less.

See you at the next one.

-- Code & Coffee Philadelphia
Your Space to Build & Brew
codephilly.com`}function Z(o){return`FEEDBACK SURVEY: ${o.topic==="Custom Topic"?o.customTopic:o.topic} Workshop

1. Overall, how would you rate this workshop? (1-5 stars)

2. How relevant was the content to your current work or goals?
   [ ] Very relevant  [ ] Somewhat relevant  [ ] Not relevant

3. How would you rate the instructor(s)?
   [ ] Excellent  [ ] Good  [ ] Fair  [ ] Poor

4. What was the most valuable thing you learned?
   [Open text]

5. What could be improved?
   [Open text]

6. How likely are you to recommend Code & Coffee to a friend or colleague? (0-10)

7. What workshop topics would you like to see next?
   [Open text]

8. Would you attend a paid workshop on a similar topic?
   [ ] Yes, up to $25  [ ] Yes, up to $50  [ ] Yes, up to $100+  [ ] No

9. How did you hear about this workshop?
   [ ] Meetup  [ ] Instagram  [ ] LinkedIn  [ ] Discord  [ ] Friend  [ ] Other

10. Can we use your feedback in our marketing? (with attribution)
    [ ] Yes, with my name  [ ] Yes, anonymously  [ ] No`}function ee(o,i){const s=o.price*Math.floor(o.capacity*.8),a=i.hire,c=Math.ceil(o.capacity*.8)*5,h=50,d=a+c+h,p=s-d;return{ticketRevenue:s,estimatedAttendees:Math.floor(o.capacity*.8),venueCost:a,materialsCost:c,marketingCost:h,totalExpenses:d,netRevenue:p,breakEven:s>0?Math.ceil(d/o.price):"N/A (free event)"}}function he(){const[o,i]=g.useState(F),[s,a]=g.useState(null),[c,h]=g.useState(null),[d,p]=g.useState(1),[E,j]=g.useState(!1),S=g.useRef(null);g.useEffect(()=>{if(!document.querySelector(`link[href="${$}"]`)){const n=document.createElement("link");n.href=$,n.rel="stylesheet",document.head.appendChild(n)}},[]),g.useEffect(()=>{function e(n){S.current&&!S.current.contains(n.target)&&j(!1)}return document.addEventListener("mousedown",e),()=>document.removeEventListener("mousedown",e)},[]);const x=b[o.venueIdx]||b[0],C=o.topic==="Custom Topic"?o.customTopic:o.topic,k=C&&o.instructor&&o.duration,T=(e,n)=>{navigator.clipboard.writeText(e),h(n),setTimeout(()=>h(null),2e3)},L=e=>{i(n=>({...n,topic:e.label,duration:e.duration,price:e.price})),j(!1)},l=(e,n)=>{i(u=>({...u,[e]:n}))},y=k?{meetup:q(o,x),instagram:X(o),linkedin:_(o),preEmail:J(o,x),postEmail:Q(o),survey:Z(o),projection:ee(o,x)}:null,w=[{key:"meetup",label:"MEETUP EVENT DESCRIPTION",icon:O,color:"#E8913A"},{key:"instagram",label:"INSTAGRAM CAPTION",icon:H,color:"#E1306C"},{key:"linkedin",label:"LINKEDIN POST",icon:V,color:"#0A66C2"},{key:"preEmail",label:"PRE-EVENT EMAIL",icon:G,color:"#4CAF50"},{key:"postEmail",label:"POST-EVENT EMAIL",icon:U,color:"#FF9800"},{key:"survey",label:"FEEDBACK SURVEY",icon:Y,color:"#9C27B0"}],r={wrapper:{minHeight:"100vh",background:"#0A0A0A",color:"#F5F0EB",fontFamily:"'DM Sans', sans-serif"},header:{padding:"40px 24px 32px",maxWidth:960,margin:"0 auto",background:"radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)"},sectionLabel:{fontFamily:"'Space Mono', monospace",fontSize:11,letterSpacing:4,textTransform:"uppercase",color:"#E8913A",marginBottom:8},h1:{fontFamily:"'Instrument Serif', Georgia, serif",fontSize:"clamp(28px, 5vw, 42px)",fontWeight:400,fontStyle:"italic",lineHeight:1.15,margin:"0 0 8px"},subtitle:{color:"rgba(245,240,235,0.55)",fontSize:15,lineHeight:1.6,maxWidth:600},body:{maxWidth:960,margin:"0 auto",padding:"0 24px 80px"},card:{background:"#111111",border:"1px solid rgba(245,240,235,0.06)",borderRadius:14,padding:"24px",marginBottom:16},inputGroup:{marginBottom:16},label:{fontFamily:"'Space Mono', monospace",fontSize:11,letterSpacing:2,textTransform:"uppercase",color:"rgba(245,240,235,0.55)",display:"block",marginBottom:6},input:{width:"100%",padding:"10px 14px",background:"rgba(245,240,235,0.04)",border:"1px solid rgba(245,240,235,0.1)",borderRadius:8,color:"#F5F0EB",fontFamily:"'DM Sans', sans-serif",fontSize:14,outline:"none",transition:"border-color 0.2s",boxSizing:"border-box"},select:{width:"100%",padding:"10px 14px",background:"rgba(245,240,235,0.04)",border:"1px solid rgba(245,240,235,0.1)",borderRadius:8,color:"#F5F0EB",fontFamily:"'DM Sans', sans-serif",fontSize:14,outline:"none",appearance:"none",cursor:"pointer",boxSizing:"border-box"},textarea:{width:"100%",padding:"10px 14px",background:"rgba(245,240,235,0.04)",border:"1px solid rgba(245,240,235,0.1)",borderRadius:8,color:"#F5F0EB",fontFamily:"'DM Sans', sans-serif",fontSize:14,outline:"none",minHeight:80,resize:"vertical",boxSizing:"border-box"},btnPrimary:{background:"#E8913A",color:"#0A0A0A",border:"none",borderRadius:100,padding:"12px 32px",fontFamily:"'DM Sans', sans-serif",fontWeight:700,fontSize:13,letterSpacing:1.5,textTransform:"uppercase",cursor:"pointer",transition:"all 0.2s",display:"inline-flex",alignItems:"center",gap:8},btnSecondary:{background:"transparent",border:"1px solid rgba(245,240,235,0.12)",color:"rgba(245,240,235,0.5)",borderRadius:100,padding:"10px 24px",fontFamily:"'DM Sans', sans-serif",fontWeight:600,fontSize:12,letterSpacing:1,textTransform:"uppercase",cursor:"pointer",transition:"all 0.2s",display:"inline-flex",alignItems:"center",gap:6},grid2:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))",gap:16},presetChip:{padding:"8px 16px",background:"rgba(232,145,58,0.08)",border:"1px solid rgba(232,145,58,0.2)",borderRadius:100,color:"#E8913A",fontFamily:"'DM Sans', sans-serif",fontSize:13,cursor:"pointer",transition:"all 0.2s",whiteSpace:"nowrap"},outputCard:{background:"#111111",border:"1px solid rgba(245,240,235,0.06)",borderRadius:14,marginBottom:12,overflow:"hidden",transition:"border-color 0.2s"},outputHeader:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 20px",cursor:"pointer",transition:"background 0.2s"},outputContent:{padding:"0 20px 20px",whiteSpace:"pre-wrap",fontSize:13,lineHeight:1.7,color:"rgba(245,240,235,0.75)",fontFamily:"'DM Sans', sans-serif"},stepIndicator:{display:"flex",alignItems:"center",gap:12,marginBottom:32},stepDot:(e,n)=>({width:32,height:32,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,fontFamily:"'Space Mono', monospace",background:n?"#E8913A":e?"rgba(232,145,58,0.15)":"rgba(245,240,235,0.04)",color:n?"#0A0A0A":e?"#E8913A":"rgba(245,240,235,0.3)",border:e?"1px solid #E8913A":"1px solid transparent",transition:"all 0.3s"}),stepLine:e=>({flex:1,height:1,background:e?"#E8913A":"rgba(245,240,235,0.08)",transition:"all 0.3s"}),projRow:{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:"1px solid rgba(245,240,235,0.04)",fontSize:14},projLabel:{color:"rgba(245,240,235,0.55)"},projValue:{fontFamily:"'Space Mono', monospace",fontWeight:700}},R=()=>t.jsx("div",{style:r.stepIndicator,children:[1,2,3].map((e,n)=>t.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,flex:n<2?1:"none"},children:[t.jsx("div",{style:r.stepDot(d===e,d>e),onClick:()=>(e<d||k)&&p(e),children:d>e?t.jsx(f,{size:14}):e}),n<2&&t.jsx("div",{style:r.stepLine(d>e)})]},e))}),P=()=>t.jsxs("div",{style:r.card,children:[t.jsx("div",{style:r.sectionLabel,children:"WORKSHOP DETAILS"}),t.jsx("div",{style:{fontSize:20,fontFamily:"'Instrument Serif', Georgia, serif",fontStyle:"italic",marginBottom:20},children:"Configure your workshop"}),t.jsxs("div",{style:r.inputGroup,children:[t.jsx("label",{style:r.label,children:"Topic"}),t.jsxs("div",{style:{position:"relative"},ref:S,children:[t.jsxs("div",{style:{...r.input,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"space-between"},onClick:()=>j(!E),children:[t.jsx("span",{style:{opacity:o.topic?1:.4},children:o.topic||"Select a topic or choose a preset..."}),t.jsx(A,{size:16,style:{opacity:.4}})]}),E&&t.jsx("div",{style:{position:"absolute",top:"100%",left:0,right:0,zIndex:100,background:"#1A1A1A",border:"1px solid rgba(245,240,235,0.1)",borderRadius:10,marginTop:4,padding:8,maxHeight:300,overflowY:"auto"},children:K.map(e=>t.jsxs("div",{onClick:()=>L(e),style:{padding:"10px 14px",borderRadius:8,cursor:"pointer",transition:"background 0.15s",display:"flex",justifyContent:"space-between",alignItems:"center"},onMouseEnter:n=>n.currentTarget.style.background="rgba(232,145,58,0.1)",onMouseLeave:n=>n.currentTarget.style.background="transparent",children:[t.jsx("span",{style:{fontSize:14},children:e.label}),t.jsxs("span",{style:{fontSize:11,color:"rgba(245,240,235,0.35)",fontFamily:"'Space Mono', monospace"},children:[e.duration," ",e.price>0?`/ $${e.price}`:"/ FREE"]})]},e.label))})]})]}),o.topic==="Custom Topic"&&t.jsxs("div",{style:r.inputGroup,children:[t.jsx("label",{style:r.label,children:"Custom Topic Name"}),t.jsx("input",{style:r.input,value:o.customTopic,onChange:e=>l("customTopic",e.target.value),placeholder:"Enter your workshop topic...",onFocus:e=>e.target.style.borderColor="rgba(232,145,58,0.4)",onBlur:e=>e.target.style.borderColor="rgba(245,240,235,0.1)"})]}),t.jsxs("div",{style:r.grid2,children:[t.jsxs("div",{style:r.inputGroup,children:[t.jsx("label",{style:r.label,children:"Lead Instructor"}),t.jsx("input",{style:r.input,value:o.instructor,onChange:e=>l("instructor",e.target.value),onFocus:e=>e.target.style.borderColor="rgba(232,145,58,0.4)",onBlur:e=>e.target.style.borderColor="rgba(245,240,235,0.1)"})]}),t.jsxs("div",{style:r.inputGroup,children:[t.jsx("label",{style:r.label,children:"Co-Instructors (optional)"}),t.jsx("input",{style:r.input,value:o.coInstructors,onChange:e=>l("coInstructors",e.target.value),placeholder:"e.g., Eve, Vish",onFocus:e=>e.target.style.borderColor="rgba(232,145,58,0.4)",onBlur:e=>e.target.style.borderColor="rgba(245,240,235,0.1)"})]})]}),t.jsxs("div",{style:r.grid2,children:[t.jsxs("div",{style:r.inputGroup,children:[t.jsx("label",{style:r.label,children:"Duration"}),t.jsx("select",{style:r.select,value:o.duration,onChange:e=>l("duration",e.target.value),children:["1h","1.5h","2h","3h","4h","6h","Full Day"].map(e=>t.jsx("option",{value:e,children:e},e))})]}),t.jsxs("div",{style:r.inputGroup,children:[t.jsx("label",{style:r.label,children:"Price ($)"}),t.jsx("input",{style:r.input,type:"number",min:0,value:o.price,onChange:e=>l("price",Math.max(0,Number(e.target.value))),onFocus:e=>e.target.style.borderColor="rgba(232,145,58,0.4)",onBlur:e=>e.target.style.borderColor="rgba(245,240,235,0.1)"})]})]}),t.jsxs("div",{style:r.grid2,children:[t.jsxs("div",{style:r.inputGroup,children:[t.jsx("label",{style:r.label,children:"Capacity"}),t.jsx("input",{style:r.input,type:"number",min:1,value:o.capacity,onChange:e=>l("capacity",Math.max(1,Number(e.target.value))),onFocus:e=>e.target.style.borderColor="rgba(232,145,58,0.4)",onBlur:e=>e.target.style.borderColor="rgba(245,240,235,0.1)"})]}),t.jsxs("div",{style:r.inputGroup,children:[t.jsx("label",{style:r.label,children:"Venue"}),t.jsx("select",{style:r.select,value:o.venueIdx,onChange:e=>{const n=Number(e.target.value);l("venueIdx",n),b[n]&&l("capacity",Math.min(o.capacity,b[n].capacity))},children:b.map((e,n)=>t.jsxs("option",{value:n,children:[e.name," (cap: ",e.capacity,")"]},e.name))})]})]}),t.jsxs("div",{style:r.grid2,children:[t.jsxs("div",{style:r.inputGroup,children:[t.jsx("label",{style:r.label,children:"Date"}),t.jsx("input",{style:r.input,type:"date",value:o.date,onChange:e=>l("date",e.target.value),onFocus:e=>e.target.style.borderColor="rgba(232,145,58,0.4)",onBlur:e=>e.target.style.borderColor="rgba(245,240,235,0.1)"})]}),t.jsxs("div",{style:r.inputGroup,children:[t.jsx("label",{style:r.label,children:"Start Time"}),t.jsx("input",{style:r.input,type:"time",value:o.time,onChange:e=>l("time",e.target.value),onFocus:e=>e.target.style.borderColor="rgba(232,145,58,0.4)",onBlur:e=>e.target.style.borderColor="rgba(245,240,235,0.1)"})]})]}),t.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginTop:20},children:t.jsxs("button",{style:{...r.btnPrimary,opacity:C?1:.4,pointerEvents:C?"auto":"none"},onClick:()=>p(2),onMouseEnter:e=>{e.currentTarget.style.background="#C4722C"},onMouseLeave:e=>{e.currentTarget.style.background="#E8913A"},children:["NEXT: DETAILS ",t.jsx(W,{size:16})]})})]}),N=()=>t.jsxs("div",{style:r.card,children:[t.jsx("div",{style:r.sectionLabel,children:"CONTENT DETAILS"}),t.jsx("div",{style:{fontSize:20,fontFamily:"'Instrument Serif', Georgia, serif",fontStyle:"italic",marginBottom:20},children:"Describe the workshop"}),t.jsxs("div",{style:r.inputGroup,children:[t.jsx("label",{style:r.label,children:"Workshop Description / Learning Objectives"}),t.jsx("textarea",{style:r.textarea,value:o.description,onChange:e=>l("description",e.target.value),placeholder:`- Deep dive into the topic
- Hands-on coding exercises
- Real-world applications
- Q&A session`,onFocus:e=>e.target.style.borderColor="rgba(232,145,58,0.4)",onBlur:e=>e.target.style.borderColor="rgba(245,240,235,0.1)"})]}),t.jsxs("div",{style:r.inputGroup,children:[t.jsx("label",{style:r.label,children:"Target Audience"}),t.jsx("input",{style:r.input,value:o.targetAudience,onChange:e=>l("targetAudience",e.target.value),onFocus:e=>e.target.style.borderColor="rgba(232,145,58,0.4)",onBlur:e=>e.target.style.borderColor="rgba(245,240,235,0.1)"})]}),t.jsxs("div",{style:r.inputGroup,children:[t.jsx("label",{style:r.label,children:"Prerequisites"}),t.jsx("input",{style:r.input,value:o.prerequisites,onChange:e=>l("prerequisites",e.target.value),onFocus:e=>e.target.style.borderColor="rgba(232,145,58,0.4)",onBlur:e=>e.target.style.borderColor="rgba(245,240,235,0.1)"})]}),t.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginTop:20,flexWrap:"wrap",gap:12},children:[t.jsx("button",{style:r.btnSecondary,onClick:()=>p(1),onMouseEnter:e=>{e.currentTarget.style.borderColor="rgba(232,145,58,0.4)",e.currentTarget.style.color="#E8913A"},onMouseLeave:e=>{e.currentTarget.style.borderColor="rgba(245,240,235,0.12)",e.currentTarget.style.color="rgba(245,240,235,0.5)"},children:"BACK"}),t.jsxs("button",{style:r.btnPrimary,onClick:()=>p(3),onMouseEnter:e=>{e.currentTarget.style.background="#C4722C"},onMouseLeave:e=>{e.currentTarget.style.background="#E8913A"},children:["GENERATE ALL CONTENT ",t.jsx(B,{size:16})]})]})]}),D=()=>{if(!y)return null;const e=y.projection;return t.jsxs("div",{children:[t.jsx("div",{style:r.card,children:t.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12},children:[t.jsxs("div",{children:[t.jsx("div",{style:r.sectionLabel,children:"GENERATED CONTENT"}),t.jsx("div",{style:{fontSize:20,fontFamily:"'Instrument Serif', Georgia, serif",fontStyle:"italic"},children:C}),t.jsxs("div",{style:{color:"rgba(245,240,235,0.45)",fontSize:13,marginTop:4},children:[o.instructor," | ",o.duration," | ",o.price>0?`$${o.price}`:"Free"," | ",x.name]})]}),t.jsx("button",{style:r.btnSecondary,onClick:()=>p(1),onMouseEnter:n=>{n.currentTarget.style.borderColor="rgba(232,145,58,0.4)",n.currentTarget.style.color="#E8913A"},onMouseLeave:n=>{n.currentTarget.style.borderColor="rgba(245,240,235,0.12)",n.currentTarget.style.color="rgba(245,240,235,0.5)"},children:"EDIT CONFIG"})]})}),w.map(n=>{const u=s===n.key,v=n.icon;return t.jsxs("div",{style:{...r.outputCard,borderColor:u?"rgba(232,145,58,0.25)":"rgba(245,240,235,0.06)"},children:[t.jsxs("div",{style:r.outputHeader,onClick:()=>a(u?null:n.key),onMouseEnter:m=>m.currentTarget.style.background="rgba(245,240,235,0.02)",onMouseLeave:m=>m.currentTarget.style.background="transparent",children:[t.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[t.jsx(v,{size:18,style:{color:n.color}}),t.jsx("span",{style:{...r.sectionLabel,marginBottom:0,color:n.color},children:n.label})]}),t.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[t.jsx("button",{style:{background:"none",border:"none",cursor:"pointer",padding:4,color:c===n.key?"#4CAF50":"rgba(245,240,235,0.3)",transition:"color 0.2s"},onClick:m=>{m.stopPropagation(),T(y[n.key],n.key)},children:c===n.key?t.jsx(f,{size:16}):t.jsx(I,{size:16})}),u?t.jsx(A,{size:16,style:{color:"rgba(245,240,235,0.3)"}}):t.jsx(z,{size:16,style:{color:"rgba(245,240,235,0.3)"}})]})]}),u&&t.jsx("div",{style:r.outputContent,children:y[n.key]})]},n.key)}),t.jsxs("div",{style:{...r.card,borderColor:"rgba(232,145,58,0.15)"},children:[t.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,marginBottom:20},children:[t.jsx(M,{size:18,style:{color:"#E8913A"}}),t.jsx("span",{style:r.sectionLabel,children:"REVENUE & EXPENSE PROJECTION"})]}),t.jsxs("div",{style:r.grid2,children:[t.jsxs("div",{children:[t.jsxs("div",{style:{...r.projRow,borderBottom:"none"},children:[t.jsx("span",{style:{...r.sectionLabel,color:"#4CAF50",marginBottom:0},children:"REVENUE"}),t.jsx("span",{})]}),t.jsxs("div",{style:r.projRow,children:[t.jsxs("span",{style:r.projLabel,children:["Ticket Revenue (",e.estimatedAttendees," attendees x $",o.price,")"]}),t.jsxs("span",{style:{...r.projValue,color:"#4CAF50"},children:["$",e.ticketRevenue.toLocaleString()]})]})]}),t.jsxs("div",{children:[t.jsxs("div",{style:{...r.projRow,borderBottom:"none"},children:[t.jsx("span",{style:{...r.sectionLabel,color:"#F44336",marginBottom:0},children:"EXPENSES"}),t.jsx("span",{})]}),t.jsxs("div",{style:r.projRow,children:[t.jsx("span",{style:r.projLabel,children:"Venue Hire"}),t.jsxs("span",{style:{...r.projValue,color:"#F44336"},children:["$",e.venueCost.toLocaleString()]})]}),t.jsxs("div",{style:r.projRow,children:[t.jsx("span",{style:r.projLabel,children:"Materials & Supplies"}),t.jsxs("span",{style:{...r.projValue,color:"#F44336"},children:["$",e.materialsCost.toLocaleString()]})]}),t.jsxs("div",{style:r.projRow,children:[t.jsx("span",{style:r.projLabel,children:"Marketing"}),t.jsxs("span",{style:{...r.projValue,color:"#F44336"},children:["$",e.marketingCost.toLocaleString()]})]})]})]}),t.jsxs("div",{style:{marginTop:16,padding:"16px 20px",borderRadius:10,background:e.netRevenue>=0?"rgba(76,175,80,0.08)":"rgba(244,67,54,0.08)",border:`1px solid ${e.netRevenue>=0?"rgba(76,175,80,0.2)":"rgba(244,67,54,0.2)"}`,display:"flex",justifyContent:"space-between",alignItems:"center"},children:[t.jsx("span",{style:{fontWeight:600,fontSize:15},children:"Net Revenue"}),t.jsxs("span",{style:{fontFamily:"'Space Mono', monospace",fontSize:24,fontWeight:700,color:e.netRevenue>=0?"#4CAF50":"#F44336"},children:[e.netRevenue>=0?"+":"","$",e.netRevenue.toLocaleString()]})]}),typeof e.breakEven=="number"&&t.jsxs("div",{style:{marginTop:12,fontSize:13,color:"rgba(245,240,235,0.45)",textAlign:"center"},children:["Break-even at ",e.breakEven," attendees (at $",o.price,"/ticket)"]}),o.price===0&&t.jsxs("div",{style:{marginTop:12,fontSize:13,color:"#E8913A",textAlign:"center"},children:["Free event -- consider sponsor underwriting to cover the $",e.totalExpenses," in expenses"]})]}),t.jsxs("div",{style:{display:"flex",justifyContent:"center",gap:12,marginTop:24,flexWrap:"wrap"},children:[t.jsx("button",{style:r.btnPrimary,onClick:()=>{const n=w.map(v=>`=== ${v.label} ===

${y[v.key]}`).join(`


`),u=`

=== REVENUE PROJECTION ===

Ticket Revenue: $${e.ticketRevenue}
Venue: $${e.venueCost}
Materials: $${e.materialsCost}
Marketing: $${e.marketingCost}
Net: $${e.netRevenue}`;T(n+u,"all")},onMouseEnter:n=>{n.currentTarget.style.background="#C4722C"},onMouseLeave:n=>{n.currentTarget.style.background="#E8913A"},children:c==="all"?t.jsxs(t.Fragment,{children:[t.jsx(f,{size:16})," COPIED ALL"]}):t.jsxs(t.Fragment,{children:[t.jsx(I,{size:16})," COPY ALL CONTENT"]})}),t.jsx("button",{style:r.btnSecondary,onClick:()=>{i(F),p(1),a(null)},onMouseEnter:n=>{n.currentTarget.style.borderColor="rgba(232,145,58,0.4)",n.currentTarget.style.color="#E8913A"},onMouseLeave:n=>{n.currentTarget.style.borderColor="rgba(245,240,235,0.12)",n.currentTarget.style.color="rgba(245,240,235,0.5)"},children:"NEW WORKSHOP"})]})]})};return t.jsxs("div",{style:r.wrapper,children:[t.jsxs("div",{style:r.header,children:[t.jsx("div",{style:r.sectionLabel,children:"ARTIFACT #26 -- WORKSHOP LAUNCHER"}),t.jsx("h1",{style:r.h1,children:"Workshop Launch Template"}),t.jsx("p",{style:r.subtitle,children:"Configure a workshop, generate Meetup descriptions, social posts, emails, feedback surveys, and revenue projections -- all branded for Code & Coffee Philadelphia."})]}),t.jsxs("div",{style:r.body,children:[R(),d===1&&P(),d===2&&N(),d===3&&D()]})]})}export{he as default};
