import { useState, useEffect } from "react";
import Head from "next/head";
import Layout from "../components/Layout";
import DealGrid from "../components/DealGrid";
import { CATEGORIES } from "../lib/data";

export default function Categories() {
  const [deals, setDeals]       = useState([]);
  const [active, setActive]     = useState("all");
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    fetch("/api/deals?limit=60")
      .then(r=>r.json())
      .then(d=>{setDeals(d.deals||[]);setLoading(false);})
      .catch(()=>setLoading(false));
  }, []);

  const catCounts = CATEGORIES.reduce((acc,c)=>{
    acc[c.slug] = c.slug==="all" ? deals.length : deals.filter(d=>d.category===c.slug).length;
    return acc;
  },{});

  const filtered = active==="all" ? deals : deals.filter(d=>d.category===active);

  return (
    <Layout>
      <Head>
        <title>Browse Categories — DealDrop</title>
        <meta name="description" content="Browse Amazon deals by category — Electronics, Fashion, Home, Beauty and more." />
      </Head>

      <div style={s.banner}>
        <h1 style={s.title}>📂 Browse Categories</h1>
        <p style={s.sub}>Find deals in your favourite category</p>
      </div>

      <div style={s.main}>
        {/* Category grid */}
        <div style={s.catGrid}>
          {CATEGORIES.map(c=>(
            <button key={c.slug}
              style={{...s.catCard,...(active===c.slug?s.catActive:{})}}
              onClick={()=>setActive(c.slug)}>
              <span style={{fontSize:28}}>{c.icon}</span>
              <span style={s.catLabel}>{c.label}</span>
              <span style={s.catCount}>{catCounts[c.slug]||0} deals</span>
            </button>
          ))}
        </div>

        {/* Active category deals */}
        <div style={s.dealsSection}>
          <div style={s.sectionHead}>
            <h2 style={s.sectionTitle}>
              {CATEGORIES.find(c=>c.slug===active)?.icon} {CATEGORIES.find(c=>c.slug===active)?.label}
            </h2>
            <span style={s.count}>{filtered.length} deals</span>
          </div>

          {loading ? (
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:14}}>
              {[...Array(8)].map((_,i)=><div key={i} style={{height:300,borderRadius:12,background:"linear-gradient(90deg,var(--surface2) 25%,var(--surface3) 50%,var(--surface2) 75%)",backgroundSize:"600px 100%",animation:"shimmer 1.5s infinite"}}/>)}
            </div>
          ) : filtered.length === 0 ? (
            <div style={s.empty}>
              <div style={{fontSize:44}}>{CATEGORIES.find(c=>c.slug===active)?.icon}</div>
              <p>No deals in this category right now. Check back soon!</p>
            </div>
          ) : (
            <DealGrid deals={filtered} showFilters={false} />
          )}
        </div>
      </div>
    </Layout>
  );
}

const s = {
  banner:{background:"linear-gradient(160deg,#001a0d 0%,#0D0D0D 55%)",borderBottom:"1px solid var(--border)",padding:"44px 20px 36px",textAlign:"center"},
  title:{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:"clamp(24px,5vw,44px)",letterSpacing:"-1px",marginBottom:8},
  sub:{color:"var(--text2)",fontSize:14},
  main:{maxWidth:1280,margin:"0 auto",padding:"28px 20px 60px"},
  catGrid:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))",gap:10,marginBottom:32},
  catCard:{display:"flex",flexDirection:"column",alignItems:"center",gap:5,background:"var(--surface2)",border:"1px solid var(--border)",borderRadius:12,padding:"16px 8px",cursor:"pointer",transition:"all .15s"},
  catActive:{border:"1px solid var(--brand)",background:"rgba(255,69,0,.07)"},
  catLabel:{fontSize:12,fontWeight:500,color:"var(--text)",textAlign:"center"},
  catCount:{fontSize:10,color:"var(--text3)"},
  dealsSection:{},
  sectionHead:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14},
  sectionTitle:{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:18},
  count:{fontSize:12,color:"var(--text3)"},
  empty:{textAlign:"center",padding:"60px 20px",color:"var(--text2)",display:"flex",flexDirection:"column",alignItems:"center",gap:12},
};
