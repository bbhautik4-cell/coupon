import Link from "next/link";

export default function DealCard({ deal, expired = false }) {
  const pct = parseInt(deal.discount);
  const isFire = pct >= 50;
  const isNew = !expired && Date.now() - deal.fetchedAt < 30 * 60 * 1000;

  return (
    <div style={{...s.card, ...(expired ? s.cardExpired : {}), position:"relative", animation:"fadein .3s ease both"}}
      onMouseEnter={e=>{ if(!expired){ e.currentTarget.style.borderColor="var(--brand)"; e.currentTarget.style.transform="translateY(-3px)"; }}}
      onMouseLeave={e=>{ e.currentTarget.style.borderColor="var(--border)"; e.currentTarget.style.transform="none"; }}>

      {/* Expired overlay */}
      {expired && (
        <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.55)",zIndex:3,borderRadius:"var(--radius)",display:"flex",alignItems:"center",justifyContent:"center"}}>
          <span style={{background:"var(--red)",color:"#fff",fontWeight:700,fontSize:13,padding:"6px 14px",borderRadius:999,letterSpacing:1}}>⏰ EXPIRED</span>
        </div>
      )}

      {/* Badges */}
      <div style={{position:"absolute",top:8,left:8,display:"flex",gap:4,zIndex:2}}>
        {isFire && !expired && <span style={s.badgeFire}>🔥 HOT</span>}
        {isNew  && <span style={s.badgeNew}>NEW</span>}
        {deal.couponCode && !expired && <span style={s.badgeCoupon}>🎟 COUPON</span>}
        <span style={{fontSize:14}}>{deal.market==="IN"?"🇮🇳":"🇺🇸"}</span>
      </div>

      {/* Image */}
      <div style={s.imgWrap}>
        {deal.image
          ? <img src={deal.image} alt={deal.title} style={s.img} loading="lazy" />
          : <div style={{fontSize:36}}>🛍️</div>}
      </div>

      {/* Body */}
      <div style={s.body}>
        <p style={s.title}>{deal.title.slice(0,78)}{deal.title.length>78?"…":""}</p>

        <div style={s.pricing}>
          <span style={s.price}>{deal.price}</span>
          {deal.originalPrice && <span style={s.original}>{deal.originalPrice}</span>}
          <span style={{...s.discBadge, ...(isFire&&!expired?{background:"var(--brand)",color:"#fff"}:{})}}>
            {deal.discount}
          </span>
        </div>

        {deal.couponCode && !expired && (
          <div style={s.couponRow}>
            <span style={s.couponLabel}>CODE:</span>
            <code style={s.couponCode}>{deal.couponCode}</code>
            <button style={s.copyBtn} onClick={()=>navigator.clipboard?.writeText(deal.couponCode)}>copy</button>
          </div>
        )}

        {expired ? (
          <div style={{...s.cta, background:"var(--surface4)", color:"var(--text3)", cursor:"default"}}>Deal Expired</div>
        ) : (
          <Link href={`/deal/${deal.asin}`} style={{display:"block"}}>
            <div style={s.cta}>View Deal →</div>
          </Link>
        )}
      </div>
    </div>
  );
}

const s = {
  card:{display:"flex",flexDirection:"column",background:"var(--surface2)",border:"1px solid var(--border)",borderRadius:"var(--radius)",overflow:"hidden",transition:"border-color .2s, transform .2s"},
  cardExpired:{opacity:0.7},
  imgWrap:{background:"#fff",height:165,display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",flexShrink:0},
  img:{maxWidth:"88%",maxHeight:"88%",objectFit:"contain"},
  body:{padding:"11px 12px 12px",display:"flex",flexDirection:"column",gap:6,flex:1},
  title:{fontSize:12,lineHeight:1.5,color:"var(--text)",flex:1},
  pricing:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},
  price:{fontFamily:"Syne,sans-serif",fontWeight:700,fontSize:16},
  original:{color:"var(--text3)",fontSize:11,textDecoration:"line-through"},
  discBadge:{fontSize:10,fontWeight:700,padding:"2px 6px",borderRadius:999,background:"rgba(0,200,83,.13)",color:"var(--green)"},
  couponRow:{display:"flex",alignItems:"center",gap:5},
  couponLabel:{fontSize:9,color:"var(--text3)",fontWeight:700,letterSpacing:1},
  couponCode:{background:"var(--surface3)",border:"1px dashed var(--brand)",color:"var(--brand)",padding:"2px 6px",borderRadius:4,fontSize:11,letterSpacing:1},
  copyBtn:{fontSize:9,color:"var(--text3)",background:"var(--surface4)",border:"1px solid var(--border)",borderRadius:4,padding:"1px 5px",cursor:"pointer"},
  cta:{marginTop:"auto",padding:"8px",textAlign:"center",background:"var(--brand)",color:"#fff",borderRadius:8,fontWeight:500,fontSize:12,transition:"opacity .2s"},
  badgeFire:{background:"var(--brand)",color:"#fff",fontSize:9,fontWeight:700,padding:"2px 6px",borderRadius:999},
  badgeNew:{background:"var(--green)",color:"#000",fontSize:9,fontWeight:700,padding:"2px 6px",borderRadius:999},
  badgeCoupon:{background:"rgba(255,215,0,.15)",color:"var(--gold)",fontSize:9,fontWeight:700,padding:"2px 6px",borderRadius:999},
};
