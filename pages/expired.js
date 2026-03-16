import { useState, useEffect } from "react";
import Head from "next/head";
import Layout from "../components/Layout";
import DealCard from "../components/DealCard";

export default function Expired() {
  const [deals, setDeals]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/expired")
      .then(r=>r.json())
      .then(d=>{setDeals(d.deals||[]);setLoading(false);})
      .catch(()=>setLoading(false));
  }, []);

  return (
    <Layout>
      <Head>
        <title>Expired Coupons — DealDrop</title>
        <meta name="description" content="Recently expired Amazon coupon codes. See what deals just ended." />
      </Head>

      <div style={s.banner}>
        <h1 style={s.title}>⏰ Expired Coupons</h1>
        <p style={s.sub}>These deals have expired — join our Telegram to never miss a live deal!</p>
        <a href={process.env.NEXT_PUBLIC_TG_CHANNEL||"https://t.me/yourchannel"} target="_blank" rel="noreferrer" style={s.tgBtn}>
          📲 Get Live Alerts on Telegram
        </a>
      </div>

      <div style={s.main}>
        <div style={s.notice}>
          ⚠️ The coupons below have <strong>expired</strong>. They are shown for reference only. Click "New Coupons" in the nav to see active deals.
        </div>

        {loading ? (
          <div style={s.grid}>
            {[...Array(6)].map((_,i)=><div key={i} style={{height:300,borderRadius:12,background:"linear-gradient(90deg,var(--surface2) 25%,var(--surface3) 50%,var(--surface2) 75%)",backgroundSize:"600px 100%",animation:"shimmer 1.5s infinite"}}/>)}
          </div>
        ) : deals.length === 0 ? (
          <div style={s.empty}>
            <div style={{fontSize:44}}>✅</div>
            <p>No expired coupons — all current deals are still active!</p>
          </div>
        ) : (
          <>
            <div style={s.sectionHead}>
              <h2 style={s.sectionTitle}>Recently Expired ({deals.length})</h2>
            </div>
            <div style={s.grid}>
              {deals.map(d=><DealCard key={d.asin} deal={d} expired={true}/>)}
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}

const s = {
  banner:{background:"linear-gradient(160deg,#1a0808 0%,#0D0D0D 55%)",borderBottom:"1px solid var(--border)",padding:"44px 20px 36px",textAlign:"center"},
  title:{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:"clamp(24px,5vw,44px)",letterSpacing:"-1px",marginBottom:8},
  sub:{color:"var(--text2)",fontSize:14,marginBottom:14},
  tgBtn:{display:"inline-flex",alignItems:"center",gap:6,background:"#229ED9",color:"#fff",padding:"9px 20px",borderRadius:999,fontSize:13,fontWeight:500},
  main:{maxWidth:1280,margin:"0 auto",padding:"28px 20px 60px"},
  notice:{background:"rgba(255,68,68,.07)",border:"1px solid rgba(255,68,68,.2)",color:"#ff8888",padding:"10px 16px",borderRadius:10,fontSize:13,marginBottom:20},
  sectionHead:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14},
  sectionTitle:{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:18},
  grid:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:14},
  empty:{textAlign:"center",padding:"60px 20px",color:"var(--text2)",display:"flex",flexDirection:"column",alignItems:"center",gap:12},
};
