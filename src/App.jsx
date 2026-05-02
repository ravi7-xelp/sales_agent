import { useState, useEffect, useRef } from "react";
import { T, GCSS } from "./utils/theme";
import { PRODUCT_TYPES, PLATFORMS, NAV } from "./utils/constants";
import { streamKimi, streamClaude } from "./utils/api";
import { saveBrief, getBriefById, extractContextForAI } from "./utils/contextManager";
import { 
  getCommandCenterPrompt, 
  getStrategyPrompt,
  getCampaignCopyPrompt,
  getCampaignTargetingPrompt,
  getAudiencePrompt,
  getBudgetPrompt,
  getSchedulerPrompt,
  getLandingPagePrompt,
  getROIRoadmapPrompt
} from "./utils/optimizedPrompts";
import { ContextSelector } from "./components/common/ContextSelector";

// GCSS imported from utils/theme
function Card({children,accent,glow,style={}}) {
  return (
    <div style={{
      background:T.panel,border:`1px solid ${accent?accent+"40":T.border}`,
      borderRadius:16,padding:24,position:"relative",overflow:"hidden",
      animation:glow?"glowPulse 3s ease infinite":undefined,...style,
    }}>
      {accent&&<div style={{position:"absolute",inset:0,pointerEvents:"none",background:`radial-gradient(ellipse at top left,${accent}12 0%,transparent 60%)`}}/>}
      <div style={{position:"relative"}}>{children}</div>
    </div>
  );
}

function Pill({children,color=T.accent,size="sm"}) {
  return (
    <span style={{
      background:color+"20",color,border:`1px solid ${color}40`,
      borderRadius:99,padding:size==="sm"?"3px 10px":"6px 14px",
      fontSize:size==="sm"?11:12,fontWeight:600,
      letterSpacing:".04em",textTransform:"uppercase",whiteSpace:"nowrap",
    }}>{children}</span>
  );
}

function Btn({children,onClick,variant="ghost",size="md",loading=false,disabled=false,full=false,style={}}) {
  const V = {
    primary:{background:`linear-gradient(135deg,${T.accent},${T.accentHi})`,border:"none",color:"#fff"},
    fire:{background:`linear-gradient(135deg,${T.fire},#fb923c)`,border:"none",color:"#fff"},
    ghost:{background:"transparent",border:`1px solid ${T.border}`,color:T.text},
    subtle:{background:T.surface,border:`1px solid ${T.border}`,color:T.text},
  };
  return (
    <button onClick={!disabled&&!loading?onClick:undefined} style={{
      ...V[variant],borderRadius:10,cursor:disabled||loading?"not-allowed":"pointer",
      padding:size==="sm"?"8px 14px":size==="lg"?"14px 28px":"11px 20px",
      fontSize:size==="sm"?12:size==="lg"?15:13,fontWeight:600,
      display:"inline-flex",alignItems:"center",gap:7,fontFamily:"inherit",
      opacity:disabled?.5:1,width:full?"100%":undefined,
      justifyContent:full?"center":undefined,...style,
    }}>
      {loading&&<span style={{animation:"spin 1s linear infinite",display:"inline-block",fontSize:14}}>⟳</span>}
      {children}
    </button>
  );
}

function Field({label,value,onChange,placeholder,type="text",rows}) {
  const s={width:"100%",background:T.surface,border:`1px solid ${T.border}`,borderRadius:10,padding:"11px 14px",color:T.text,fontSize:14,outline:"none",fontFamily:"inherit",marginTop:label?8:0};
  return (
    <div>
      {label&&<div style={{fontSize:11,color:T.muted,fontWeight:600,letterSpacing:".08em",textTransform:"uppercase"}}>{label}</div>}
      {rows?<textarea value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} rows={rows} style={{...s,resize:"vertical"}}/>
           :<input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} style={s}/>}
    </div>
  );
}

function Sel({label,value,onChange,options}) {
  return (
    <div>
      {label&&<div style={{fontSize:11,color:T.muted,fontWeight:600,letterSpacing:".08em",textTransform:"uppercase"}}>{label}</div>}
      <select value={value} onChange={e=>onChange(e.target.value)} style={{width:"100%",background:T.surface,border:`1px solid ${T.border}`,borderRadius:10,padding:"11px 14px",color:T.text,fontSize:14,outline:"none",fontFamily:"inherit",cursor:"pointer",marginTop:label?8:0}}>
        {options.map(o=><option key={o.value??o} value={o.value??o}>{o.label??o}</option>)}
      </select>
    </div>
  );
}

function AIBox({text,loading,accent=T.accent,ph="AI output will appear here…"}) {
  const ref=useRef(null);
  useEffect(()=>{if(ref.current)ref.current.scrollTop=ref.current.scrollHeight;},[text]);
  return (
    <div ref={ref} style={{background:T.bg,borderRadius:12,padding:"18px 20px",maxHeight:520,overflowY:"auto",color:text?T.text:T.muted,fontSize:14,lineHeight:1.85,whiteSpace:"pre-wrap",fontFamily:"'Instrument Sans',sans-serif",border:`1px solid ${text?accent+"35":T.border}`}}>
      {loading&&!text?<span className="pulse" style={{color:T.muted}}>🤖 AI is analyzing and generating your response…</span>:text||ph}
    </div>
  );
}

function H({icon,title,sub,accent=T.accent}) {
  return (
    <div style={{marginBottom:24}}>
      <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:6}}>
        <div style={{width:40,height:40,borderRadius:12,background:accent+"20",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,border:`1px solid ${accent}30`}}>{icon}</div>
        <div style={{fontSize:20,fontWeight:800,color:T.white,fontFamily:"'Syne',sans-serif"}}>{title}</div>
      </div>
      {sub&&<div style={{fontSize:13,color:T.muted,paddingLeft:52}}>{sub}</div>}
    </div>
  );
}

function StatCard({label,value,delta,color=T.accent,icon}) {
  const up=delta&&delta.startsWith("+");
  return (
    <Card style={{padding:"16px 18px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
        <div style={{fontSize:10,color:T.muted,fontWeight:600,textTransform:"uppercase",letterSpacing:".08em"}}>{label}</div>
        {icon&&<span style={{fontSize:16}}>{icon}</span>}
      </div>
      <div style={{fontSize:26,fontWeight:800,color:T.white,fontFamily:"'Syne',sans-serif",margin:"8px 0 4px"}}>{value}</div>
      {delta&&<div style={{fontSize:11,color:up?T.emerald:T.rose,fontWeight:600}}>{up?"↑":"↓"} {delta} vs last month</div>}
      <div style={{position:"absolute",bottom:0,left:0,right:0,height:2,background:`linear-gradient(90deg,transparent,${color}60,transparent)`}}/>
    </Card>
  );
}

/* ── COMMAND CENTER ─────────────────────────────────────────────────────────── */
function CommandCenter({onNavigate}) {
  const [product,setProduct]=useState("");
  const [types,setTypes]=useState(["physical","digital","beauty","services"]);
  const [brief,setBrief]=useState("");
  const [loading,setLoading]=useState(false);

  const toggleType=id=>setTypes(t=>t.includes(id)?t.filter(x=>x!==id):[...t,id]);

  const getInsight=async()=>{
    if(!product.trim())return;
    setLoading(true);setBrief("");
    const cats=PRODUCT_TYPES.filter(p=>types.includes(p.id)).map(p=>p.label).join(", ");
    
    console.log("🔍 Starting AI request for:", product);
    
    // Use optimized prompt
    const prompt = getCommandCenterPrompt(product, cats);
    console.log("📝 Prompt generated:", prompt);
    
    const response = await streamClaude(prompt.system, prompt.user, setBrief);
    
    console.log("✨ AI Response received, length:", response?.length);
    
    // Save to history
    if (response && response.length > 0) {
      const saved = saveBrief({
        product: product,
        categories: types,
        response: response
      });
      console.log("✅ Brief saved to history:", saved);
      
      // Verify it was saved
      const history = JSON.parse(localStorage.getItem('ai_sales_agent_context') || '[]');
      console.log("📚 Current history count:", history.length);
    } else {
      console.warn("⚠️ Response is empty, not saving");
    }
    
    setLoading(false);
  };

  const STATS=[
    {label:"Avg ROAS",      value:"4.2x",  delta:"+18%", color:T.emerald,icon:"📈"},
    {label:"Active Ads",    value:"24",    delta:"+3",   color:T.sky,    icon:"📢"},
    {label:"Monthly Rev",   value:"$52K",  delta:"+24%", color:T.amber,  icon:"💰"},
    {label:"Conv Rate",     value:"3.8%",  delta:"+0.6%",color:T.accent, icon:"🎯"},
    {label:"Cost/Purchase", value:"$14.20",delta:"-8%",  color:T.emerald,icon:"🏷️"},
    {label:"Leads/Day",     value:"47",    delta:"+12",  color:T.fire,   icon:"👥"},
  ];

  const CARDS=[
    {icon:"🧠",title:"Deep Strategy",   sub:"Full funnel · Multi-channel · 90-day roadmap",  nav:"strategy", color:T.accent},
    {icon:"📢",title:"Campaign Builder",sub:"Ad copy · Creatives · Meta + Google + TikTok",  nav:"campaigns",color:T.fire},
    {icon:"🎯",title:"Audience Intel",  sub:"Buyer personas · Interests · Lookalikes",        nav:"audience", color:T.sky},
    {icon:"📅",title:"Scheduler",       sub:"Optimal timing · Content calendar · Automation", nav:"schedule", color:T.emerald},
    {icon:"💰",title:"Budget Planner",  sub:"Allocation · ROAS forecast · Scaling rules",    nav:"budget",   color:T.amber},
    {icon:"📊",title:"Analytics",       sub:"Performance audit · AI insights · A/B results",  nav:"analytics",color:T.rose},
  ];

  return (
    <div className="su" style={{display:"flex",flexDirection:"column",gap:22}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:12}}>
        {STATS.map(s=><StatCard key={s.label} {...s}/>)}
      </div>

      <Card accent={T.accent} glow>
        <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:18}}>
          <div style={{flex:1}}>
            <div style={{fontFamily:"'Syne',sans-serif",fontSize:22,fontWeight:800,color:T.white}}>⚡ Instant Sales Intelligence</div>
            <div style={{color:T.muted,fontSize:13,marginTop:4}}>Describe your product → get a complete brief in seconds</div>
          </div>
          <Pill color={T.emerald} size="lg">● Meta Business Connected</Pill>
        </div>

        <div style={{display:"flex",gap:8,marginBottom:14,flexWrap:"wrap"}}>
          {PRODUCT_TYPES.map(pt=>(
            <button key={pt.id} onClick={()=>toggleType(pt.id)} style={{
              background:types.includes(pt.id)?pt.color+"20":T.surface,
              border:`1.5px solid ${types.includes(pt.id)?pt.color:T.border}`,
              borderRadius:10,padding:"8px 14px",cursor:"pointer",
              display:"flex",alignItems:"center",gap:7,
              color:types.includes(pt.id)?pt.color:T.muted,
              fontSize:13,fontWeight:600,fontFamily:"inherit",transition:"all .2s",
            }}>{pt.icon} {pt.label}</button>
          ))}
        </div>

        <div style={{display:"flex",gap:12}}>
          <input value={product} onChange={e=>setProduct(e.target.value)} onKeyDown={e=>e.key==="Enter"&&getInsight()}
            placeholder="Describe your product (e.g. organic vitamin C serum for women 30-50)…"
            style={{flex:1,background:T.bg,border:`1px solid ${T.borderHi}`,borderRadius:10,padding:"13px 16px",color:T.text,fontSize:14,fontFamily:"inherit",outline:"none"}}
          />
          <Btn variant="primary" size="lg" onClick={getInsight} loading={loading}>{loading?"Analyzing…":"Get Brief →"}</Btn>
        </div>
        
        {/* Debug: Show saved briefs count */}
        <div style={{marginTop:10,fontSize:11,color:T.muted,display:"flex",alignItems:"center",gap:8}}>
          <span>💾 Saved briefs: {(() => {
            try {
              const history = JSON.parse(localStorage.getItem('ai_sales_agent_context') || '[]');
              return history.length;
            } catch {
              return 0;
            }
          })()}</span>
          <button 
            onClick={() => {
              const history = JSON.parse(localStorage.getItem('ai_sales_agent_context') || '[]');
              console.log("📚 Full history:", history);
              alert(`Saved ${history.length} briefs. Check console for details.`);
            }}
            style={{background:"transparent",border:"none",color:T.accent,fontSize:11,cursor:"pointer",textDecoration:"underline"}}
          >
            View History
          </button>
          <button 
            onClick={() => {
              if (confirm('Clear all saved briefs?')) {
                localStorage.removeItem('ai_sales_agent_context');
                alert('History cleared!');
                window.location.reload();
              }
            }}
            style={{background:"transparent",border:"none",color:T.rose,fontSize:11,cursor:"pointer",textDecoration:"underline"}}
          >
            Clear History
          </button>
        </div>

        {(brief||loading)&&<div style={{marginTop:18}}><AIBox text={brief} loading={loading} accent={T.accent}/></div>}
      </Card>

      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>
        {CARDS.map(c=>(
          <Card key={c.nav} accent={c.color} style={{cursor:"pointer",padding:"20px 22px"}} onClick={()=>onNavigate(c.nav)}>
            <div style={{fontSize:28,marginBottom:10}}>{c.icon}</div>
            <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,color:T.white,fontSize:15,marginBottom:6}}>{c.title}</div>
            <div style={{fontSize:12,color:T.muted,lineHeight:1.5}}>{c.sub}</div>
            <div style={{marginTop:14,color:c.color,fontSize:12,fontWeight:600}}>Open →</div>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ── STRATEGY ───────────────────────────────────────────────────────────────── */
function StrategyTab() {
  const [p,setP]=useState("");
  const [budget,setBudget]=useState("$1,000");
  const [cat,setCat]=useState("physical");
  const [goal,setGoal]=useState("Sales & Conversions");
  const [stage,setStage]=useState("growth");
  const [out,setOut]=useState("");
  const [loading,setLoading]=useState(false);
  const [selectedBrief, setSelectedBrief] = useState(null);

  // Handle context selection from dropdown
  const handleContextSelect = (brief) => {
    if (brief) {
      setP(brief.product);
      setCat(brief.categories[0] || "physical");
      setSelectedBrief(brief);
      console.log("✅ Context loaded:", brief.product);
    } else {
      setSelectedBrief(null);
      console.log("🆕 Starting fresh");
    }
  };

  const run=async()=>{
    if(!p.trim())return;
    setLoading(true);
    setOut("");
    
    // Get context if available
    const context = selectedBrief ? extractContextForAI(selectedBrief) : '';
    
    // Use optimized prompt with context
    const prompt = getStrategyPrompt(p, cat, budget, goal, stage, context);
    
    console.log("🧠 Generating strategy with context:", !!context);
    
    await streamClaude(prompt.system, prompt.user, setOut);
    setLoading(false);
  };

  return (
    <div className="su" style={{display:"flex",flexDirection:"column",gap:20}}>
      <H icon="🧠" title="AI Sales Strategy Engine" sub="CMO-level strategy tailored to your products, budget, and goals" accent={T.accent}/>
      
      {/* Context Selector - Reuse previous searches */}
      <ContextSelector onSelect={handleContextSelect} label="Use Previous Product Search" />
      
      <Card>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
          <Field label="Product / Service" value={p} onChange={setP} placeholder="e.g. Anti-aging vitamin C serum for women 35+"/>
          <Field label="Monthly Ad Budget" value={budget} onChange={setBudget} placeholder="$1,000"/>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16,marginBottom:20}}>
          <Sel label="Product Category" value={cat} onChange={setCat} options={PRODUCT_TYPES.map(p=>({value:p.id,label:`${p.icon} ${p.label}`}))}/>
          <Sel label="Primary Goal" value={goal} onChange={setGoal} options={["Sales & Conversions","Lead Generation","Brand Awareness","App Installs","Store Traffic"]}/>
          <Sel label="Business Stage" value={stage} onChange={setStage} options={[{value:"launch",label:"🚀 Just Launching"},{value:"growth",label:"📈 Growing"},{value:"scale",label:"🔥 Ready to Scale"},{value:"relaunch",label:"🔄 Relaunching"}]}/>
        </div>
        <Btn variant="primary" size="lg" onClick={run} loading={loading}>{loading?"Building Strategy…":"🧠 Generate Full Sales Strategy"}</Btn>
      </Card>
      {(out||loading)&&<Card accent={T.accent}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}><div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,color:T.white,fontSize:16}}>Your Custom Strategy</div><Pill color={T.emerald}>AI Generated</Pill></div><AIBox text={out} loading={loading} accent={T.accent}/></Card>}
    </div>
  );
}

/* ── CAMPAIGNS ──────────────────────────────────────────────────────────────── */
function CampaignsTab() {
  const [p,setP]=useState("");
  const [cat,setCat]=useState("physical");
  const [plt,setPlt]=useState("facebook");
  const [fmt,setFmt]=useState("carousel");
  const [tone,setTone]=useState("urgent");
  const [mode,setMode]=useState("copy");
  const [out,setOut]=useState("");
  const [loading,setLoading]=useState(false);
  const [selectedBrief, setSelectedBrief] = useState(null);

  const MODES=[{id:"copy",label:"Ad Copy",icon:"✍️"},{id:"targeting",label:"Targeting Setup",icon:"🎯"},{id:"creative",label:"Creative Brief",icon:"🎨"}];

  // Handle context selection
  const handleContextSelect = (brief) => {
    if (brief) {
      setP(brief.product);
      setCat(brief.categories[0] || "physical");
      setSelectedBrief(brief);
      console.log("✅ Context loaded for campaigns:", brief.product);
    } else {
      setSelectedBrief(null);
    }
  };

  const run=async()=>{
    if(!p.trim())return;
    setLoading(true);
    setOut("");
    
    const context = selectedBrief ? extractContextForAI(selectedBrief) : '';
    
    // Use optimized prompts with context
    let prompt;
    if (mode === 'copy') {
      prompt = getCampaignCopyPrompt(p, cat, plt, fmt, tone, context);
    } else if (mode === 'targeting') {
      prompt = getCampaignTargetingPrompt(p, cat, plt, context);
    } else {
      // Creative mode - keep original for now
      const pn=PLATFORMS.find(x=>x.id===plt)?.label;
      const cn=PRODUCT_TYPES.find(x=>x.id===cat)?.label;
      prompt = {
        system: `You are a world-class performance marketing creative director. Always be hyper-specific with real ${pn} examples.`,
        user: `${context}\n\nCreative production brief for ${pn} ${fmt} ads for: ${p} (${cn})\n\n## VISUAL DIRECTION\nColor palette (hex codes), mood, photography style, key shots needed\n\n## COPY ON CREATIVE\nText overlay, font style, what to show where\n\n## VIDEO/MOTION (0-3s hook, 3-15s story, end card, duration, music direction)\n\n## FORMAT SPECS\nExact dimensions, file format, size limits, copy limits\n\n## UGC BRIEF\nScript, key talking points, authenticity guidelines`
      };
    }
    
    console.log("📢 Generating campaign with context:", !!context);
    
    await streamClaude(prompt.system, prompt.user, setOut);
    setLoading(false);
  };

  return (
    <div className="su" style={{display:"flex",flexDirection:"column",gap:20}}>
      <H icon="📢" title="Campaign Builder" sub="Ad copy, targeting setup, and creative briefs for every platform" accent={T.fire}/>
      
      {/* Context Selector */}
      <ContextSelector onSelect={handleContextSelect} />
      
      <Card>
        <div style={{display:"flex",gap:8,marginBottom:20}}>
          {MODES.map(m=>(
            <button key={m.id} onClick={()=>setMode(m.id)} style={{background:mode===m.id?T.fire+"20":T.surface,border:`1.5px solid ${mode===m.id?T.fire:T.border}`,borderRadius:10,padding:"9px 16px",cursor:"pointer",color:mode===m.id?T.fire:T.muted,fontSize:13,fontWeight:600,fontFamily:"inherit",display:"flex",alignItems:"center",gap:6}}>{m.icon} {m.label}</button>
          ))}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
          <Field label="Product / Service" value={p} onChange={setP} placeholder="Describe your product…"/>
          <Sel label="Category" value={cat} onChange={setCat} options={PRODUCT_TYPES.map(p=>({value:p.id,label:`${p.icon} ${p.label}`}))}/>
        </div>
        <div style={{marginBottom:16}}>
          <div style={{fontSize:11,color:T.muted,fontWeight:600,letterSpacing:".08em",textTransform:"uppercase",marginBottom:10}}>Platform</div>
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            {PLATFORMS.slice(0,5).map(x=>(
              <button key={x.id} onClick={()=>setPlt(x.id)} style={{background:plt===x.id?x.color+"20":T.surface,border:`1.5px solid ${plt===x.id?x.color:T.border}`,borderRadius:10,padding:"9px 16px",cursor:"pointer",color:plt===x.id?x.color:T.muted,fontSize:13,fontWeight:600,fontFamily:"inherit"}}>{x.icon} {x.label}</button>
            ))}
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:20}}>
          <Sel label="Ad Format" value={fmt} onChange={setFmt} options={["carousel","single image","video","story / reel","collection","instant experience"]}/>
          <Sel label="Tone & Angle" value={tone} onChange={setTone} options={["urgent","emotional storytelling","social proof heavy","educational","bold & direct","luxury / aspirational","humorous"]}/>
        </div>
        <Btn variant="fire" size="lg" onClick={run} loading={loading}>{loading?"Building…":"⚡ Generate "+(MODES.find(m=>m.id===mode)?.label||"")}</Btn>
      </Card>
      {(out||loading)&&<Card accent={T.fire}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}><div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,color:T.white,fontSize:16}}>{MODES.find(m=>m.id===mode)?.icon} {MODES.find(m=>m.id===mode)?.label} Output</div><Pill color={T.fire}>Ready to Use</Pill></div><AIBox text={out} loading={loading} accent={T.fire}/></Card>}
    </div>
  );
}

/* ── AUDIENCE ───────────────────────────────────────────────────────────────── */
function AudienceTab() {
  const [p,setP]=useState("");
  const [cat,setCat]=useState("physical");
  const [focus,setFocus]=useState("full");
  const [out,setOut]=useState("");
  const [loading,setLoading]=useState(false);
  const [selectedBrief, setSelectedBrief] = useState(null);

  const handleContextSelect = (brief) => {
    if (brief) {
      setP(brief.product);
      setCat(brief.categories[0] || "physical");
      setSelectedBrief(brief);
    }
  };

  const SEGS=[
    {label:"Warm Retargeting",size:"45K", ctr:"4.2%",cpc:"$0.82",pct:95,color:T.emerald},
    {label:"Lookalike 1%",    size:"280K",ctr:"2.8%",cpc:"$1.10",pct:78,color:T.sky},
    {label:"Interest-Based",  size:"2.1M",ctr:"1.4%",cpc:"$0.65",pct:52,color:T.amber},
    {label:"Cold Demographic",size:"8.4M",ctr:"0.9%",cpc:"$0.48",pct:31,color:T.muted},
  ];

  const run=async()=>{
    if(!p.trim())return;
    setLoading(true);
    setOut("");
    
    const context = selectedBrief ? extractContextForAI(selectedBrief) : '';
    const prompt = getAudiencePrompt(p, cat, context);
    
    await streamClaude(prompt.system, prompt.user, setOut);
    setLoading(false);
  };

  return (
    <div className="su" style={{display:"flex",flexDirection:"column",gap:20}}>
      <H icon="🎯" title="Audience Intelligence" sub="Deep buyer personas, Meta targeting parameters, and lookalike strategies" accent={T.sky}/>
      
      <ContextSelector onSelect={handleContextSelect} />
      
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12}}>
        {SEGS.map(s=>(
          <Card key={s.label} accent={s.color} style={{padding:"18px 20px"}}>
            <div style={{fontSize:10,color:T.muted,fontWeight:600,textTransform:"uppercase",letterSpacing:".08em",marginBottom:8}}>{s.label}</div>
            <div style={{fontSize:26,fontWeight:800,color:T.white,fontFamily:"'Syne',sans-serif",marginBottom:8}}>{s.size}</div>
            <div style={{display:"flex",gap:14,marginBottom:12}}>
              <div><div style={{fontSize:10,color:T.muted}}>Avg CTR</div><div style={{fontSize:13,fontWeight:700,color:T.text}}>{s.ctr}</div></div>
              <div><div style={{fontSize:10,color:T.muted}}>Avg CPC</div><div style={{fontSize:13,fontWeight:700,color:T.text}}>{s.cpc}</div></div>
            </div>
            <div style={{background:T.border,borderRadius:4,height:5,overflow:"hidden"}}><div style={{width:`${s.pct}%`,height:"100%",background:`linear-gradient(90deg,${s.color},${s.color}80)`,borderRadius:4}}/></div>
            <div style={{fontSize:10,color:T.muted,marginTop:5}}>{s.pct}% purchase intent</div>
          </Card>
        ))}
      </div>
      <Card>
        <div style={{display:"flex",gap:8,marginBottom:20}}>
          {[{id:"full",label:"Full Intelligence"},{id:"persona",label:"Personas Only"},{id:"interests",label:"Interest Targeting"}].map(f=>(
            <button key={f.id} onClick={()=>setFocus(f.id)} style={{background:focus===f.id?T.sky+"20":T.surface,border:`1.5px solid ${focus===f.id?T.sky:T.border}`,borderRadius:10,padding:"9px 16px",cursor:"pointer",color:focus===f.id?T.sky:T.muted,fontSize:13,fontWeight:600,fontFamily:"inherit"}}>{f.label}</button>
          ))}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:20}}>
          <Field label="Product / Service" value={p} onChange={setP} placeholder="Describe your product…"/>
          <Sel label="Category" value={cat} onChange={setCat} options={PRODUCT_TYPES.map(p=>({value:p.id,label:`${p.icon} ${p.label}`}))}/>
        </div>
        <Btn variant="primary" size="lg" onClick={run} loading={loading}>{loading?"Analyzing…":"🔍 Run Audience Analysis"}</Btn>
      </Card>
      {(out||loading)&&<Card accent={T.sky}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}><div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,color:T.white,fontSize:16}}>Audience Intelligence Report</div><Pill color={T.sky}>Deep Analysis</Pill></div><AIBox text={out} loading={loading} accent={T.sky}/></Card>}
    </div>
  );
}

/* ── SCHEDULER ──────────────────────────────────────────────────────────────── */
function SchedulerTab() {
  const [p,setP]=useState("");const [cat,setCat]=useState("physical");
  const [selP,setSelP]=useState(["facebook","instagram"]);
  const [weeks,setWeeks]=useState("2");const [out,setOut]=useState("");const [loading,setLoading]=useState(false);
  const [selectedBrief, setSelectedBrief] = useState(null);

  const toggleP=id=>setSelP(x=>x.includes(id)?x.filter(y=>y!==id):[...x,id]);

  // Handle context selection
  const handleContextSelect = (brief) => {
    if (brief) {
      setP(brief.product);
      setCat(brief.categories[0] || "physical");
      setSelectedBrief(brief);
      console.log("✅ Context loaded for scheduler:", brief.product);
    } else {
      setSelectedBrief(null);
    }
  };

  const run=async()=>{
    if(!p.trim())return;setLoading(true);setOut("");
    const plts=selP.map(id=>PLATFORMS.find(x=>x.id===id)?.label).join(", ");
    const cn=PRODUCT_TYPES.find(x=>x.id===cat)?.label;
    
    // Get context if available
    const context = selectedBrief ? extractContextForAI(selectedBrief) : '';
    
    // Use optimized prompt with context
    const prompt = getSchedulerPrompt(p, cn, plts, weeks, context);
    
    console.log("📅 Generating schedule with context:", !!context);
    
    await streamClaude(prompt.system, prompt.user, setOut);
    setLoading(false);
  };

  const DAYS=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const HOURS=["6am","9am","12pm","3pm","6pm","9pm"];
  const HEAT=[[2,4,5,5,4,3,2],[3,5,6,7,7,5,3],[4,6,8,8,7,5,3],[3,5,7,8,8,6,4],[2,4,6,7,9,7,4],[2,3,4,5,6,5,3]];

  return (
    <div className="su" style={{display:"flex",flexDirection:"column",gap:20}}>
      <H icon="📅" title="Multi-Platform Scheduler" sub="Optimal timing, content calendars, ad rotation, and automation rules" accent={T.emerald}/>
      
      {/* Context Selector */}
      <ContextSelector onSelect={handleContextSelect} />
      
      <Card accent={T.emerald}>
        <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,color:T.white,marginBottom:16}}>🔥 Best Times to Run Ads (Meta — conversion heatmap)</div>
        <div style={{display:"grid",gridTemplateColumns:"50px repeat(7,1fr)",gap:5,alignItems:"center"}}>
          <div/>
          {DAYS.map(d=><div key={d} style={{textAlign:"center",fontSize:11,color:T.muted,fontWeight:600}}>{d}</div>)}
          {HEAT.map((row,hi)=>[
            <div key={`h${hi}`} style={{fontSize:11,color:T.muted,fontWeight:600}}>{HOURS[hi]}</div>,
            ...row.map((v,di)=>(
              <div key={`${hi}-${di}`} style={{height:30,borderRadius:6,background:v>=8?T.emerald:v>=6?T.emerald+"80":v>=4?T.emerald+"40":T.surface,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,color:v>=6?T.white:T.muted,fontWeight:700}}>
                {v>=8?"🔥":v>=6?"★":""}
              </div>
            ))
          ])}
        </div>
        <div style={{display:"flex",gap:16,marginTop:12}}>
          {[{c:T.emerald,l:"Peak — max budget"},{c:T.emerald+"80",l:"High"},{c:T.emerald+"40",l:"Moderate"},{c:T.surface,l:"Low — reduce/pause"}].map(x=>(
            <div key={x.l} style={{display:"flex",alignItems:"center",gap:6}}>
              <div style={{width:10,height:10,borderRadius:3,background:x.c,border:`1px solid ${T.border}`}}/>
              <span style={{fontSize:11,color:T.muted}}>{x.l}</span>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <div style={{marginBottom:16}}>
          <div style={{fontSize:11,color:T.muted,fontWeight:600,letterSpacing:".08em",textTransform:"uppercase",marginBottom:10}}>Active Platforms</div>
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            {PLATFORMS.map(x=>(
              <button key={x.id} onClick={()=>toggleP(x.id)} style={{background:selP.includes(x.id)?x.color+"20":T.surface,border:`1.5px solid ${selP.includes(x.id)?x.color:T.border}`,borderRadius:10,padding:"8px 14px",cursor:"pointer",color:selP.includes(x.id)?x.color:T.muted,fontSize:13,fontWeight:600,fontFamily:"inherit"}}>{x.icon} {x.label}</button>
            ))}
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16,marginBottom:20}}>
          <Field label="Product / Service" value={p} onChange={setP} placeholder="Your product…"/>
          <Sel label="Category" value={cat} onChange={setCat} options={PRODUCT_TYPES.map(p=>({value:p.id,label:`${p.icon} ${p.label}`}))}/>
          <Sel label="Plan Duration" value={weeks} onChange={setWeeks} options={[{value:"1",label:"1 Week"},{value:"2",label:"2 Weeks"},{value:"4",label:"4 Weeks"},{value:"8",label:"8 Weeks"}]}/>
        </div>
        <Btn variant="primary" size="lg" onClick={run} loading={loading}>{loading?"Building Schedule…":"📅 Generate Full Schedule & Calendar"}</Btn>
      </Card>
      {(out||loading)&&<Card accent={T.emerald}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}><div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,color:T.white,fontSize:16}}>Campaign Schedule & Content Calendar</div><Pill color={T.emerald}>Multi-Platform</Pill></div><AIBox text={out} loading={loading} accent={T.emerald}/></Card>}
    </div>
  );
}

/* ── BUDGET ─────────────────────────────────────────────────────────────────── */
function BudgetTab() {
  const [p,setP]=useState("");const [budget,setBudget]=useState("1000");
  const [cat,setCat]=useState("physical");const [mode,setMode]=useState("growth");
  const [out,setOut]=useState("");const [loading,setLoading]=useState(false);
  const [selectedBrief, setSelectedBrief] = useState(null);

  // Handle context selection
  const handleContextSelect = (brief) => {
    if (brief) {
      setP(brief.product);
      setCat(brief.categories[0] || "physical");
      setSelectedBrief(brief);
      console.log("✅ Context loaded for budget:", brief.product);
    } else {
      setSelectedBrief(null);
    }
  };

  const run=async()=>{
    if(!p.trim()||!budget)return;setLoading(true);setOut("");
    const cn=PRODUCT_TYPES.find(x=>x.id===cat)?.label;
    
    // Get context if available
    const context = selectedBrief ? extractContextForAI(selectedBrief) : '';
    
    // Use optimized prompt with context
    const prompt = getBudgetPrompt(p, cn, budget, mode, context);
    
    console.log("💰 Generating budget plan with context:", !!context);
    
    await streamClaude(prompt.system, prompt.user, setOut);
    setLoading(false);
  };

  const n=parseFloat(budget)||0;
  const alloc=[
    {label:"Facebook Ads",  pct:40,color:"#1877f2",$:Math.round(n*.40)},
    {label:"Instagram Ads", pct:25,color:"#e1306c",$:Math.round(n*.25)},
    {label:"Google Ads",    pct:20,color:"#34a853",$:Math.round(n*.20)},
    {label:"TikTok Ads",    pct:10,color:"#ff0050",$:Math.round(n*.10)},
    {label:"Testing Buffer",pct:5, color:T.amber,  $:Math.round(n*.05)},
  ];

  return (
    <div className="su" style={{display:"flex",flexDirection:"column",gap:20}}>
      <H icon="💰" title="Budget Planner" sub="Smart allocation, ROAS forecasting, and scaling strategy" accent={T.amber}/>
      
      {/* Context Selector */}
      <ContextSelector onSelect={handleContextSelect} />
      
      <Card accent={T.amber}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,color:T.white}}>Live Budget Preview</div>
          <div style={{fontSize:24,fontWeight:800,color:T.amber,fontFamily:"'Syne',sans-serif"}}>${n.toLocaleString()}/mo</div>
        </div>
        <div style={{display:"flex",height:10,borderRadius:6,overflow:"hidden",marginBottom:14}}>
          {alloc.map(a=><div key={a.label} style={{width:`${a.pct}%`,background:a.color,transition:"width .5s ease"}}/>)}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:10}}>
          {alloc.map(a=>(
            <div key={a.label} style={{background:T.bg,borderRadius:10,padding:"12px 14px",borderLeft:`3px solid ${a.color}`}}>
              <div style={{fontSize:10,color:T.muted,marginBottom:4}}>{a.label}</div>
              <div style={{fontSize:18,fontWeight:800,color:T.white,fontFamily:"'Syne',sans-serif"}}>${a.$.toLocaleString()}</div>
              <div style={{fontSize:11,color:a.color,fontWeight:600}}>{a.pct}%</div>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:16,marginBottom:20}}>
          <Field label="Product / Service" value={p} onChange={setP} placeholder="Your product…"/>
          <Field label="Monthly Budget ($)" value={budget} onChange={setBudget} placeholder="1000" type="number"/>
          <Sel label="Category" value={cat} onChange={setCat} options={PRODUCT_TYPES.map(p=>({value:p.id,label:`${p.icon} ${p.label}`}))}/>
          <Sel label="Strategy Mode" value={mode} onChange={setMode} options={[{value:"launch",label:"🚀 Launch Phase"},{value:"growth",label:"📈 Growth Mode"},{value:"scale",label:"🔥 Aggressive Scale"},{value:"optimize",label:"⚙️ Optimize & Hold"}]}/>
        </div>
        <Btn variant="fire" size="lg" onClick={run} loading={loading}>{loading?"Calculating…":"💰 Generate Budget Plan & ROAS Forecast"}</Btn>
      </Card>
      {(out||loading)&&<Card accent={T.amber}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}><div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,color:T.white,fontSize:16}}>Budget Plan & Revenue Forecast</div><Pill color={T.amber}>3-Month Projection</Pill></div><AIBox text={out} loading={loading} accent={T.amber}/></Card>}
    </div>
  );
}

/* ── ANALYTICS ──────────────────────────────────────────────────────────────── */
function AnalyticsTab({ metaConn }) {
  const [m,setM]=useState({roas:"4.2",ctr:"2.4",cpc:"0.82",spend:"12400",revenue:"52080",conv:"3.8",cpm:"8.20",aov:"184.68",purchases:"282",reach:"124000"});
  const [out,setOut]=useState("");const [loading,setLoading]=useState(false);const [focus,setFocus]=useState("optimize");
  const upd=key=>val=>setM(x=>({...x,[key]:val}));

  const run=async()=>{
    setLoading(true);setOut("");
    const prompts={
      optimize:`Analyze these ad account metrics and give a deep optimization plan:\nROAS:${m.roas}x | CTR:${m.ctr}% | CPC:$${m.cpc} | Spend:$${m.spend} | Revenue:$${m.revenue} | Conv:${m.conv}% | CPM:$${m.cpm} | AOV:$${m.aov} | Purchases:${m.purchases} | Reach:${m.reach}\n\n## 🔍 DIAGNOSIS\nFunnel health, biggest leak points, performance vs benchmarks\n\n## ⚡ TOP 10 OPTIMIZATION ACTIONS\nRanked by impact. For each: exact action, expected improvement, priority (Now/This Week/This Month)\n\n## 💸 BUDGET REALLOCATION\nWhich to increase (new %), which to pause, where to shift for max ROAS\n\n## 🧪 3 A/B TESTS TO RUN NOW\nWhat to test, setup, duration, winner criteria\n\n## 📈 30-DAY PROJECTION\nExpected new ROAS, revenue increase, cost savings`,
      benchmark:`Benchmark against industry standards:\nROAS:${m.roas}x | CTR:${m.ctr}% | CPC:$${m.cpc} | Conv:${m.conv}% | CPM:$${m.cpm}\n\nFor each metric: industry average, "good", "excellent" benchmarks for ecommerce, beauty, digital products, and services. Where am I winning vs underperforming? Then give a benchmark-beating action plan.`,
      scale:`Scale readiness check:\nROAS:${m.roas}x | Spend:$${m.spend} | Revenue:$${m.revenue} | Conv:${m.conv}%\n\n1. Am I ready to scale? Why/why not?\n2. Scale readiness checklist (creative, audience, funnel, budget)\n3. Safe scaling: how much to increase and when\n4. Horizontal scaling: new audiences, platforms, formats\n5. Vertical scaling: push spend on winners without killing ROAS\n6. Red flags to watch as you scale`,
    };
    await streamClaude(`You are a performance marketing analyst. Analyze metrics precisely, give sharp specific recommendations referencing real numbers.`,prompts[focus],setOut);
    setLoading(false);
  };

  const CARDS=[
    {label:"ROAS",key:"roas",icon:"📈",color:T.emerald,suffix:"x"},
    {label:"Revenue",key:"revenue",icon:"💰",color:T.amber,prefix:"$"},
    {label:"CTR",key:"ctr",icon:"👆",color:T.sky,suffix:"%"},
    {label:"Conv Rate",key:"conv",icon:"🎯",color:T.accent,suffix:"%"},
    {label:"Ad Spend",key:"spend",icon:"💸",color:T.fire,prefix:"$"},
    {label:"Avg Order",key:"aov",icon:"🛒",color:T.rose,prefix:"$"},
  ];

  return (
    <div className="su" style={{display:"flex",flexDirection:"column",gap:20}}>
      <H icon="📊" title="Analytics & Optimization" sub="Paste your numbers → get an AI-powered action plan to boost ROAS" accent={T.rose}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:10}}>
        {CARDS.map(s=>(
          <Card key={s.key} accent={s.color} style={{padding:"14px 16px"}}>
            <div style={{fontSize:10,color:T.muted,fontWeight:600,textTransform:"uppercase",letterSpacing:".08em"}}>{s.label} {s.icon}</div>
            <div style={{fontSize:24,fontWeight:800,color:T.white,fontFamily:"'Syne',sans-serif",margin:"8px 0"}}>{s.prefix}{m[s.key]}{s.suffix}</div>
          </Card>
        ))}
      </div>
      <Card>
        <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,color:T.white,fontSize:15,marginBottom:14}}>Enter Your Metrics</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:12,marginBottom:16}}>
          {[{k:"roas",l:"ROAS (x)"},{k:"ctr",l:"CTR (%)"},{k:"cpc",l:"CPC ($)"},{k:"spend",l:"Spend ($)"},{k:"revenue",l:"Revenue ($)"},{k:"conv",l:"Conv Rate (%)"},{k:"cpm",l:"CPM ($)"},{k:"aov",l:"AOV ($)"},{k:"purchases",l:"Purchases"},{k:"reach",l:"Reach"}].map(f=>(
            <Field key={f.k} label={f.l} value={m[f.k]} onChange={upd(f.k)} type="number"/>
          ))}
        </div>
        <div style={{display:"flex",gap:8,marginBottom:20}}>
          {[{id:"optimize",label:"🔧 Optimize Performance"},{id:"benchmark",label:"📏 Benchmark vs Industry"},{id:"scale",label:"🚀 Scale Readiness"}].map(f=>(
            <button key={f.id} onClick={()=>setFocus(f.id)} style={{background:focus===f.id?T.rose+"20":T.surface,border:`1.5px solid ${focus===f.id?T.rose:T.border}`,borderRadius:10,padding:"9px 16px",cursor:"pointer",color:focus===f.id?T.rose:T.muted,fontSize:13,fontWeight:600,fontFamily:"inherit"}}>{f.label}</button>
          ))}
        </div>
        <Btn variant="primary" size="lg" onClick={run} loading={loading}>{loading?"Analyzing…":"📊 Run AI Analysis"}</Btn>
      </Card>
      {(out||loading)&&<Card accent={T.rose}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}><div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,color:T.white,fontSize:16}}>AI Performance Analysis</div><Pill color={T.rose}>Actionable Insights</Pill></div><AIBox text={out} loading={loading} accent={T.rose}/></Card>}

      {/* ── Campaigns table ── */}
      <Card accent={T.sky} style={{padding:"20px 22px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
          <div>
            <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,color:T.white,fontSize:16}}>📋 Campaigns Overview</div>
            <div style={{fontSize:12,color:T.muted,marginTop:3}}>{metaConn?"Live data from your Meta account":"Demo data — connect Meta Ads for live view"}</div>
          </div>
          {metaConn ? <Pill color={T.emerald}>● Live</Pill> : <Pill color={T.amber}>Demo Mode</Pill>}
        </div>
        <LiveCampaignsViewer metaConn={metaConn}/>
      </Card>

      {/* ── AI chat ── */}
      <AIPerfChat metrics={m}/>
    </div>
  );
}

/* ── LIVE CAMPAIGNS VIEWER ───────────────────────────────────────────────────
   Shows real Meta campaign data when connected, or demo data when not.
   Accepts metaConn prop — if null, runs in demo mode.
────────────────────────────────────────────────────────────────────────────── */
const DEMO_CAMPAIGNS = [
  {id:"1",name:"Retargeting — Website Visitors 30d", status:"ACTIVE",  objective:"CONVERSIONS",   spend:"2840", impressions:"98200",  clicks:"3120", ctr:"3.18", cpc:"0.91", roas:"7.4", budget:"120"},
  {id:"2",name:"LAL 1% — Purchase Seed",             status:"ACTIVE",  objective:"CONVERSIONS",   spend:"1920", impressions:"210400", clicks:"4820", ctr:"2.29", cpc:"0.40", roas:"5.2", budget:"90" },
  {id:"3",name:"Cold — Interest Broad (TOF)",         status:"ACTIVE",  objective:"REACH",         spend:"980",  impressions:"540000", clicks:"3240", ctr:"0.60", cpc:"0.30", roas:"1.8", budget:"50" },
  {id:"4",name:"Dynamic Product Ads — All Visitors",  status:"ACTIVE",  objective:"CATALOG_SALES", spend:"1640", impressions:"74000",  clicks:"2960", ctr:"4.00", cpc:"0.55", roas:"6.1", budget:"80" },
  {id:"5",name:"Instagram Stories — MOFU",            status:"PAUSED",  objective:"TRAFFIC",       spend:"560",  impressions:"89000",  clicks:"1340", ctr:"1.51", cpc:"0.42", roas:"2.3", budget:"40" },
  {id:"6",name:"Video Views — Brand Awareness",       status:"ACTIVE",  objective:"VIDEO_VIEWS",   spend:"480",  impressions:"312000", clicks:"940",  ctr:"0.30", cpc:"0.51", roas:"0.9", budget:"30" },
];

function LiveCampaignsViewer({ metaConn }) {
  const [campaigns, setCampaigns] = useState(DEMO_CAMPAIGNS);
  const [loading,   setLoading]   = useState(false);
  const [err,       setErr]       = useState("");
  const [sort,      setSort]      = useState("roas");
  const [filter,    setFilter]    = useState("ALL");
  const [aiTip,     setAiTip]     = useState("");
  const [tipping,   setTipping]   = useState(false);

  const fetchCampaigns = async () => {
    if (!metaConn) return;
    setLoading(true); setErr("");
    try {
      const acctId = metaConn.adAcct.replace("act_","");
      const fields  = "name,status,objective,daily_budget,insights{spend,impressions,clicks,ctr,cpc,actions,action_values}";
      const url = `https://graph.facebook.com/v19.0/act_${acctId}/campaigns?fields=${fields}&limit=20&access_token=${metaConn.token}`;
      const res  = await fetch(url);
      const data = await res.json();
      if (data.error) { setErr(data.error.message); return; }
      // Flatten insights into campaign rows
      const rows = (data.data || []).map(c => {
        const ins = c.insights?.data?.[0] || {};
        const purchaseVal = (ins.action_values||[]).find(a=>a.action_type==="purchase")?.value || "0";
        const spend = parseFloat(ins.spend||0);
        const roas  = spend > 0 ? (parseFloat(purchaseVal)/spend).toFixed(1) : "—";
        return {
          id:c.id, name:c.name, status:c.status, objective:c.objective,
          spend: spend.toFixed(0),
          impressions: parseInt(ins.impressions||0).toLocaleString(),
          clicks: parseInt(ins.clicks||0).toLocaleString(),
          ctr: parseFloat(ins.ctr||0).toFixed(2),
          cpc: parseFloat(ins.cpc||0).toFixed(2),
          roas, budget: (parseInt(c.daily_budget||0)/100).toFixed(0),
        };
      });
      if (rows.length) setCampaigns(rows);
      else setErr("No campaigns found in this account.");
    } catch(e) {
      setErr("Failed to fetch campaigns. Check your token permissions (ads_read).");
    }
    setLoading(false);
  };

  // Sort + filter
  const visible = campaigns
    .filter(c => filter === "ALL" || c.status === filter)
    .sort((a,b) => {
      if (sort === "roas")    return parseFloat(b.roas||0) - parseFloat(a.roas||0);
      if (sort === "spend")   return parseFloat(b.spend)   - parseFloat(a.spend);
      if (sort === "ctr")     return parseFloat(b.ctr)     - parseFloat(a.ctr);
      return 0;
    });

  const getAiTips = async () => {
    setTipping(true); setAiTip("");
    const summary = visible.map(c=>`${c.name}: ROAS ${c.roas}x, Spend $${c.spend}, CTR ${c.ctr}%, CPC $${c.cpc}`).join("\n");
    await streamClaude(
      `You are a Meta Ads performance analyst. Give sharp, specific, numbered recommendations.`,
      `Analyze these Meta campaigns and give me the top 5 specific actions to improve overall ROAS:\n\n${summary}\n\nFor each action: what to do, which campaign to touch, and expected impact.`,
      setAiTip
    );
    setTipping(false);
  };

  const roasColor = r => {
    const v = parseFloat(r);
    if (v >= 5)  return T.emerald;
    if (v >= 3)  return T.amber;
    if (v >= 1)  return T.fire;
    return T.rose;
  };

  return (
    <div style={{display:"flex",flexDirection:"column",gap:16}}>
      {/* Header row */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10}}>
        <div style={{display:"flex",gap:8}}>
          {["ALL","ACTIVE","PAUSED"].map(f=>(
            <button key={f} onClick={()=>setFilter(f)} style={{background:filter===f?T.accent+"20":T.surface,border:`1.5px solid ${filter===f?T.accent:T.border}`,borderRadius:8,padding:"6px 14px",cursor:"pointer",color:filter===f?T.accentHi:T.muted,fontSize:12,fontWeight:600,fontFamily:"inherit"}}>
              {f==="ALL"?"All":f==="ACTIVE"?"🟢 Active":"⏸ Paused"}
            </button>
          ))}
        </div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <span style={{fontSize:12,color:T.muted}}>Sort:</span>
          {[{v:"roas",l:"ROAS"},{v:"spend",l:"Spend"},{v:"ctr",l:"CTR"}].map(s=>(
            <button key={s.v} onClick={()=>setSort(s.v)} style={{background:sort===s.v?T.fireLo:T.surface,border:`1px solid ${sort===s.v?T.fire:T.border}`,borderRadius:8,padding:"5px 12px",cursor:"pointer",color:sort===s.v?T.fire:T.muted,fontSize:12,fontWeight:600,fontFamily:"inherit"}}>{s.l}</button>
          ))}
          {metaConn && (
            <Btn variant="subtle" size="sm" onClick={fetchCampaigns} loading={loading}>
              {loading?"Syncing…":"🔄 Sync Live"}
            </Btn>
          )}
          <Btn variant="fire" size="sm" onClick={getAiTips} loading={tipping}>
            {tipping?"Analyzing…":"⚡ AI Tips"}
          </Btn>
        </div>
      </div>

      {!metaConn && (
        <div style={{background:T.amber+"12",border:`1px solid ${T.amber}30`,borderRadius:10,padding:"10px 16px",fontSize:12,color:T.amber,display:"flex",alignItems:"center",gap:8}}>
          ⚠️ Showing demo data — <strong>connect Meta Ads</strong> in Integrations to see your real campaigns.
        </div>
      )}
      {err && <div style={{background:T.roseLo,border:`1px solid ${T.rose}30`,borderRadius:10,padding:"10px 16px",fontSize:12,color:T.rose}}>❌ {err}</div>}

      {/* Campaign table */}
      <div style={{overflowX:"auto"}}>
        <table style={{width:"100%",borderCollapse:"separate",borderSpacing:"0 6px"}}>
          <thead>
            <tr>
              {["Campaign","Status","Spend","Impressions","Clicks","CTR","CPC","ROAS","Daily Budget"].map(h=>(
                <th key={h} style={{textAlign:"left",fontSize:10,color:T.muted,fontWeight:600,letterSpacing:".08em",textTransform:"uppercase",padding:"0 12px 6px",whiteSpace:"nowrap"}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map(c=>(
              <tr key={c.id} style={{background:T.panel,borderRadius:10}}>
                <td style={{padding:"12px 12px",borderRadius:"10px 0 0 10px",maxWidth:220}}>
                  <div style={{fontSize:13,fontWeight:600,color:T.white,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{c.name}</div>
                  <div style={{fontSize:10,color:T.muted,marginTop:2}}>{c.objective?.replace("_"," ")}</div>
                </td>
                <td style={{padding:"12px 12px"}}>
                  <span style={{background:c.status==="ACTIVE"?T.emerald+"18":T.dim+"40",color:c.status==="ACTIVE"?T.emerald:T.muted,borderRadius:6,padding:"3px 8px",fontSize:11,fontWeight:600}}>
                    {c.status==="ACTIVE"?"● Active":"⏸ Paused"}
                  </span>
                </td>
                <td style={{padding:"12px 12px",fontSize:13,fontWeight:700,color:T.text}}>${parseInt(c.spend).toLocaleString()}</td>
                <td style={{padding:"12px 12px",fontSize:13,color:T.muted}}>{c.impressions}</td>
                <td style={{padding:"12px 12px",fontSize:13,color:T.muted}}>{c.clicks}</td>
                <td style={{padding:"12px 12px",fontSize:13,color:T.sky,fontWeight:600}}>{c.ctr}%</td>
                <td style={{padding:"12px 12px",fontSize:13,color:T.text}}>${c.cpc}</td>
                <td style={{padding:"12px 12px"}}>
                  <span style={{background:roasColor(c.roas)+"20",color:roasColor(c.roas),borderRadius:6,padding:"3px 10px",fontSize:13,fontWeight:800,fontFamily:"'Syne',sans-serif"}}>
                    {c.roas}x
                  </span>
                </td>
                <td style={{padding:"12px 12px",borderRadius:"0 10px 10px 0",fontSize:13,color:T.muted}}>${parseInt(c.budget).toLocaleString()}/day</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* AI Tips output */}
      {(aiTip || tipping) && (
        <Card accent={T.fire}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <div style={{fontWeight:700,color:T.white,fontSize:14}}>⚡ AI Campaign Recommendations</div>
            <Pill color={T.fire}>Auto-analyzed</Pill>
          </div>
          <AIBox text={aiTip} loading={tipping} accent={T.fire} ph="Analyzing your campaigns…"/>
        </Card>
      )}
    </div>
  );
}

/* ── AI PERFORMANCE CHAT ─────────────────────────────────────────────────────
   Natural language Q&A about your ad performance data.
────────────────────────────────────────────────────────────────────────────── */
function AIPerfChat({ metrics }) {
  const [msgs,    setMsgs]    = useState([]);
  const [input,   setInput]   = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(()=>{ bottomRef.current?.scrollIntoView({behavior:"smooth"}); }, [msgs]);

  const QUICK = [
    "Why is my ROAS lower than expected?",
    "Which campaign should I pause first?",
    "How do I reduce my CPM?",
    "Is my CTR good for ecommerce?",
    "How much should I scale my budget?",
  ];

  const send = async (text) => {
    const q = text || input.trim();
    if (!q) return;
    setInput("");
    const newMsgs = [...msgs, {role:"user", content:q}];
    setMsgs(newMsgs);
    setLoading(true);
    let reply = "";
    setMsgs(m=>[...m, {role:"assistant", content:""}]);
    await streamClaude(
      `You are a Meta Ads performance analyst. The user's current metrics are: ROAS ${metrics.roas}x, CTR ${metrics.ctr}%, CPC $${metrics.cpc}, Spend $${metrics.spend}, Revenue $${metrics.revenue}, Conv Rate ${metrics.conv}%, CPM $${metrics.cpm}, AOV $${metrics.aov}. Give specific, data-driven answers referencing their actual numbers. Be concise and actionable.`,
      q,
      (chunk) => {
        reply = chunk;
        setMsgs(m => {
          const updated = [...m];
          updated[updated.length-1] = {role:"assistant", content:chunk};
          return updated;
        });
      }
    );
    setLoading(false);
  };

  return (
    <Card accent={T.accent} style={{display:"flex",flexDirection:"column",gap:0,padding:0,overflow:"hidden"}}>
      {/* Header */}
      <div style={{padding:"16px 20px",borderBottom:`1px solid ${T.border}`,display:"flex",alignItems:"center",gap:10}}>
        <div style={{width:32,height:32,borderRadius:10,background:T.accent+"20",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>🤖</div>
        <div>
          <div style={{fontWeight:700,color:T.white,fontSize:14}}>AI Performance Chat</div>
          <div style={{fontSize:11,color:T.muted}}>Ask anything about your ad data in plain English</div>
        </div>
        <Pill color={T.accent} size="sm">Knows your metrics</Pill>
      </div>

      {/* Messages */}
      <div style={{minHeight:240,maxHeight:340,overflowY:"auto",padding:"16px 20px",display:"flex",flexDirection:"column",gap:12}}>
        {msgs.length === 0 && (
          <div style={{color:T.muted,fontSize:13,textAlign:"center",marginTop:20}}>
            Ask a question about your ad performance below, or pick a quick prompt 👇
          </div>
        )}
        {msgs.map((m,i)=>(
          <div key={i} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start"}}>
            <div style={{
              maxWidth:"82%",padding:"10px 14px",borderRadius:m.role==="user"?"12px 12px 4px 12px":"12px 12px 12px 4px",
              background:m.role==="user"?`linear-gradient(135deg,${T.accent},${T.accentHi})`:T.surface,
              color:T.text,fontSize:13,lineHeight:1.65,
              border:m.role==="assistant"?`1px solid ${T.border}`:"none",
              whiteSpace:"pre-wrap",
            }}>
              {m.content || <span className="pulse" style={{color:T.muted}}>Thinking…</span>}
            </div>
          </div>
        ))}
        <div ref={bottomRef}/>
      </div>

      {/* Quick prompts */}
      <div style={{padding:"0 20px 12px",display:"flex",gap:6,flexWrap:"wrap"}}>
        {QUICK.map(q=>(
          <button key={q} onClick={()=>send(q)} disabled={loading} style={{background:T.accentLo,border:`1px solid ${T.accent}30`,borderRadius:99,padding:"5px 11px",color:T.accentHi,fontSize:11,fontWeight:600,cursor:"pointer",fontFamily:"inherit",whiteSpace:"nowrap"}}>{q}</button>
        ))}
      </div>

      {/* Input */}
      <div style={{padding:"0 16px 16px",display:"flex",gap:10}}>
        <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&!loading&&send()}
          placeholder="e.g. Why is my CPC so high? What should I test next?"
          disabled={loading}
          style={{flex:1,background:T.bg,border:`1px solid ${T.borderHi}`,borderRadius:10,padding:"10px 14px",color:T.text,fontSize:13,fontFamily:"inherit",outline:"none"}}
        />
        <Btn variant="primary" onClick={()=>send()} loading={loading} disabled={!input.trim()}>Send</Btn>
      </div>
    </Card>
  );
}

/* ── CREATIVE SCORING TAB ────────────────────────────────────────────────────
   4 modes: Combined (image+copy) · Image only · Video Thumbnail · Copy Only
────────────────────────────────────────────────────────────────────────────── */
function CreativeScoringTab() {
  const [mode,     setMode]     = useState("combined");
  const [images,   setImages]   = useState([]);
  const [copy,     setCopy]     = useState("");
  const [headline, setHeadline] = useState("");
  const [platform, setPlatform] = useState("facebook");
  const [adFormat, setAdFormat] = useState("feed");
  const [goal,     setGoal]     = useState("Sales & Conversions");
  const [product,  setProduct]  = useState("");
  const [results,  setResults]  = useState([]);
  const [loading,  setLoading]  = useState(false);
  const [copyOut,  setCopyOut]  = useState("");
  const [copyLoad, setCopyLoad] = useState(false);
  const [combOut,  setCombOut]  = useState("");
  const [combLoad, setCombLoad] = useState(false);
  const [history,  setHistory]  = useState([]);
  const fileRef = useRef(null);

  const SCORE_MODES = [
    { id:"combined", label:"Image + Copy",     icon:"🎯", color:T.accent, desc:"Score full ad unit — visual and copy together" },
    { id:"image",    label:"Ad Images",        icon:"🖼️", color:T.fire,   desc:"Static images: product shots, lifestyle, graphics" },
    { id:"video",    label:"Video Thumbnails", icon:"▶",  color:T.rose,   desc:"Video cover frames, thumbnails, first 3 seconds" },
    { id:"copy",     label:"Copy Only",        icon:"✍️", color:T.amber,  desc:"Score and rewrite your ad text — no image needed" },
  ];

  const FORMAT_TIPS = {
    facebook:  { feed:"1200×628px · 20% text rule · 125 char ideal body", story:"1080×1920px · 9:16 ratio · Text in center 80%", reel:"1080×1920px · Hook in first 3s · Captions recommended" },
    instagram: { feed:"1080×1080px · Square recommended · Minimal text", story:"1080×1920px · Sticker placement · Swipe-up CTA", reel:"1080×1920px · Trending audio · First frame critical" },
    tiktok:    { feed:"1080×1920px · Native feel · No stock footage", story:"1080×1920px · Text overlay required", reel:"1080×1920px · Hook 0–3s determines everything" },
  };

  const handleFiles = (e) => {
    Array.from(e.target.files).forEach(file => {
      const reader = new FileReader();
      reader.onload = ev => {
        setImages(prev => [...prev, {
          name: file.name, dataUrl: ev.target.result,
          base64: ev.target.result.split(",")[1],
          mimeType: file.type,
          isVideo: file.type.startsWith("video/"),
        }]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = i => setImages(prev => prev.filter((_,idx) => idx !== i));

  // ── Score single image ──────────────────────────────────────────────────────
  const scoreOneImage = async (img, withCopy = false) => {
    const plt = PLATFORMS.find(p => p.id === platform)?.label;
    const copyContext = withCopy && (headline || copy)
      ? `\n\nAd Copy Provided:\nHeadline: "${headline}"\nPrimary Text: "${copy}"\n\nAlso score the copy-visual alignment (does the visual match the message?).`
      : "";
    const typeLabel = img.isVideo ? "video thumbnail/cover frame" : "ad image";
    const formatNote = mode === "video"
      ? "This is a VIDEO THUMBNAIL — score it as the critical first frame that determines whether someone watches."
      : "";

    try {
      const res = await fetch(OPENROUTER_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
          "HTTP-Referer": window.location.origin,
          "X-Title": "AI Sales Agent"
        },
        body: JSON.stringify({
          model: KIMI_MODEL,
          messages: [{
            role: "user",
            content: [
              {
                type: "image_url",
                image_url: {
                  url: img.dataUrl
                }
              },
              {
                type: "text",
                text: [
                  `You are a world-class Meta Ads creative director with 10+ years running high-ROAS campaigns.`,
                  `Score this ${typeLabel} for ${plt} ${adFormat} ads (goal: ${goal}).`,
                  formatNote, copyContext,
                  `Return ONLY valid JSON with these exact keys (no markdown, no extra text):`,
                  `overall (0-100 int), grade (letter), predicted_ctr (string), predicted_thumb_stop_rate (string),`,
                  `scores object with: scroll_stop_power, visual_clarity, hook_strength, brand_trust,`,
                  `cta_visibility, mobile_readability, emotional_pull, platform_native_feel (all 0-100 ints),`,
                  `copy_visual_alignment (0-100 int or null if no copy provided),`,
                  `wins (array of 3 strings), critical_fixes (array of 2 strings),`,
                  `quick_wins (array of 2 strings), ab_test_ideas (array of 2 strings),`,
                  `verdict (one sentence string),`,
                  `platform_compliance object with passes (bool) and issues (array).`,
                  withCopy ? "Include copy_visual_alignment score." : "Set copy_visual_alignment to null.",
                ].filter(Boolean).join(" ")
              }
            ]
          }],
          temperature: 0.7,
          max_tokens: 2000
        })
      });

      if (!res.ok) {
        console.error("Kimi API Error:", res.status, res.statusText);
        return null;
      }

      const data = await res.json();
      const text = data.choices?.[0]?.message?.content || "{}";
      try { 
        return JSON.parse(text.replace(/```json|```/g, "").trim()); 
      } catch { 
        return null; 
      }
    } catch (error) {
      console.error("Error scoring image:", error);
      return null;
    }
  };

  // ── Run image/video/combined scoring ───────────────────────────────────────
  const runScoring = async () => {
    if (!images.length) return;
    setLoading(true); setResults([]);
    const withCopy = mode === "combined";
    const scored = [];
    for (const img of images) {
      const score = await scoreOneImage(img, withCopy);
      if (score) {
        const result = { ...score, name: img.name, dataUrl: img.dataUrl, isVideo: img.isVideo };
        scored.push(result);
        setResults([...scored]);
      }
    }
    // Save to history
    setHistory(prev => [...prev, ...scored.map(r => ({ ...r, ts: new Date().toLocaleTimeString(), platform, mode }))]);
    setLoading(false);
  };

  // ── Combined mode: also score copy ─────────────────────────────────────────
  const runCombined = async () => {
    if (!images.length && !copy.trim() && !headline.trim()) return;
    setCombLoad(true); setCombOut("");
    const plt = PLATFORMS.find(p => p.id === platform)?.label;

    // Score images if present
    if (images.length) await runScoring();

    // Deep combined analysis
    await streamClaude(
      `You are a Meta Ads creative director and conversion copywriter. You evaluate complete ad units — visual + copy together — and give specific, actionable scores.`,
      [
        "Evaluate this complete " + plt + " ad unit for " + goal + ":",
        "HEADLINE: " + (headline || "(not provided)"),
        "PRIMARY TEXT: " + (copy || "(not provided)"),
        "PRODUCT: " + (product || "(not provided)"),
        "FORMAT: " + adFormat + " on " + plt,
        images.length ? "VISUAL: " + images.length + " image(s) uploaded and scored separately above." : "No image uploaded.",
        "## FULL AD UNIT SCORE (/100) - Score as a complete unit",
        "## COPY-VISUAL ALIGNMENT - Does copy match visual? Specific observations.",
        "## COPY SCORECARD Rate each /10: Hook, Clarity, Desire Creation, Social Proof, Objection Handling, CTA Strength",
        "## REWRITTEN VERSION: Headline + Primary Text + CTA Button + Why it converts better",
        "## A/B TEST PLAN: 3 specific tests ranked by expected impact",
        "## PREDICTED PERFORMANCE: CTR range, CPM impact, Conversion rate potential, ROAS rating (Low/Medium/High/Very High)",
      ].filter(Boolean).join("\n"),
      setCombOut
    );
    setCombLoad(false);
  };

  // ── Copy-only scoring ───────────────────────────────────────────────────────
  const scoreCopyOnly = async () => {
    if (!copy.trim() && !headline.trim()) return;
    setCopyLoad(true); setCopyOut("");
    const plt = PLATFORMS.find(p => p.id === platform)?.label;
    await streamClaude(
      `You are a world-class direct response copywriter specializing in Meta Ads. Be brutally honest and specific.`,
      [
        "Score and improve this " + plt + " ad copy (" + adFormat + " format, goal: " + goal + "):",
        "HEADLINE: " + (headline || "(none)"),
        "PRIMARY TEXT: " + copy,
        "PRODUCT: " + (product || "(not specified)"),
        "## COPY SCORE BREAKDOWN (/10 each): Hook Strength, Clarity, Desire Creation, Social Proof, Objection Handling, CTA Power",
        "## OVERALL SCORE: /100",
        "## GRADE: (A+ to F)",
        "## PREDICTED CTR RANGE:",
        "## 3 THINGS WORKING (specific words/phrases)",
        "## 3 CRITICAL FIXES (rewrite the specific weak lines)",
        "## 3 FULL REWRITE VARIATIONS:",
        "Variation 1 - Urgency angle: [Headline + Primary Text + CTA]",
        "Variation 2 - Social proof angle: [Headline + Primary Text + CTA]",
        "Variation 3 - Emotional/story angle: [Headline + Primary Text + CTA]",
        "## POWER WORDS TO ADD for this product/audience",
      ].join("\n"),
      setCopyOut
    );
    setCopyLoad(false);
  };

  // ── Helpers ─────────────────────────────────────────────────────────────────
  const gradeColor = g => {
    if (!g) return T.muted;
    if (g.startsWith("A")) return T.emerald;
    if (g.startsWith("B")) return T.sky;
    if (g.startsWith("C")) return T.amber;
    return T.rose;
  };

  const ScoreBar = ({ label, value }) => {
    const color = value >= 80 ? T.emerald : value >= 60 ? T.amber : T.rose;
    return (
      <div style={{ marginBottom:7 }}>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
          <span style={{ fontSize:11, color:T.muted }}>{label}</span>
          <span style={{ fontSize:11, color, fontWeight:700 }}>{value}</span>
        </div>
        <div style={{ background:T.border, borderRadius:4, height:4, overflow:"hidden" }}>
          <div style={{ width:`${value}%`, height:"100%", background:`linear-gradient(90deg,${color},${color}80)`, borderRadius:4, transition:"width 1s ease" }}/>
        </div>
      </div>
    );
  };

  const activeModeColor = SCORE_MODES.find(m => m.id === mode)?.color || T.accent;

  return (
    <div className="su" style={{ display:"flex", flexDirection:"column", gap:20 }}>
      <H icon="🎨" title="Creative Scoring" sub="Grade your ads before you spend — images, video thumbnails, copy, or all together" accent={T.rose}/>

      {/* Mode selector */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
        {SCORE_MODES.map(m => (
          <button key={m.id} onClick={()=>setMode(m.id)} style={{
            background: mode===m.id ? m.color+"20" : T.panel,
            border:`2px solid ${mode===m.id ? m.color : T.border}`,
            borderRadius:14, padding:"16px 14px", cursor:"pointer",
            textAlign:"left", fontFamily:"inherit", transition:"all .2s",
          }}>
            <div style={{ fontSize:22, marginBottom:8 }}>{m.icon}</div>
            <div style={{ fontSize:13, fontWeight:700, color: mode===m.id ? m.color : T.white, marginBottom:4 }}>{m.label}</div>
            <div style={{ fontSize:11, color:T.muted, lineHeight:1.4 }}>{m.desc}</div>
            {mode===m.id && <div style={{ marginTop:8 }}><Pill color={m.color} size="sm">Selected</Pill></div>}
          </button>
        ))}
      </div>

      {/* Config row */}
      <Card accent={activeModeColor}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:16 }}>
          <Sel label="Platform" value={platform} onChange={setPlatform}
            options={[{value:"facebook",label:"F Facebook"},{value:"instagram",label:"IG Instagram"},{value:"tiktok",label:"TK TikTok"}]}/>
          <Sel label="Ad Format" value={adFormat} onChange={setAdFormat}
            options={["feed","story","reel","carousel","collection"]}/>
          <Sel label="Campaign Goal" value={goal} onChange={setGoal}
            options={["Sales & Conversions","Lead Generation","Brand Awareness","Traffic","App Installs"]}/>
          <Field label="Product (optional)" value={product} onChange={setProduct} placeholder="Vitamin C serum…"/>
        </div>

        {/* Format spec tip */}
        {FORMAT_TIPS[platform]?.[adFormat] && (
          <div style={{ background:T.bg, borderRadius:8, padding:"8px 12px", fontSize:11, color:T.amber, marginBottom:16, display:"flex", alignItems:"center", gap:8 }}>
            <span>📐</span> <strong>Spec:</strong> {FORMAT_TIPS[platform][adFormat]}
          </div>
        )}

        {/* Upload area — shown for all modes except copy-only */}
        {mode !== "copy" && (
          <div style={{ marginBottom:16 }}>
            <div style={{ fontSize:11, color:T.muted, fontWeight:600, letterSpacing:".08em", textTransform:"uppercase", marginBottom:8 }}>
              {mode==="video" ? "Upload Video Thumbnails / Cover Frames" : "Upload Ad Images"}
            </div>
            <input ref={fileRef} type="file" accept="image/*,video/*" multiple onChange={handleFiles} style={{ display:"none" }}/>
            <button onClick={()=>fileRef.current.click()} style={{
              width:"100%", background:T.bg, border:`2px dashed ${activeModeColor}50`,
              borderRadius:12, padding:"18px", color:activeModeColor, fontSize:13,
              fontWeight:600, cursor:"pointer", fontFamily:"inherit",
              display:"flex", flexDirection:"column", alignItems:"center", gap:8,
            }}>
              <span style={{ fontSize:28 }}>{mode==="video" ? "🎬" : "📁"}</span>
              <span>{mode==="video" ? "Drop video thumbnails or cover frames (JPG/PNG)" : "Drop ad images here (JPG, PNG) — or click to browse"}</span>
              <span style={{ fontSize:11, color:T.muted }}>Multiple files supported · Max 5MB each</span>
            </button>

            {images.length > 0 && (
              <div style={{ display:"flex", gap:10, flexWrap:"wrap", marginTop:12 }}>
                {images.map((img,i) => (
                  <div key={i} style={{ position:"relative" }}>
                    <img src={img.dataUrl} alt={img.name} style={{ width:90, height:90, objectFit:"cover", borderRadius:10, border:`2px solid ${activeModeColor}60`, display:"block" }}/>
                    {img.isVideo && <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", fontSize:20 }}>▶</div>}
                    <button onClick={()=>removeImage(i)} style={{ position:"absolute", top:-6, right:-6, width:20, height:20, borderRadius:"50%", background:T.rose, border:"none", color:"#fff", fontSize:12, fontWeight:700, cursor:"pointer", lineHeight:"20px", textAlign:"center" }}>×</button>
                    <div style={{ fontSize:9, color:T.muted, textAlign:"center", marginTop:3, maxWidth:90, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{img.name}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Copy fields — shown for combined and copy modes */}
        {(mode==="combined" || mode==="copy") && (
          <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:16 }}>
            <Field label="Headline" value={headline} onChange={setHeadline} placeholder="e.g. Glow in 7 Days — Guaranteed"/>
            <Field label="Primary Ad Copy" value={copy} onChange={setCopy} placeholder="Paste your full ad body text here…" rows={4}/>
          </div>
        )}

        {/* Action buttons */}
        <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
          {mode === "combined" && (
            <Btn variant="primary" size="lg" onClick={runCombined} loading={combLoad || loading}
              disabled={!images.length && !copy.trim() && !headline.trim()}>
              {combLoad || loading ? "Scoring full ad unit…" : "🎯 Score Complete Ad Unit"}
            </Btn>
          )}
          {mode === "image" && (
            <Btn variant="fire" size="lg" onClick={runScoring} loading={loading} disabled={!images.length}>
              {loading ? "Scoring "+images.length+" image"+(images.length!==1?"s":"")+"…" : "🖼️ Score "+(images.length||0)+" Image"+(images.length!==1?"s":"")  }
            </Btn>
          )}
          {mode === "video" && (
            <Btn variant="primary" size="lg" onClick={runScoring} loading={loading} disabled={!images.length}
              style={{ background:`linear-gradient(135deg,${T.rose},#f43f5e)`, border:"none" }}>
              {loading ? "Scoring thumbnails…" : "▶ Score "+(images.length||0)+" Thumbnail"+(images.length!==1?"s":"")}
            </Btn>
          )}
          {mode === "copy" && (
            <Btn variant="fire" size="lg" onClick={scoreCopyOnly} loading={copyLoad}
              disabled={!copy.trim() && !headline.trim()}>
              {copyLoad ? "Scoring copy…" : "✍️ Score & Rewrite Copy"}
            </Btn>
          )}
        </div>
      </Card>

      {/* ── Image / Thumbnail results grid ── */}
      {results.length > 0 && (
        <div>
          <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, color:T.white, fontSize:15, marginBottom:14 }}>
            {mode==="video" ? "▶ Thumbnail Scores" : "🖼️ Image Scores"}
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:16 }}>
            {results.map((r,i) => (
              <Card key={i} accent={gradeColor(r.grade)} style={{ padding:"20px" }}>
                {/* Header */}
                <div style={{ display:"flex", gap:12, marginBottom:16, alignItems:"flex-start" }}>
                  <div style={{ position:"relative", flexShrink:0 }}>
                    <img src={r.dataUrl} alt="" style={{ width:80, height:80, objectFit:"cover", borderRadius:10, border:`2px solid ${gradeColor(r.grade)}60`, display:"block" }}/>
                    {r.isVideo && <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", fontSize:18 }}>▶</div>}
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:10, color:T.muted, marginBottom:4, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{r.name}</div>
                    <div style={{ display:"flex", alignItems:"baseline", gap:10, marginBottom:4 }}>
                      <span style={{ fontSize:44, fontWeight:900, color:gradeColor(r.grade), fontFamily:"'Syne',sans-serif", lineHeight:1 }}>{r.grade}</span>
                      <span style={{ fontSize:24, fontWeight:800, color:T.white, fontFamily:"'Syne',sans-serif" }}>{r.overall}/100</span>
                    </div>
                    <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                      {r.predicted_ctr && <Pill color={T.sky} size="sm">CTR {r.predicted_ctr}</Pill>}
                      {r.predicted_thumb_stop_rate && <Pill color={T.amber} size="sm">Stop {r.predicted_thumb_stop_rate}</Pill>}
                    </div>
                  </div>
                </div>

                {/* Score bars */}
                {Object.entries(r.scores || {}).map(([k,v]) => (
                  <ScoreBar key={k} label={k.replace(/_/g," ").replace(/\b\w/g,c=>c.toUpperCase())} value={v}/>
                ))}

                {/* Copy alignment score if present */}
                {r.copy_visual_alignment && (
                  <div style={{ marginTop:10, background:T.bg, borderRadius:8, padding:"8px 12px" }}>
                    <div style={{ fontSize:11, color:T.muted, marginBottom:4 }}>Copy–Visual Alignment</div>
                    <ScoreBar label="" value={r.copy_visual_alignment}/>
                  </div>
                )}

                {/* Wins */}
                <div style={{ marginTop:12, background:T.emeraldLo, borderRadius:8, padding:"10px 12px" }}>
                  <div style={{ fontSize:11, color:T.emerald, fontWeight:700, marginBottom:6 }}>✅ Working</div>
                  {(r.wins||[]).map((w,j) => <div key={j} style={{ fontSize:11, color:T.text, marginBottom:3 }}>• {w}</div>)}
                </div>

                {/* Critical fixes */}
                <div style={{ marginTop:8, background:T.roseLo, borderRadius:8, padding:"10px 12px" }}>
                  <div style={{ fontSize:11, color:T.rose, fontWeight:700, marginBottom:6 }}>🔧 Critical Fixes</div>
                  {(r.critical_fixes||[]).map((f,j) => <div key={j} style={{ fontSize:11, color:T.text, marginBottom:3 }}>• {f}</div>)}
                </div>

                {/* Quick wins */}
                {(r.quick_wins||[]).length > 0 && (
                  <div style={{ marginTop:8, background:T.amberLo, borderRadius:8, padding:"10px 12px" }}>
                    <div style={{ fontSize:11, color:T.amber, fontWeight:700, marginBottom:6 }}>⚡ Quick Wins (5 min fixes)</div>
                    {r.quick_wins.map((w,j) => <div key={j} style={{ fontSize:11, color:T.text, marginBottom:3 }}>• {w}</div>)}
                  </div>
                )}

                {/* A/B ideas */}
                {(r.ab_test_ideas||[]).length > 0 && (
                  <div style={{ marginTop:8 }}>
                    <div style={{ fontSize:11, color:T.accent, fontWeight:700, marginBottom:6 }}>🔬 A/B Test Ideas</div>
                    {r.ab_test_ideas.map((t,j) => <div key={j} style={{ fontSize:11, color:T.muted, marginBottom:3 }}>• {t}</div>)}
                  </div>
                )}

                {/* Compliance */}
                {r.platform_compliance && (
                  <div style={{ marginTop:10 }}>
                    {r.platform_compliance.passes
                      ? <Pill color={T.emerald} size="sm">✓ Platform Compliant</Pill>
                      : <div style={{ background:T.roseLo, borderRadius:8, padding:"8px 12px" }}>
                          <div style={{ fontSize:11, color:T.rose, fontWeight:700, marginBottom:4 }}>⚠️ Compliance Issues</div>
                          {(r.platform_compliance.issues||[]).map((iss,j)=><div key={j} style={{ fontSize:11, color:T.text }}>{iss}</div>)}
                        </div>
                    }
                  </div>
                )}

                {/* Verdict */}
                {r.verdict && (
                  <div style={{ marginTop:10, padding:"10px 12px", background:T.bg, borderRadius:8, fontSize:12, color:T.muted, fontStyle:"italic", borderLeft:`3px solid ${gradeColor(r.grade)}` }}>
                    "{r.verdict}"
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* ── Combined deep analysis output ── */}
      {(combOut || combLoad) && (
        <Card accent={T.accent}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
            <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, color:T.white, fontSize:16 }}>🎯 Full Ad Unit Analysis</div>
            <Pill color={T.accent}>Copy + Visual</Pill>
          </div>
          <AIBox text={combOut} loading={combLoad} accent={T.accent} ph="Analyzing complete ad unit…"/>
        </Card>
      )}

      {/* ── Copy-only output ── */}
      {(copyOut || copyLoad) && (
        <Card accent={T.amber}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
            <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, color:T.white, fontSize:16 }}>✍️ Copy Score & Rewrites</div>
            <Pill color={T.amber}>3 Variations</Pill>
          </div>
          <AIBox text={copyOut} loading={copyLoad} accent={T.amber} ph="Scoring and rewriting your copy…"/>
        </Card>
      )}

      {/* ── History panel ── */}
      {history.length > 0 && (
        <Card accent={T.dim} style={{ padding:"16px 20px" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
            <div style={{ fontWeight:700, color:T.white, fontSize:14 }}>📋 Scoring History ({history.length})</div>
            <button onClick={()=>setHistory([])} style={{ background:"none", border:"none", color:T.muted, fontSize:12, cursor:"pointer", fontFamily:"inherit" }}>Clear</button>
          </div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:10 }}>
            {history.map((h,i) => (
              <div key={i} style={{ background:T.bg, borderRadius:10, padding:"8px 12px", display:"flex", alignItems:"center", gap:10, border:`1px solid ${gradeColor(h.grade)}40` }}>
                <img src={h.dataUrl} alt="" style={{ width:36, height:36, objectFit:"cover", borderRadius:6 }}/>
                <div>
                  <div style={{ fontSize:12, color:T.white, fontWeight:700 }}>{h.grade} · {h.overall}/100</div>
                  <div style={{ fontSize:10, color:T.muted }}>{h.platform} {h.mode} · {h.ts}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

/* ── LANDING PAGE OPTIMIZER ──────────────────────────────────────────────────
   Enter URL or paste HTML → AI audits and gives CRO improvements
────────────────────────────────────────────────────────────────────────────── */
function LandingPageTab() {
  const [url,      setUrl]      = useState("");
  const [html,     setHtml]     = useState("");
  const [product,  setProduct]  = useState("");
  const [goal,     setGoal]     = useState("Sales");
  const [mode,     setMode]     = useState("audit");
  const [out,      setOut]      = useState("");
  const [loading,  setLoading]  = useState(false);
  const [selectedBrief, setSelectedBrief] = useState(null);

  const MODES = [
    {id:"audit",   label:"Full CRO Audit",     icon:"🔍"},
    {id:"copy",    label:"Copy Rewrite",        icon:"✍️"},
    {id:"speed",   label:"Speed & Tech Fixes",  icon:"⚡"},
    {id:"trust",   label:"Trust & Conversion",  icon:"🛡️"},
  ];

  const CHECKLIST = [
    {cat:"Above the Fold",  items:["Clear headline (benefit, not feature)","Subheadline explains the offer","Hero image shows product in use","Primary CTA visible without scrolling","Social proof count visible (reviews/customers)"]},
    {cat:"Trust Signals",   items:["Money-back guarantee displayed","Security badges (SSL, payment icons)","Real customer reviews with photos","Media mentions or certifications","Founder story or About section"]},
    {cat:"Conversion",      items:["Single clear call-to-action","Urgency/scarcity element","Price clearly displayed","Mobile-optimized layout","Page load time under 3 seconds"]},
    {cat:"Ad Alignment",    items:["Headline matches your ad copy","Same offer/discount as ad","Consistent visual style with ads","No distracting navigation menu","Thank you page set up for pixel"]},
  ];

  // Handle context selection
  const handleContextSelect = (brief) => {
    if (brief) {
      setProduct(brief.product);
      setSelectedBrief(brief);
      console.log("✅ Context loaded for landing page:", brief.product);
    } else {
      setSelectedBrief(null);
    }
  };

  const run = async () => {
    if (!product.trim()) return;
    setLoading(true); setOut("");
    
    // Get context if available
    const briefContext = selectedBrief ? extractContextForAI(selectedBrief) : '';
    const pageContext = url ? `URL: ${url}` : html ? `Page HTML/content:\n${html.slice(0,3000)}` : "No page provided — give general best practices";
    
    // Use optimized prompt with context
    const prompt = getLandingPagePrompt(product, url, html, goal, mode, briefContext);
    
    console.log("🏠 Generating landing page analysis with context:", !!briefContext);
    
    await streamClaude(prompt.system, prompt.user, setOut);
    setLoading(false);
  };

  return (
    <div className="su" style={{ display:"flex", flexDirection:"column", gap:20 }}>
      <H icon="🏠" title="Landing Page Optimizer" sub="AI-powered CRO audit, copy rewrites, and conversion fixes for your product page" accent={T.sky}/>

      {/* Context Selector */}
      <ContextSelector onSelect={handleContextSelect} />

      {/* Mode tabs */}
      <Card>
        <div style={{ display:"flex", gap:8, marginBottom:20, flexWrap:"wrap" }}>
          {MODES.map(m => (
            <button key={m.id} onClick={()=>setMode(m.id)} style={{ background:mode===m.id?T.sky+"20":T.surface, border:`1.5px solid ${mode===m.id?T.sky:T.border}`, borderRadius:10, padding:"9px 16px", cursor:"pointer", color:mode===m.id?T.sky:T.muted, fontSize:13, fontWeight:600, fontFamily:"inherit", display:"flex", alignItems:"center", gap:6 }}>
              {m.icon} {m.label}
            </button>
          ))}
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16, marginBottom:16 }}>
          <Field label="Product / Service" value={product} onChange={setProduct} placeholder="Organic vitamin C serum…"/>
          <Field label="Landing Page URL (optional)" value={url} onChange={setUrl} placeholder="https://yourstore.com/product"/>
          <Sel label="Page Goal" value={goal} onChange={setGoal} options={["Sales","Lead Generation","Free Trial","Book a Call","App Download"]}/>
        </div>
        <Field label="Or paste page content / key sections (optional)" value={html} onChange={setHtml} placeholder="Paste your headline, body copy, CTAs here…" rows={3}/>
        <div style={{ marginTop:16 }}>
          <Btn variant="primary" size="lg" onClick={run} loading={loading}>
            {loading ? "Analyzing…" : "🔍 Run "+(MODES.find(m=>m.id===mode)?.label||"")}
          </Btn>
        </div>
      </Card>

      {/* Checklist */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:14 }}>
        {CHECKLIST.map(section => (
          <Card key={section.cat} accent={T.sky} style={{ padding:"18px 20px" }}>
            <div style={{ fontWeight:700, color:T.white, fontSize:13, marginBottom:12 }}>{section.cat}</div>
            {section.items.map((item,i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:7 }}>
                <div style={{ width:16, height:16, borderRadius:4, border:`1.5px solid ${T.border}`, flexShrink:0, background:T.surface }}/>
                <span style={{ fontSize:12, color:T.muted }}>{item}</span>
              </div>
            ))}
          </Card>
        ))}
      </div>

      {(out || loading) && (
        <Card accent={T.sky}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
            <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, color:T.white, fontSize:16 }}>
              {MODES.find(m=>m.id===mode)?.icon} {MODES.find(m=>m.id===mode)?.label} Report
            </div>
            <Pill color={T.sky}>CRO Expert</Pill>
          </div>
          <AIBox text={out} loading={loading} accent={T.sky}/>
        </Card>
      )}
    </div>
  );
}

/* ── META AUTO-LAUNCH (WRITE API) ────────────────────────────────────────────
   When connected, lets you create real campaigns in Meta Ads Manager
────────────────────────────────────────────────────────────────────────────── */
function MetaWriteTab({ metaConn, onNavigate }) {
  const [product,   setProduct]   = useState("");
  const [budget,    setBudget]    = useState("50");
  const [objective, setObjective] = useState("OUTCOME_SALES");
  const [adCopy,    setAdCopy]    = useState("");
  const [headline,  setHeadline]  = useState("");
  const [link,      setLink]      = useState("");
  const [status,    setStatus]    = useState("");
  const [launching, setLaunching] = useState(false);
  const [genLoad,   setGenLoad]   = useState(false);
  const [genOut,    setGenOut]    = useState("");

  const generateCopy = async () => {
    if (!product.trim()) return;
    setGenLoad(true); setGenOut("");
    await streamClaude(
      `You are a Meta Ads copywriter. Generate concise, high-converting ad copy. Be specific and punchy.`,
      "Write Meta ad copy for: "+product+"\nObjective: "+objective.replace("OUTCOME_","")+"\n\nProvide:\nHEADLINE (40 chars max): ...\nPRIMARY TEXT (125 chars ideal): ...\nDESCRIPTION (30 chars): ...\nCTA: SHOP_NOW or LEARN_MORE or SIGN_UP\n\nThen write 2 more headline variations.",
      setGenOut
    );
    setGenLoad(false);
  };

  const launchCampaign = async () => {
    if (!metaConn) return;
    if (!headline.trim() || !adCopy.trim() || !link.trim()) {
      setStatus("⚠️ Please fill in Headline, Ad Copy, and Destination URL.");
      return;
    }
    setLaunching(true); setStatus("Creating campaign…");
    try {
      const acctId = metaConn.adAcct.replace("act_","");

      // Step 1: Create Campaign
      setStatus("Step 1/4 — Creating campaign…");
      const campRes = await fetch(`https://graph.facebook.com/v19.0/act_${acctId}/campaigns`, {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ name:`SalesAI — ${product} — ${new Date().toLocaleDateString()}`, objective, status:"PAUSED", special_ad_categories:[], access_token: metaConn.token })
      });
      const camp = await campRes.json();
      if (camp.error) throw new Error(camp.error.message);

      // Step 2: Create Ad Set
      setStatus("Step 2/4 — Creating ad set with targeting…");
      const adSetRes = await fetch(`https://graph.facebook.com/v19.0/act_${acctId}/adsets`, {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
          name:`SalesAI AdSet — ${product}`,
          campaign_id: camp.id,
          daily_budget: parseInt(budget) * 100,
          billing_event:"IMPRESSIONS",
          optimization_goal: objective === "OUTCOME_SALES" ? "OFFSITE_CONVERSIONS" : "REACH",
          targeting: { geo_locations:{ countries:["US"] }, age_min:22, age_max:55, publisher_platforms:["facebook","instagram"] },
          status:"PAUSED",
          access_token: metaConn.token
        })
      });
      const adSet = await adSetRes.json();
      if (adSet.error) throw new Error(adSet.error.message);

      // Step 3: Create Ad Creative
      setStatus("Step 3/4 — Building ad creative…");
      const creativeRes = await fetch(`https://graph.facebook.com/v19.0/act_${acctId}/adcreatives`, {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
          name:`SalesAI Creative — ${product}`,
          object_story_spec:{
            page_id: metaConn.pageId || "me",
            link_data:{ message: adCopy, link, name: headline, call_to_action:{ type:"SHOP_NOW", value:{ link } } }
          },
          access_token: metaConn.token
        })
      });
      const creative = await creativeRes.json();
      if (creative.error) throw new Error(creative.error.message);

      // Step 4: Create Ad
      setStatus("Step 4/4 — Finalizing ad…");
      const adRes = await fetch(`https://graph.facebook.com/v19.0/act_${acctId}/ads`, {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ name:`SalesAI Ad — ${product}`, adset_id: adSet.id, creative:{ creative_id: creative.id }, status:"PAUSED", access_token: metaConn.token })
      });
      const ad = await adRes.json();
      if (ad.error) throw new Error(ad.error.message);

      setStatus(`✅ Campaign created! Campaign ID: ${camp.id} · Ad Set ID: ${adSet.id} · Status: PAUSED (review in Ads Manager before activating)`);
    } catch(e) {
      setStatus(`❌ Error: ${e.message}`);
    }
    setLaunching(false);
  };

  if (!metaConn) {
    return (
      <div className="su" style={{ display:"flex", flexDirection:"column", gap:20 }}>
        <H icon="🚀" title="Auto-Launch Ads" sub="Create real Meta campaigns directly from this agent" accent={T.accent}/>
        <Card accent={T.amber} glow>
          <div style={{ textAlign:"center", padding:"30px 20px" }}>
            <div style={{ fontSize:48, marginBottom:16 }}>🔗</div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, color:T.white, fontSize:20, marginBottom:8 }}>Connect Meta Ads First</div>
            <div style={{ color:T.muted, fontSize:14, marginBottom:24, lineHeight:1.6 }}>
              To auto-launch campaigns you need to connect your Meta Ads account.<br/>It takes 2 minutes and is completely optional.
            </div>
            <Btn variant="primary" size="lg" onClick={()=>onNavigate("connect")}>🔗 Go to Integrations →</Btn>
          </div>
        </Card>
        {/* What this feature does */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 }}>
          {[
            {icon:"📋",title:"Campaign Created",desc:"Full campaign structure built with correct objective, bidding & targeting"},
            {icon:"🎯",title:"Ad Set with Targeting",desc:"US targeting, age ranges, both Facebook & Instagram placements"},
            {icon:"⏸️",title:"Created as PAUSED",desc:"Always created paused so you can review in Ads Manager before spending"},
          ].map(f=>(
            <Card key={f.title} accent={T.accent} style={{ padding:"18px 20px" }}>
              <div style={{ fontSize:28, marginBottom:10 }}>{f.icon}</div>
              <div style={{ fontWeight:700, color:T.white, fontSize:13, marginBottom:6 }}>{f.title}</div>
              <div style={{ fontSize:12, color:T.muted, lineHeight:1.5 }}>{f.desc}</div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="su" style={{ display:"flex", flexDirection:"column", gap:20 }}>
      <H icon="🚀" title="Auto-Launch Ads" sub="Create real Meta campaigns directly — always created PAUSED for your review first" accent={T.accent}/>

      <Card accent={T.emerald} style={{ padding:"14px 20px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:18 }}>✅</span>
          <div>
            <div style={{ fontWeight:700, color:T.white, fontSize:13 }}>Connected: {metaConn.accountName}</div>
            <div style={{ fontSize:11, color:T.muted }}>Ad Account: {metaConn.adAcct} · Campaigns created as PAUSED — always review before activating</div>
          </div>
        </div>
      </Card>

      {/* AI copy generator */}
      <Card accent={T.fire}>
        <div style={{ fontWeight:700, color:T.white, fontSize:14, marginBottom:6 }}>⚡ Generate Copy with AI First</div>
        <div style={{ fontSize:12, color:T.muted, marginBottom:14 }}>Let AI write your ad — then copy the output into the campaign form below</div>
        <div style={{ display:"flex", gap:12 }}>
          <input value={product} onChange={e=>setProduct(e.target.value)} placeholder="Describe your product…"
            style={{ flex:1, background:T.bg, border:`1px solid ${T.border}`, borderRadius:10, padding:"11px 14px", color:T.text, fontSize:13, fontFamily:"inherit", outline:"none" }}/>
          <Btn variant="fire" onClick={generateCopy} loading={genLoad}>Generate Copy →</Btn>
        </div>
        {(genOut || genLoad) && <div style={{ marginTop:14 }}><AIBox text={genOut} loading={genLoad} accent={T.fire}/></div>}
      </Card>

      {/* Campaign form */}
      <Card accent={T.accent}>
        <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, color:T.white, fontSize:15, marginBottom:20 }}>📋 Campaign Details</div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
          <Field label="Headline (40 chars max)" value={headline} onChange={setHeadline} placeholder="Glow in 7 Days — Guaranteed"/>
          <Field label="Destination URL" value={link} onChange={setLink} placeholder="https://yourstore.com/product"/>
        </div>
        <div style={{ marginBottom:16 }}>
          <Field label="Primary Ad Copy (125 chars ideal)" value={adCopy} onChange={setAdCopy} placeholder="Paste your ad copy here…" rows={3}/>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:20 }}>
          <Sel label="Campaign Objective" value={objective} onChange={setObjective} options={[
            {value:"OUTCOME_SALES",       label:"💰 Sales & Conversions"},
            {value:"OUTCOME_LEADS",       label:"📋 Lead Generation"},
            {value:"OUTCOME_AWARENESS",   label:"📣 Brand Awareness"},
            {value:"OUTCOME_TRAFFIC",     label:"🌐 Traffic"},
            {value:"OUTCOME_ENGAGEMENT",  label:"❤️ Engagement"},
          ]}/>
          <Field label="Daily Budget (USD $)" value={budget} onChange={setBudget} placeholder="50" type="number"/>
        </div>

        <div style={{ background:T.amber+"15", border:`1px solid ${T.amber}30`, borderRadius:10, padding:"12px 16px", marginBottom:20 }}>
          <div style={{ fontSize:12, color:T.amber, fontWeight:700, marginBottom:4 }}>⚠️ Important — Always Review Before Activating</div>
          <div style={{ fontSize:12, color:T.muted, lineHeight:1.6 }}>Campaigns are created with status <strong style={{color:T.white}}>PAUSED</strong>. You must go to Meta Ads Manager and manually activate. This protects you from accidental spend. Add your ad image/video inside Ads Manager after creation.</div>
        </div>

        <Btn variant="primary" size="lg" onClick={launchCampaign} loading={launching}>
          {launching ? status || "Creating…" : "🚀 Create Campaign in Meta Ads Manager"}
        </Btn>

        {status && !launching && (
          <div style={{ marginTop:16, background:status.startsWith("✅")?T.emeraldLo:status.startsWith("⚠️")?T.amberLo:T.roseLo, border:"1px solid "+(status.startsWith("✅")?T.emerald:status.startsWith("⚠️")?T.amber:T.rose)+"30", borderRadius:10, padding:"12px 16px", fontSize:13, color:status.startsWith("✅")?T.emerald:status.startsWith("⚠️")?T.amber:T.rose, lineHeight:1.6 }}>
            {status}
          </div>
        )}
      </Card>
    </div>
  );
}

/* ── ROI CALCULATOR ──────────────────────────────────────────────────────────
   Predict profit, breakeven, and 10x path before spending
────────────────────────────────────────────────────────────────────────────── */
function ROICalculatorTab() {
  const [price,    setPrice]    = useState("79");
  const [cogs,     setCogs]     = useState("18");
  const [budget,   setBudget]   = useState("1000");
  const [cpc,      setCpc]      = useState("0.85");
  const [cvr,      setCvr]      = useState("2.5");
  const [ltv,      setLtv]      = useState("3.2");
  const [out,      setOut]      = useState("");
  const [loading,  setLoading]  = useState(false);

  // Live calculations
  const p   = parseFloat(price)  || 0;
  const c   = parseFloat(cogs)   || 0;
  const b   = parseFloat(budget) || 0;
  const cpcV= parseFloat(cpc)    || 1;
  const cvrV= parseFloat(cvr)    || 1;
  const ltvM= parseFloat(ltv)    || 1;

  const margin       = p > 0 ? ((p - c) / p * 100).toFixed(1) : 0;
  const clicks       = Math.round(b / cpcV);
  const sales        = Math.round(clicks * (cvrV / 100));
  const revenue      = (sales * p).toFixed(0);
  const profit       = (sales * (p - c) - b).toFixed(0);
  const roas         = b > 0 ? (revenue / b).toFixed(1) : 0;
  const roasWithLTV  = b > 0 ? ((sales * p * ltvM) / b).toFixed(1) : 0;
  const breakEvenSales = p > c ? Math.ceil(b / (p - c)) : "∞";
  const breakEvenCVR   = clicks > 0 ? ((breakEvenSales / clicks) * 100).toFixed(2) : 0;
  const maxCPA         = (p - c).toFixed(2);
  const target10xROAS  = b > 0 ? Math.ceil(b * 10 / p) : 0;
  const need10xCVR     = clicks > 0 ? ((target10xROAS / clicks) * 100).toFixed(2) : 0;

  const profitColor = parseFloat(profit) >= 0 ? T.emerald : T.rose;
  const roasColor   = parseFloat(roas) >= 4 ? T.emerald : parseFloat(roas) >= 2 ? T.amber : T.rose;

  const getAIPath = async () => {
    setLoading(true); setOut("");
    await streamClaude(
      `You are a performance marketing ROI analyst and growth advisor. Give specific, numbered, data-driven advice.`,
      `Help me reach 10x ROAS with these numbers:\n\nProduct Price: $${price}\nCOGS: $${cogs}\nProfit Margin: ${margin}%\nMonthly Ad Budget: $${budget}\nCurrent CPC: $${cpc}\nCurrent CVR: ${cvr}%\nCustomer LTV multiplier: ${ltv}x\n\nCurrent ROAS: ${roas}x | Profit: $${profit}\nTo hit 10x ROAS I need ${target10xROAS} sales (CVR of ${need10xCVR}%)\n\n## 🎯 GAP ANALYSIS\nWhere am I vs 10x ROAS? What's the biggest lever?\n\n## ⚡ 10x ROAS ROADMAP (specific steps)\nRanked by impact. For each step: what to do, expected metric improvement, timeline\n\n## 💸 CPC REDUCTION TACTICS\nHow to get my CPC from $${cpc} to below $${(cpcV*0.6).toFixed(2)} (40% reduction target)\n\n## 🔁 CVR IMPROVEMENT PLAN\nHow to get from ${cvr}% to ${(cvrV*2).toFixed(1)}% CVR (2x target) — landing page, offer, trust signals\n\n## 💰 LTV MAXIMIZATION\nHow to increase customer LTV to improve effective ROAS — email flows, upsells, subscriptions\n\n## 📅 TIMELINE TO 10x\nRealistic month-by-month milestones`,
      setOut
    );
    setLoading(false);
  };

  const MetricBox = ({ label, value, sub, color, big }) => (
    <div style={{ background:T.bg, borderRadius:10, padding:"14px 16px", borderLeft:`3px solid ${color}` }}>
      <div style={{ fontSize:10, color:T.muted, fontWeight:600, textTransform:"uppercase", letterSpacing:".08em", marginBottom:6 }}>{label}</div>
      <div style={{ fontSize: big ? 28 : 22, fontWeight:800, color:T.white, fontFamily:"'Syne',sans-serif" }}>{value}</div>
      {sub && <div style={{ fontSize:11, color, fontWeight:600, marginTop:3 }}>{sub}</div>}
    </div>
  );

  return (
    <div className="su" style={{ display:"flex", flexDirection:"column", gap:20 }}>
      <H icon="🧮" title="ROI Calculator" sub="Know your numbers before you spend — and get a precise roadmap to 10x ROAS" accent={T.emerald}/>

      {/* Input form */}
      <Card>
        <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, color:T.white, fontSize:15, marginBottom:16 }}>Your Numbers</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16, marginBottom:8 }}>
          <Field label="Product Price ($)" value={price} onChange={setPrice} placeholder="79" type="number"/>
          <Field label="Cost of Goods (COGS $)" value={cogs} onChange={setCogs} placeholder="18" type="number"/>
          <Field label="Monthly Ad Budget ($)" value={budget} onChange={setBudget} placeholder="1000" type="number"/>
          <Field label="Avg CPC ($)" value={cpc} onChange={setCpc} placeholder="0.85" type="number"/>
          <Field label="Landing Page CVR (%)" value={cvr} onChange={setCvr} placeholder="2.5" type="number"/>
          <Field label="LTV Multiplier (x)" value={ltv} onChange={setLtv} placeholder="3.2" type="number"/>
        </div>
        <div style={{ fontSize:11, color:T.muted }}>LTV multiplier = how many times a customer buys on average (e.g. 3.2 = average customer buys 3.2 times)</div>
      </Card>

      {/* Live results */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
        <MetricBox label="Gross Margin" value={`${margin}%`} sub={"$"+(p-c).toFixed(2)+" per sale"} color={T.sky} big/>
        <MetricBox label="Projected ROAS" value={`${roas}x`} sub={`${roasWithLTV}x with LTV`} color={roasColor} big/>
        <MetricBox label="Projected Revenue" value={"$"+parseInt(revenue).toLocaleString()} sub={sales+" sales from "+clicks.toLocaleString()+" clicks"} color={T.amber} big/>
        <MetricBox label="Projected Profit" value={"$"+parseInt(profit).toLocaleString()} sub={parseFloat(profit)>=0?"After ad spend":"Losing money"} color={profitColor} big/>
      </div>

      {/* Breakeven + 10x targets */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:14 }}>
        <Card accent={T.amber}>
          <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, color:T.white, marginBottom:14 }}>🎯 Breakeven Analysis</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <MetricBox label="Max CPA to Break Even" value={`$${maxCPA}`} sub="Price minus COGS" color={T.amber}/>
            <MetricBox label="Sales Needed to Break Even" value={breakEvenSales} sub={`Needs ${breakEvenCVR}% CVR`} color={T.amber}/>
          </div>
          {parseFloat(cvr) < parseFloat(breakEvenCVR) && (
            <div style={{ marginTop:12, background:T.roseLo, border:`1px solid ${T.rose}30`, borderRadius:8, padding:"10px 12px", fontSize:12, color:T.rose }}>
              ⚠️ At {cvr}% CVR you're below breakeven ({breakEvenCVR}% needed). Fix your landing page first.
            </div>
          )}
        </Card>

        <Card accent={T.emerald} glow>
          <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, color:T.white, marginBottom:14 }}>🔥 Path to 10x ROAS</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <MetricBox label="Sales Needed for 10x" value={target10xROAS} sub={"$"+(target10xROAS*p).toLocaleString()+" revenue"} color={T.emerald}/>
            <MetricBox label="CVR Needed for 10x" value={`${need10xCVR}%`} sub={`You're at ${cvr}% now`} color={parseFloat(need10xCVR)<=parseFloat(cvr)*2?T.amber:T.rose}/>
          </div>
          <div style={{ marginTop:14 }}>
            <div style={{ background:T.bg, borderRadius:10, padding:"12px 14px" }}>
              <div style={{ fontSize:12, color:T.muted, marginBottom:8 }}>10x ROAS requires one of these:</div>
              {[
                "CPC: $"+cpcV.toFixed(2)+" → $"+(p*(cvrV/100)/10).toFixed(2)+" (lower by "+Math.round((1-(p*(cvrV/100)/10)/cpcV)*100)+"%)",
                "CVR: "+cvr+"% → "+need10xCVR+"% (improve by "+Math.round((parseFloat(need10xCVR)/cvrV-1)*100)+"%)",
                `Or a combination of both ← most realistic path`,
              ].map((t,i)=>(
                <div key={i} style={{ fontSize:12, color:i===2?T.emerald:T.text, marginBottom:5, fontWeight:i===2?700:400 }}>{'→ '}{t}</div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* AI roadmap */}
      <Card accent={T.emerald}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
          <div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, color:T.white, fontSize:15 }}>🗺️ AI Roadmap to 10x ROAS</div>
            <div style={{ fontSize:12, color:T.muted, marginTop:3 }}>Step-by-step plan based on your exact numbers</div>
          </div>
          <Btn variant="primary" onClick={getAIPath} loading={loading}>{loading?"Building roadmap…":"Get My 10x Roadmap →"}</Btn>
        </div>
        {(out || loading) && <AIBox text={out} loading={loading} accent={T.emerald} ph="Building your personalized 10x roadmap…"/>}
      </Card>
    </div>
  );
}

/* ── META CONNECTOR ─────────────────────────────────────────────────────────── */
// Shared context passed as props so any tab can show live data when connected
function IntegrationsTab({ metaConn, onConnect, onDisconnect }) {
  const [token,  setToken]  = useState("");
  const [adAcct, setAdAcct] = useState("");
  const [testing, setTesting] = useState(false);
  const [testMsg, setTestMsg] = useState("");
  const [liveData, setLiveData] = useState(null);
  const [loadingData, setLoadingData] = useState(false);

  // Simulate a Meta Graph API test call (real call needs server-side proxy for CORS)
  const testConnection = async () => {
    if (!token.trim() || !adAcct.trim()) {
      setTestMsg("⚠️ Please enter both Access Token and Ad Account ID.");
      return;
    }
    setTesting(true); setTestMsg(""); setLiveData(null);
    try {
      // Real Meta Graph API endpoint
      const acctId = adAcct.replace("act_","");
      const url = `https://graph.facebook.com/v19.0/act_${acctId}?fields=name,currency,account_status,amount_spent,balance&access_token=${token}`;
      const res = await fetch(url);
      const data = await res.json();
      if (data.error) {
        setTestMsg(`❌ Error: ${data.error.message}`);
      } else {
        setTestMsg("✅ Connection successful!");
        setLiveData(data);
      }
    } catch(e) {
      setTestMsg("❌ Could not reach Meta API. Check your token and try again.");
    }
    setTesting(false);
  };

  const handleConnect = () => {
    if (!liveData) { setTestMsg("⚠️ Please test the connection first."); return; }
    onConnect({ token, adAcct, accountName: liveData.name, currency: liveData.currency });
  };

  const fetchInsights = async () => {
    if (!metaConn) return;
    setLoadingData(true);
    try {
      const acctId = metaConn.adAcct.replace("act_","");
      const since  = new Date(Date.now() - 30*24*60*60*1000).toISOString().slice(0,10);
      const until  = new Date().toISOString().slice(0,10);
      const fields = "spend,impressions,clicks,ctr,cpc,cpm,actions,action_values,reach,frequency";
      const url = `https://graph.facebook.com/v19.0/act_${acctId}/insights?fields=${fields}&time_range={"since":"${since}","until":"${until}"}&access_token=${metaConn.token}`;
      const res  = await fetch(url);
      const data = await res.json();
      setLiveData(data);
    } catch(e) {
      setTestMsg("❌ Failed to fetch insights.");
    }
    setLoadingData(false);
  };

  const INTEGRATIONS = [
    { id:"meta",     name:"Meta Ads",         icon:"F",  color:"#1877f2", desc:"Facebook & Instagram Ads Manager — campaigns, audiences, insights",                    available:true  },
    { id:"instagram",name:"Instagram Ads",     icon:"IG", color:"#e1306c", desc:"Reels, Stories, Feed ads — connected via Meta Business Manager",                       available:true  },
    { id:"google",   name:"Google Ads",        icon:"G",  color:"#34a853", desc:"Search, Shopping, Display & YouTube campaigns",                                        available:false },
    { id:"tiktok",   name:"TikTok for Business",icon:"TK",color:"#ff0050",desc:"Spark Ads, TopView, In-Feed — TikTok Ads Manager API",                                 available:false },
    { id:"klaviyo",  name:"Klaviyo",           icon:"✉",  color:T.amber,   desc:"Email & SMS flows, revenue attribution, list segmentation",                            available:false },
    { id:"shopify",  name:"Shopify",           icon:"🛒", color:"#96bf48", desc:"Orders, products, customer data & revenue sync",                                       available:false },
    { id:"ga4",      name:"Google Analytics 4",icon:"📊", color:"#e37400", desc:"Site traffic, conversion events, audience intelligence",                               available:false },
  ];

  return (
    <div className="su" style={{display:"flex",flexDirection:"column",gap:20}}>
      <H icon="🔗" title="Platform Integrations" sub="Connect your ad accounts to pull live data directly into the agent" accent={T.accent}/>

      {/* Integration cards grid */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:14}}>
        {INTEGRATIONS.map(intg=>(
          <Card key={intg.id} accent={intg.available ? intg.color : T.dim} style={{padding:"18px 20px"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
              <div style={{display:"flex",alignItems:"center",gap:12}}>
                <div style={{width:38,height:38,borderRadius:10,background:intg.color+"22",border:`1px solid ${intg.color}40`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:800,color:intg.color}}>{intg.icon}</div>
                <div>
                  <div style={{fontWeight:700,color:T.white,fontSize:14}}>{intg.name}</div>
                  {intg.id==="meta" && metaConn
                    ? <div style={{fontSize:11,color:T.emerald,fontWeight:600,marginTop:2}}>● Connected — {metaConn.accountName}</div>
                    : <div style={{fontSize:11,color:intg.available?T.muted:T.dim,marginTop:2}}>{intg.available?"Available":"Coming soon"}</div>
                  }
                </div>
              </div>
              {intg.id==="meta"
                ? metaConn
                  ? <button onClick={onDisconnect} style={{background:T.roseLo,border:`1px solid ${T.rose}40`,borderRadius:8,padding:"6px 12px",color:T.rose,fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>Disconnect</button>
                  : <Pill color={T.amber}>Setup below ↓</Pill>
                : intg.available
                  ? <Pill color={intg.color}>Available</Pill>
                  : <Pill color={T.dim}>Soon</Pill>
              }
            </div>
            <div style={{fontSize:12,color:T.muted,lineHeight:1.5}}>{intg.desc}</div>
            {intg.id==="meta" && metaConn && (
              <div style={{marginTop:12,display:"flex",gap:8}}>
                <button onClick={fetchInsights} disabled={loadingData} style={{background:intg.color+"20",border:`1px solid ${intg.color}40`,borderRadius:8,padding:"7px 14px",color:intg.color,fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",gap:6}}>
                  {loadingData?<span style={{animation:"spin 1s linear infinite",display:"inline-block"}}>⟳</span>:"📥"} Pull Live Insights
                </button>
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Meta setup panel — always visible, collapses once connected */}
      <Card accent={metaConn ? T.emerald : T.accent} glow={!metaConn}>
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:20}}>
          <div style={{width:40,height:40,borderRadius:12,background:"#1877f220",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,border:"1px solid #1877f240"}}>F</div>
          <div>
            <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,color:T.white,fontSize:16}}>
              {metaConn ? "✅ Meta Ads — Connected" : "Connect Meta Ads (Optional)"}
            </div>
            <div style={{fontSize:12,color:T.muted,marginTop:3}}>
              {metaConn
                ? `Account: ${metaConn.accountName} · Currency: ${metaConn.currency} · Token stored in session only`
                : "Enter your credentials below — stored only in this browser session, never saved"}
            </div>
          </div>
        </div>

        {metaConn ? (
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
            {[
              {label:"Account Name",  value:metaConn.accountName},
              {label:"Ad Account ID", value:metaConn.adAcct},
              {label:"Currency",      value:metaConn.currency},
            ].map(r=>(
              <div key={r.label} style={{background:T.bg,borderRadius:10,padding:"12px 14px"}}>
                <div style={{fontSize:10,color:T.muted,fontWeight:600,textTransform:"uppercase",letterSpacing:".08em",marginBottom:6}}>{r.label}</div>
                <div style={{fontSize:14,fontWeight:600,color:T.white}}>{r.value}</div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {/* How to get token guide */}
            <div style={{background:T.bg,borderRadius:12,padding:"14px 16px",marginBottom:18,border:`1px solid ${T.border}`}}>
              <div style={{fontSize:12,color:T.amber,fontWeight:700,marginBottom:8}}>📋 How to get your Meta Access Token</div>
              {[
                "1. Go to developers.facebook.com → My Apps → Create App (if needed)",
                "2. Add 'Marketing API' product to your app",
                "3. Go to Tools → Graph API Explorer",
                "4. Select your app → Generate User Access Token",
                "5. Add permissions: ads_read, ads_management, read_insights",
                "6. Copy the token and your Ad Account ID from Business Manager (format: act_XXXXXXXXXX)",
              ].map(s=>(
                <div key={s} style={{fontSize:12,color:T.muted,marginBottom:4,lineHeight:1.5}}>{s}</div>
              ))}
            </div>

            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
              <Field label="Meta Access Token" value={token} onChange={setToken} placeholder="EAAxxxxxxxxxxxxxxxx…"/>
              <Field label="Ad Account ID" value={adAcct} onChange={setAdAcct} placeholder="act_123456789"/>
            </div>

            <div style={{display:"flex",gap:10,alignItems:"center"}}>
              <Btn variant="subtle" onClick={testConnection} loading={testing}>
                {testing?"Testing…":"🔌 Test Connection"}
              </Btn>
              <Btn variant="primary" onClick={handleConnect} disabled={!liveData}>
                ✅ Save & Connect
              </Btn>
              {testMsg && (
                <span style={{fontSize:13,color:testMsg.startsWith("✅")?T.emerald:testMsg.startsWith("⚠️")?T.amber:T.rose,fontWeight:600}}>{testMsg}</span>
              )}
            </div>
          </>
        )}

        {/* Live insights preview if fetched */}
        {liveData && liveData.data && (
          <div style={{marginTop:20}}>
            <div style={{fontSize:12,color:T.muted,fontWeight:700,marginBottom:12,textTransform:"uppercase",letterSpacing:".08em"}}>📊 Live 30-Day Insights</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
              {[
                {label:"Spend",       value:"$"+parseFloat(liveData.data[0]?.spend||0).toLocaleString(), color:T.fire},
                {label:"Impressions", value:parseInt(liveData.data[0]?.impressions||0).toLocaleString(),   color:T.sky},
                {label:"Clicks",      value:parseInt(liveData.data[0]?.clicks||0).toLocaleString(),        color:T.accent},
                {label:"CTR",         value:parseFloat(liveData.data[0]?.ctr||0).toFixed(2)+"%",         color:T.emerald},
                {label:"CPC",         value:"$"+parseFloat(liveData.data[0]?.cpc||0).toFixed(2),         color:T.amber},
                {label:"CPM",         value:"$"+parseFloat(liveData.data[0]?.cpm||0).toFixed(2),         color:T.rose},
                {label:"Reach",       value:parseInt(liveData.data[0]?.reach||0).toLocaleString(),         color:T.sky},
                {label:"Frequency",   value:parseFloat(liveData.data[0]?.frequency||0).toFixed(2),         color:T.muted},
              ].map(s=>(
                <div key={s.label} style={{background:T.bg,borderRadius:10,padding:"12px 14px",borderLeft:`3px solid ${s.color}`}}>
                  <div style={{fontSize:10,color:T.muted,fontWeight:600,textTransform:"uppercase",letterSpacing:".08em",marginBottom:4}}>{s.label}</div>
                  <div style={{fontSize:18,fontWeight:800,color:T.white,fontFamily:"'Syne',sans-serif"}}>{s.value}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Card>

      {/* Privacy note */}
      <div style={{background:T.surface,border:`1px solid ${T.border}`,borderRadius:12,padding:"14px 18px",display:"flex",gap:12,alignItems:"flex-start"}}>
        <span style={{fontSize:18,marginTop:1}}>🔒</span>
        <div>
          <div style={{fontSize:13,fontWeight:700,color:T.white,marginBottom:4}}>Your credentials are safe</div>
          <div style={{fontSize:12,color:T.muted,lineHeight:1.6}}>
            Your Access Token and Ad Account ID are stored <strong style={{color:T.text}}>only in your browser's memory</strong> for this session. They are never sent to any server other than Meta's own Graph API. Refreshing the page clears them. We recommend using a <strong style={{color:T.text}}>short-lived token</strong> (60 days) with read-only permissions for safety.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── ROOT ───────────────────────────────────────────────────────────────────── */
export default function App() {
  const [active,setActive]     = useState("command");
  const [metaConn,setMetaConn] = useState(null); // null = not connected

  const handleConnect    = (creds) => setMetaConn(creds);
  const handleDisconnect = ()      => setMetaConn(null);

  const PAGES={
    command:   <CommandCenter onNavigate={setActive}/>,
    strategy:  <StrategyTab/>,
    campaigns: <CampaignsTab/>,
    audience:  <AudienceTab/>,
    schedule:  <SchedulerTab/>,
    budget:    <BudgetTab/>,
    analytics: <AnalyticsTab metaConn={metaConn}/>,
    creative:  <CreativeScoringTab/>,
    landing:   <LandingPageTab/>,
    metawrite: <MetaWriteTab metaConn={metaConn} onNavigate={setActive}/>,
    roi:       <ROICalculatorTab/>,
    connect:   <IntegrationsTab metaConn={metaConn} onConnect={handleConnect} onDisconnect={handleDisconnect}/>,
  };

  return (
    <>
      <style>{GCSS}</style>
      <div style={{display:"flex",minHeight:"100vh",background:T.bg}}>

        {/* ── Sidebar ── */}
        <div style={{width:220,background:T.surface,borderRight:`1px solid ${T.border}`,display:"flex",flexDirection:"column",position:"fixed",top:0,bottom:0,left:0,zIndex:50}}>

          {/* Logo */}
          <div style={{padding:"22px 18px 18px",borderBottom:`1px solid ${T.border}`}}>
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <div style={{width:34,height:34,borderRadius:10,background:`linear-gradient(135deg,${T.accent},${T.accentHi})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>⚡</div>
              <div>
                <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,color:T.white,fontSize:14,lineHeight:1}}>SalesAI Agent</div>
                <div style={{fontSize:10,color:T.muted,marginTop:3}}>Powered by Kimi (via OpenRouter)</div>
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav style={{flex:1,padding:"10px 8px",display:"flex",flexDirection:"column",gap:3}}>
            {NAV.map(n=>(
              <button key={n.id} onClick={()=>setActive(n.id)} style={{
                background:active===n.id?T.accent+"20":"transparent",
                border:`1px solid ${active===n.id?T.accent+"40":"transparent"}`,
                borderRadius:10,padding:"10px 12px",cursor:"pointer",
                color:active===n.id?T.accentHi:T.muted,
                fontSize:13,fontWeight:600,fontFamily:"inherit",
                display:"flex",alignItems:"center",gap:10,textAlign:"left",transition:"all .15s",
              }}>
                <span style={{fontSize:16}}>{n.icon}</span>
                {n.label}
                {/* badge on Integrations when not connected */}
                {n.id==="connect" && !metaConn && (
                  <span style={{marginLeft:"auto",width:7,height:7,borderRadius:"50%",background:T.amber,flexShrink:0}}/>
                )}
                {n.id==="connect" && metaConn && (
                  <span style={{marginLeft:"auto",width:7,height:7,borderRadius:"50%",background:T.emerald,flexShrink:0}}/>
                )}
              </button>
            ))}
          </nav>

          {/* Connection status panel */}
          <div style={{padding:"14px 12px",borderTop:`1px solid ${T.border}`}}>
            <div style={{background:T.bg,borderRadius:10,padding:"12px 14px"}}>
              <div style={{fontSize:10,color:T.muted,fontWeight:600,marginBottom:8}}>INTEGRATIONS</div>

              {/* Meta row — dynamic */}
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                <span style={{fontSize:12,color:T.text}}>Meta Ads</span>
                {metaConn
                  ? <span style={{fontSize:10,color:T.emerald,fontWeight:600,display:"flex",alignItems:"center",gap:4}}>
                      <span className="pulse" style={{width:5,height:5,borderRadius:"50%",background:T.emerald,display:"inline-block"}}/>Live
                    </span>
                  : <span style={{fontSize:10,color:T.amber,fontWeight:600}}>Not connected</span>
                }
              </div>

              {/* Other platforms — static coming soon */}
              {[{l:"Google Ads"},{l:"TikTok Ads"},{l:"Klaviyo"}].map(x=>(
                <div key={x.l} style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                  <span style={{fontSize:12,color:T.muted}}>{x.l}</span>
                  <span style={{fontSize:10,color:T.dim,fontWeight:600}}>Soon</span>
                </div>
              ))}

              <button onClick={()=>setActive("connect")} style={{marginTop:10,fontSize:11,color:T.accent,fontWeight:600,cursor:"pointer",background:"none",border:"none",fontFamily:"inherit",padding:0}}>
                {metaConn?"⚙️ Manage connections":"+ Connect platforms"}
              </button>
            </div>
          </div>
        </div>

        {/* ── Main content ── */}
        <div style={{marginLeft:220,flex:1,padding:"28px 32px",maxWidth:"calc(100vw - 220px)",overflowX:"hidden"}}>

          {/* Top bar */}
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:26}}>
            <div>
              <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,color:T.white,fontSize:21}}>
                {NAV.find(n=>n.id===active)?.icon} {NAV.find(n=>n.id===active)?.label}
              </div>
              <div style={{fontSize:13,color:T.muted,marginTop:3}}>Physical · Digital/Courses · Beauty & Wellness · Services</div>
            </div>
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              {metaConn
                ? <Pill color={T.emerald}>● Meta Live: {metaConn.accountName}</Pill>
                : <button onClick={()=>setActive("connect")} style={{background:T.amber+"18",border:`1px solid ${T.amber}40`,borderRadius:99,padding:"4px 12px",color:T.amber,fontSize:11,fontWeight:600,cursor:"pointer",fontFamily:"inherit",letterSpacing:".04em"}}>
                    ⚡ Connect Meta Ads
                  </button>
              }
              <Pill color={T.accent}>AI Powered</Pill>
            </div>
          </div>

          <div key={active}>{PAGES[active]}</div>
        </div>
      </div>
    </>
  );
}
