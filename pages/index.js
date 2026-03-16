import { useState, useEffect, useCallback } from "react";
import Head from "next/head";
import Link from "next/link";
import Layout from "../components/Layout";
import DealGrid from "../components/DealGrid";

const TG = process.env.NEXT_PUBLIC_TG_CHANNEL || "https://t.me/yourchannel";

export default function Home() {
  const [deals, setDeals]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatedAt, setUpdatedAt] = useState(null);
  const [countdown, setCountdown] = useState(180);
  const [usingMock, setUsingMock] = useState(false);

  const load = useCallback(async () => {
    try {
      const r = await fetch("/api/deals?sort=newest&limit=60");
      const d = await r.json();
      setDeals(d.deals || []);
      setUpdatedAt(d.updatedAt);
      setUsingMock(d.usingMockData);
      setCountdown(180);
    } catch(_){} finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { const t = setInterval(load, 3*60*1000); return ()=>clearInterval(t); }, [load]);
  useEffect(() => { const t = setInterval(()=>setCountdown(c=>c>0?c-1:180),1000); return ()=>clearInterval(t); }, []);

  const mins = Math.floor(countdown/60);
  const secs = String(countdown%60).padStart(2,"0");

  return (
    <Layout>
      <Head>
        <title>DealDrop — New Amazon Coupons & Deals Today</title>
        <meta name="description" content="Fresh Amazon coupon codes and deals updated every 3 hours. Best discounts India & USA." />
      </Head>

      {/* Hero */}
      <div style={s.hero}>
        <div style={s.liveBadge}><span style={s.liveDot}/>LIVE DEALS</div>
        <h1 style={s.heroTitle}>New Coupons Every 3 Hours</h1>
        <p style={s.heroSub}>Amazon India & US — verified deals, zero expired codes</p>
        <div style={s.heroStats}>
          {[["🛍️",deals.length+"+","Live Now"],["⏱️",`${mins}:${secs}`,"Next Refresh"],["✅","0%","Expired"],["🏷️","67%","Max Off"]].map(([icon,val,label])=>(
            <div key={label} style={s.stat}>
              <span style={{fontSize:18}}>{icon}</span>
              <span style={s.statVal}>{val}</span>
              <span style={s.statLabel}>{label}</span>
            </div>
          ))}
        </div>
        <div style={s.heroCtas}>
          <a href={TG} target="_blank" rel="noreferrer" style={s.tgCta}><TgIcon/> Get Instant Alerts on Telegram</a>
          <Link href="/best-deals" style={s.secondaryCta}>🔥 See Best Deals</Link>
        </div>
      </div>

      {/* Mock data notice */}
      {usingMock && (
        <div style={s.notice}>
          ⚙️ <strong>Demo mode</strong> — showing sample deals. Add your Amazon API keys in Vercel to pull live deals.
        </div>
      )}

      {/* Deals */}
      <div style={s.main}>
        <div style={s.sectionHead}>
          <h2 style={s.sectionTitle}>🆕 New Coupons</h2>
          {updatedAt && <span style={s.updated}>Updated {new Date(updatedAt).toLocaleTimeString("en-IN",{timeZone:"Asia/Kolkata"})} IST</span>}
        </div>

        {loading ? <LoadingSkeleton/> : <DealGrid deals={deals} />}
      </div>
    </Layout>
  );
}

function LoadingSkeleton() {
  return (
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:14}}>
      {[...Array(12)].map((_,i)=>(
        <div key={i} style={{height:320,borderRadius:12,background:"linear-gradient(90deg,var(--surface2) 25%,var(--surface3) 50%,var(--surface2) 75%)",backgroundSize:"600px 100%",animation:"shimmer 1.5s infinite"}}/>
      ))}
    </div>
  );
}

function TgIcon(){return <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z"/></svg>;}

const s = {
  hero:{background:"linear-gradient(160deg,#1c0900 0%,#0D0D0D 55%)",borderBottom:"1px solid var(--border)",padding:"52px 20px 44px",textAlign:"center"},
  liveBadge:{display:"inline-flex",alignItems:"center",gap:6,background:"rgba(255,69,0,.1)",border:"1px solid var(--brand)",color:"var(--brand)",padding:"4px 13px",borderRadius:999,fontSize:11,fontWeight:700,letterSpacing:2,marginBottom:16},
  liveDot:{width:7,height:7,borderRadius:"50%",background:"var(--brand)",display:"inline-block",animation:"pulse 1.5s infinite"},
  heroTitle:{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:"clamp(26px,5vw,50px)",letterSpacing:"-1.5px",lineHeight:1.1,marginBottom:10},
  heroSub:{color:"var(--text2)",fontSize:15,maxWidth:480,margin:"0 auto 24px"},
  heroStats:{display:"flex",justifyContent:"center",gap:24,marginBottom:24,flexWrap:"wrap"},
  stat:{display:"flex",flexDirection:"column",alignItems:"center",gap:2},
  statVal:{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:22,color:"var(--brand)"},
  statLabel:{fontSize:10,color:"var(--text3)",textTransform:"uppercase",letterSpacing:1},
  heroCtas:{display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap"},
  tgCta:{display:"inline-flex",alignItems:"center",gap:7,background:"#229ED9",color:"#fff",padding:"11px 24px",borderRadius:999,fontWeight:600,fontSize:14},
  secondaryCta:{display:"inline-flex",alignItems:"center",gap:6,background:"var(--surface3)",border:"1px solid var(--border)",color:"var(--text)",padding:"11px 22px",borderRadius:999,fontSize:14},
  notice:{background:"rgba(255,165,0,.08)",border:"1px solid rgba(255,165,0,.3)",color:"#FFA500",padding:"10px 20px",textAlign:"center",fontSize:13},
  main:{maxWidth:1280,margin:"0 auto",padding:"28px 20px 60px"},
  sectionHead:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16,flexWrap:"wrap",gap:8},
  sectionTitle:{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:20},
  updated:{fontSize:12,color:"var(--text3)"},
};
