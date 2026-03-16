import { useState, useEffect } from "react";
import Head from "next/head";
import Layout from "../components/Layout";
import DealGrid from "../components/DealGrid";

export default function BestDeals() {
  const [deals, setDeals]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/deals?sort=discount&limit=60")
      .then(r=>r.json())
      .then(d=>{ setDeals(d.deals||[]); setLoading(false); })
      .catch(()=>setLoading(false));
  }, []);

  const hot = deals.filter(d=>parseInt(d.discount)>=50);
  const good = deals.filter(d=>parseInt(d.discount)>=30 && parseInt(d.discount)<50);

  return (
    <Layout>
      <Head>
        <title>Best Deals — DealDrop</title>
        <meta name="description" content="Best Amazon deals sorted by highest discount. Up to 67% off on top products." />
      </Head>

      <div style={s.banner}>
        <h1 style={s.title}>🔥 Best Deals</h1>
        <p style={s.sub}>Sorted by highest discount — only the best makes this list</p>
        <div style={s.badges}>
          <span style={s.badge}>🔥 {hot.length} deals over 50% off</span>
          <span style={{...s.badge,background:"rgba(0,200,83,.1)",border:"1px solid rgba(0,200,83,.3)",color:"var(--green)"}}>✅ {good.length} deals 30–50% off</span>
        </div>
      </div>

      <div style={s.main}>
        {/* Fire deals section */}
        {hot.length > 0 && !loading && (
          <>
            <div style={s.sectionHead}>
              <h2 style={s.sectionTitle}>🔥🔥 Over 50% Off</h2>
              <span style={s.count}>{hot.length} deals</span>
            </div>
            <div style={s.grid}>
              {hot.map(d=>(
                <a key={d.asin} href={`/deal/${d.asin}`} style={s.hotCard}
                  onMouseEnter={e=>e.currentTarget.style.borderColor="var(--brand)"}
                  onMouseLeave={e=>e.currentTarget.style.borderColor="rgba(255,69,0,.3)"}>
                  {d.image && <img src={d.image} alt={d.title} style={s.hotImg} loading="lazy"/>}
                  <div style={s.hotBody}>
                    <p style={s.hotTitle}>{d.title.slice(0,65)}…</p>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <span style={s.hotPrice}>{d.price}</span>
                      <span style={s.hotDisc}>{d.discount}</span>
                    </div>
                    {d.couponCode && <code style={s.coupon}>{d.couponCode}</code>}
                  </div>
                </a>
              ))}
            </div>
            <div style={{marginBottom:32}}/>
          </>
        )}

        {loading ? (
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:14}}>
            {[...Array(8)].map((_,i)=><div key={i} style={{height:300,borderRadius:12,background:"linear-gradient(90deg,var(--surface2) 25%,var(--surface3) 50%,var(--surface2) 75%)",backgroundSize:"600px 100%",animation:"shimmer 1.5s infinite"}}/>)}
          </div>
        ) : (
          <>
            <div style={s.sectionHead}>
              <h2 style={s.sectionTitle}>🏷️ All Deals by Discount</h2>
            </div>
            <DealGrid deals={deals} />
          </>
        )}
      </div>
    </Layout>
  );
}

const s = {
  banner:{background:"linear-gradient(135deg,#1a0000 0%,#0D0D0D 60%)",borderBottom:"1px solid var(--border)",padding:"44px 20px 36px",textAlign:"center"},
  title:{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:"clamp(24px,5vw,44px)",letterSpacing:"-1px",marginBottom:8},
  sub:{color:"var(--text2)",fontSize:14,marginBottom:16},
  badges:{display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap"},
  badge:{background:"rgba(255,69,0,.1)",border:"1px solid rgba(255,69,0,.3)",color:"var(--brand)",padding:"5px 14px",borderRadius:999,fontSize:12,fontWeight:500},
  main:{maxWidth:1280,margin:"0 auto",padding:"28px 20px 60px"},
  sectionHead:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14},
  sectionTitle:{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:18},
  count:{fontSize:12,color:"var(--text3)"},
  grid:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:12,marginBottom:8},
  hotCard:{display:"flex",gap:12,background:"var(--surface2)",border:"1px solid rgba(255,69,0,.3)",borderRadius:12,overflow:"hidden",padding:12,transition:"border-color .2s",cursor:"pointer",animation:"fadein .3s ease both"},
  hotImg:{width:70,height:70,objectFit:"contain",background:"#fff",borderRadius:8,flexShrink:0},
  hotBody:{display:"flex",flexDirection:"column",gap:4,flex:1,minWidth:0},
  hotTitle:{fontSize:12,lineHeight:1.4,color:"var(--text)"},
  hotPrice:{fontFamily:"Syne,sans-serif",fontWeight:700,fontSize:15},
  hotDisc:{background:"var(--brand)",color:"#fff",fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:999},
  coupon:{background:"var(--surface3)",border:"1px dashed var(--brand)",color:"var(--brand)",padding:"1px 6px",borderRadius:4,fontSize:10,letterSpacing:1},
};
