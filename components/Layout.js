import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";

const TG = process.env.NEXT_PUBLIC_TG_CHANNEL || "https://t.me/yourchannel";

const NAV = [
  { href: "/",          label: "New Coupons",   icon: "🆕" },
  { href: "/best-deals",label: "Best Deals",    icon: "🔥" },
  { href: "/categories",label: "Categories",    icon: "📂" },
  { href: "/expired",   label: "Expired",       icon: "⏰" },
];

export default function Layout({ children }) {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header style={s.header}>
        <div style={s.headerInner}>
          <Link href="/" style={s.logo}>
            <span style={{fontSize:22}}>🔥</span>
            <span style={s.logoText}>DealDrop</span>
          </Link>

          {/* Desktop nav */}
          <nav style={s.nav}>
            {NAV.map(n => (
              <Link key={n.href} href={n.href}
                style={{...s.navLink, ...(router.pathname===n.href ? s.navActive : {})}}>
                {n.icon} {n.label}
              </Link>
            ))}
          </nav>

          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            <a href={TG} target="_blank" rel="noreferrer" style={s.tgBtn}>
              <TgIcon/> Join Telegram
            </a>
            <button style={s.burger} onClick={()=>setMobileOpen(o=>!o)}>
              <span style={s.burgerLine}/><span style={s.burgerLine}/><span style={s.burgerLine}/>
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div style={s.mobileNav}>
            {NAV.map(n => (
              <Link key={n.href} href={n.href}
                style={{...s.mobileNavLink,...(router.pathname===n.href?{color:"var(--brand)"}:{})}}
                onClick={()=>setMobileOpen(false)}>
                {n.icon} {n.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      <main>{children}</main>

      <footer style={s.footer}>
        <div style={s.footerInner}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
            <span style={{fontSize:18}}>🔥</span>
            <span style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:16}}>DealDrop</span>
          </div>
          <p style={{color:"var(--text3)",fontSize:12,maxWidth:600,margin:"0 auto 8px"}}>
            DealDrop is a participant in the Amazon Services LLC Associates Program and Amazon.in Associates Programme.
            We earn from qualifying purchases. Prices and availability are subject to change.
          </p>
          <div style={{display:"flex",gap:16,justifyContent:"center",fontSize:12,color:"var(--text3)"}}>
            {NAV.map(n=><Link key={n.href} href={n.href} style={{color:"var(--text3)"}}>{n.label}</Link>)}
          </div>
        </div>
      </footer>
    </>
  );
}

function TgIcon(){
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z"/></svg>;
}

const s = {
  header:{position:"sticky",top:0,zIndex:100,background:"rgba(13,13,13,0.95)",backdropFilter:"blur(14px)",borderBottom:"1px solid var(--border)"},
  headerInner:{maxWidth:1280,margin:"0 auto",padding:"0 20px",height:58,display:"flex",alignItems:"center",gap:16},
  logo:{display:"flex",alignItems:"center",gap:7,flexShrink:0},
  logoText:{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:19,letterSpacing:"-0.5px"},
  nav:{display:"flex",gap:4,flex:1,justifyContent:"center",flexWrap:"nowrap"},
  navLink:{padding:"6px 12px",borderRadius:999,fontSize:13,fontWeight:500,color:"var(--text2)",transition:"all .15s",whiteSpace:"nowrap"},
  navActive:{color:"var(--text)",background:"var(--surface3)"},
  tgBtn:{display:"flex",alignItems:"center",gap:5,background:"#229ED9",color:"#fff",padding:"7px 13px",borderRadius:999,fontSize:12,fontWeight:500,whiteSpace:"nowrap",flexShrink:0},
  burger:{display:"none",flexDirection:"column",gap:4,padding:4,["@media(max-width:640px)"]:{display:"flex"}},
  burgerLine:{width:20,height:2,background:"var(--text)",borderRadius:2,display:"block"},
  mobileNav:{background:"var(--surface2)",borderTop:"1px solid var(--border)",padding:"8px 20px",display:"flex",flexDirection:"column",gap:2,animation:"slidedown .15s ease"},
  mobileNavLink:{padding:"10px 12px",fontSize:14,borderRadius:8,color:"var(--text2)"},
  footer:{borderTop:"1px solid var(--border)",padding:"28px 20px",textAlign:"center",marginTop:40},
  footerInner:{maxWidth:800,margin:"0 auto"},
};
