import Link from "next/link";
import Layout from "../components/Layout";

export default function NotFound() {
  return (
    <Layout>
      <div style={{textAlign:"center",padding:"100px 20px",color:"var(--text2)"}}>
        <div style={{fontSize:64,marginBottom:16}}>🔍</div>
        <h1 style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:32,color:"var(--text)",marginBottom:8}}>Page Not Found</h1>
        <p style={{marginBottom:24,color:"var(--text2)"}}>The deal or page you're looking for doesn't exist or has expired.</p>
        <Link href="/" style={{background:"var(--brand)",color:"#fff",padding:"10px 24px",borderRadius:999,fontSize:14,fontWeight:500}}>
          ← Back to Live Deals
        </Link>
      </div>
    </Layout>
  );
}
