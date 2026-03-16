import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import Layout from "../../components/Layout";

export default function DealPage() {
  const router = useRouter();
  const { asin } = router.query;
  const [deal, setDeal]     = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [claimed, setClaimed] = useState(false);
  const [copied, setCopied]   = useState(false);

  useEffect(() => {
    if (!asin) return;
    fetch("/api/deals?limit=60")
      .then(r=>r.json())
      .then(d=>{
        const found = (d.deals||[]).find(x=>x.asin===asin);
        setDeal(found||null);
        setRelated((d.deals||[]).filter(x=>x.asin!==asin && x.category===(found?.category||"")).slice(0,4));
        setLoading(false);
      })
      .catch(()=>setLoading(false));
  }, [asin]);

  const handleClaim = () => {
    if (deal?.couponCode) {
      navigator.clipboard?.writeText(deal.couponCode);
      setCopied(true);
      setTimeout(()=>setCopied(false), 2000);
    }
    setClaimed(true);
    setTimeout(()=> window.open(deal?.url,"_blank"), 300);
  };

  if (loading) return (
    <Layout>
      <div style={{maxWidth:900,margin:"60px auto",padding:"0 20px",display:"flex",gap:32,flexWrap:"wrap"}}>
        {[180,1].map((_,i)=><div key={i} style={{flex:i===0?"0 0 300px":1,height:320,borderRadius:12,background:"linear-gradient(90deg,var(--surface2) 25%,var(--surface3) 50%,var(--surface2) 75%)",backgroundSize:"600px 100%",animation:"shimmer 1.5s infinite"}}/>)}
      </div>
    </Layout>
  );

  if (!deal) return (
    <Layout>
      <div style={{textAlign:"center",padding:"80px 20px",color:"var(--text2)"}}>
        <div style={{fontSize:44,marginBottom:12}}>🔍</div>
        <p style={{marginBottom:16}}>Deal not found or has expired.</p>
        <Link href="/" style={{background:"var(--brand)",color:"#fff",padding:"9px 20px",borderRadius:999,fontSize:13}}>← Back to Deals</Link>
      </div>
    </Layout>
  );

  const pct = parseInt(deal.discount);
  const savings = deal.originalPrice && deal.price
    ? (parseFloat(deal.originalPrice.replace(/[₹$,]/g,"")) - parseFloat(deal.price.replace(/[₹$,]/g,""))).toFixed(0)
    : null;

  return (
    <Layout>
      <Head>
        <title>{deal.title.slice(0,60)} — DealDrop</title>
        <meta name="description" content={`${deal.discount} off — ${deal.title.slice(0,100)}`} />
      </Head>

      {/* Breadcrumb */}
      <div style={s.breadcrumb}>
        <Link href="/" style={{color:"var(--text3)"}}>Home</Link>
        <span style={{color:"var(--text3)"}}>›</span>
        <Link href="/categories" style={{color:"var(--text3)"}}>Categories</Link>
        <span style={{color:"var(--text3)"}}>›</span>
        <span style={{color:"var(--text2)"}}>{deal.title.slice(0,40)}…</span>
      </div>

      <div style={s.main}>
        <div style={s.productWrap}>
          {/* Left: Image */}
          <div style={s.imgSection}>
            <div style={s.imgWrap}>
              {deal.image
                ? <img src={deal.image} alt={deal.title} style={s.img}/>
                : <div style={{fontSize:60}}>🛍️</div>}
            </div>
            <div style={s.imgBadges}>
              {pct>=50 && <span style={s.badgeFire}>🔥 HOT DEAL</span>}
              <span style={s.badgeDisc}>{deal.discount}</span>
              <span style={{fontSize:18}}>{deal.market==="IN"?"🇮🇳 India":"🇺🇸 US"}</span>
            </div>
          </div>

          {/* Right: Details */}
          <div style={s.details}>
            <h1 style={s.productTitle}>{deal.title}</h1>

            {/* Price block */}
            <div style={s.priceBlock}>
              <span style={s.price}>{deal.price}</span>
              {deal.originalPrice && <span style={s.originalPrice}>{deal.originalPrice}</span>}
              <span style={s.discBadge}>{deal.discount}</span>
            </div>

            {savings && (
              <div style={s.savingsRow}>
                💰 You save <strong>{deal.market==="IN"?"₹":"$"}{savings}</strong> on this deal
              </div>
            )}

            {/* Coupon code */}
            {deal.couponCode && (
              <div style={s.couponBox}>
                <div style={s.couponTop}>
                  <span style={{fontSize:12,color:"var(--text2)",fontWeight:500}}>🎟️ COUPON CODE</span>
                  <span style={{fontSize:11,color:"var(--green)"}}>Apply at checkout</span>
                </div>
                <div style={s.couponRow}>
                  <code style={s.couponCode}>{deal.couponCode}</code>
                  <button style={{...s.copyCodeBtn,...(copied?s.copyCodeBtnSuccess:{})}}
                    onClick={()=>{navigator.clipboard?.writeText(deal.couponCode);setCopied(true);setTimeout(()=>setCopied(false),2000)}}>
                    {copied?"✓ Copied!":"Copy Code"}
                  </button>
                </div>
              </div>
            )}

            {/* Claim CTA */}
            {!claimed ? (
              <button style={s.claimBtn} onClick={handleClaim}>
                🛒 Claim This Deal on Amazon →
              </button>
            ) : (
              <div style={s.claimedBox}>
                <div style={s.claimedIcon}>✓</div>
                <div>
                  <div style={{fontWeight:600,fontSize:14}}>Redirecting to Amazon…</div>
                  <div style={{fontSize:12,color:"var(--text2)",marginTop:3}}>
                    {deal.couponCode ? `Apply code ${deal.couponCode} at checkout` : "Add to cart and complete purchase"}
                  </div>
                </div>
              </div>
            )}

            <a href={deal.url} target="_blank" rel="noreferrer sponsored" style={s.amazonLink}>
              View on Amazon ↗
            </a>

            {/* Info boxes */}
            <div style={s.infoGrid}>
              <div style={s.infoBox}><span style={s.infoIcon}>⏰</span><div><div style={s.infoLabel}>Expires</div><div style={s.infoVal}>~3 hours</div></div></div>
              <div style={s.infoBox}><span style={s.infoIcon}>✅</span><div><div style={s.infoLabel}>Status</div><div style={{...s.infoVal,color:"var(--green)"}}>Active</div></div></div>
              <div style={s.infoBox}><span style={s.infoIcon}>🏪</span><div><div style={s.infoLabel}>Seller</div><div style={s.infoVal}>Amazon</div></div></div>
              <div style={s.infoBox}><span style={s.infoIcon}>🔄</span><div><div style={s.infoLabel}>Updated</div><div style={s.infoVal}>{new Date(deal.fetchedAt).toLocaleTimeString("en-IN",{timeZone:"Asia/Kolkata"})}</div></div></div>
            </div>
          </div>
        </div>

        {/* Related deals */}
        {related.length > 0 && (
          <div style={{marginTop:40}}>
            <h2 style={s.relatedTitle}>🔗 Related Deals</h2>
            <div style={s.relatedGrid}>
              {related.map(d=>(
                <Link key={d.asin} href={`/deal/${d.asin}`} style={s.relatedCard}>
                  {d.image && <img src={d.image} alt={d.title} style={{width:60,height:60,objectFit:"contain",background:"#fff",borderRadius:8,flexShrink:0}}/>}
                  <div style={{flex:1,minWidth:0}}>
                    <p style={{fontSize:12,lineHeight:1.4,color:"var(--text)",marginBottom:4}}>{d.title.slice(0,60)}…</p>
                    <div style={{display:"flex",gap:6,alignItems:"center"}}>
                      <span style={{fontFamily:"Syne,sans-serif",fontWeight:700,fontSize:14}}>{d.price}</span>
                      <span style={{background:"var(--brand)",color:"#fff",fontSize:10,fontWeight:700,padding:"1px 6px",borderRadius:999}}>{d.discount}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

const s = {
  breadcrumb:{maxWidth:1280,margin:"0 auto",padding:"12px 20px",display:"flex",gap:8,fontSize:12,alignItems:"center"},
  main:{maxWidth:1280,margin:"0 auto",padding:"0 20px 60px"},
  productWrap:{display:"flex",gap:32,flexWrap:"wrap",marginBottom:32},
  imgSection:{flex:"0 0 300px",display:"flex",flexDirection:"column",gap:12},
  imgWrap:{background:"#fff",borderRadius:12,height:300,display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",border:"1px solid var(--border)"},
  img:{maxWidth:"88%",maxHeight:"88%",objectFit:"contain"},
  imgBadges:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},
  badgeFire:{background:"var(--brand)",color:"#fff",fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:999},
  badgeDisc:{background:"rgba(0,200,83,.12)",color:"var(--green)",fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:999},
  details:{flex:1,minWidth:280},
  productTitle:{fontFamily:"Syne,sans-serif",fontWeight:700,fontSize:"clamp(16px,2.5vw,22px)",lineHeight:1.3,marginBottom:16,color:"var(--text)"},
  priceBlock:{display:"flex",alignItems:"center",gap:12,marginBottom:10,flexWrap:"wrap"},
  price:{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:32,color:"var(--text)"},
  originalPrice:{fontSize:16,color:"var(--text3)",textDecoration:"line-through"},
  discBadge:{background:"var(--brand)",color:"#fff",fontWeight:700,fontSize:14,padding:"4px 12px",borderRadius:999},
  savingsRow:{fontSize:13,color:"var(--green)",marginBottom:16,background:"rgba(0,200,83,.07)",padding:"8px 12px",borderRadius:8,display:"inline-block"},
  couponBox:{background:"var(--surface3)",border:"1px dashed var(--brand)",borderRadius:10,padding:"12px 14px",marginBottom:16},
  couponTop:{display:"flex",justifyContent:"space-between",marginBottom:8},
  couponRow:{display:"flex",gap:8,alignItems:"center"},
  couponCode:{fontFamily:"monospace",fontSize:18,letterSpacing:3,color:"var(--brand)",fontWeight:700},
  copyCodeBtn:{background:"var(--brand)",color:"#fff",padding:"7px 14px",borderRadius:8,fontSize:12,fontWeight:600,cursor:"pointer",border:"none",transition:"all .15s"},
  copyCodeBtnSuccess:{background:"var(--green)"},
  claimBtn:{width:"100%",padding:"14px",background:"var(--brand)",color:"#fff",borderRadius:10,fontSize:15,fontWeight:700,cursor:"pointer",marginBottom:10,transition:"opacity .2s",border:"none"},
  claimedBox:{display:"flex",gap:12,alignItems:"center",background:"rgba(0,200,83,.08)",border:"1px solid rgba(0,200,83,.3)",borderRadius:10,padding:"12px 14px",marginBottom:10},
  claimedIcon:{width:32,height:32,borderRadius:"50%",background:"var(--green)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:16,flexShrink:0},
  amazonLink:{display:"block",textAlign:"center",padding:"10px",background:"var(--surface3)",border:"1px solid var(--border)",borderRadius:10,fontSize:13,color:"var(--text2)",marginBottom:16},
  infoGrid:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8},
  infoBox:{display:"flex",gap:10,alignItems:"center",background:"var(--surface3)",borderRadius:8,padding:"10px 12px"},
  infoIcon:{fontSize:18},
  infoLabel:{fontSize:10,color:"var(--text3)",textTransform:"uppercase",letterSpacing:.5},
  infoVal:{fontSize:13,fontWeight:500,color:"var(--text)"},
  relatedTitle:{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:18,marginBottom:12},
  relatedGrid:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:10},
  relatedCard:{display:"flex",gap:10,background:"var(--surface2)",border:"1px solid var(--border)",borderRadius:10,padding:"10px",transition:"border-color .2s",cursor:"pointer"},
};
