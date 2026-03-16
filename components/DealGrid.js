import { useState } from "react";
import DealCard from "./DealCard";
import { CATEGORIES } from "../lib/data";

export default function DealGrid({ deals, title, showFilters = true, expired = false }) {
  const [search, setSearch]   = useState("");
  const [market, setMarket]   = useState("ALL");
  const [category, setCategory] = useState("all");
  const [sort, setSort]       = useState("discount");
  const [page, setPage]       = useState(1);
  const PER_PAGE = 24;

  let filtered = [...deals];
  if (search) filtered = filtered.filter(d => d.title.toLowerCase().includes(search.toLowerCase()));
  if (market !== "ALL") filtered = filtered.filter(d => d.market === market);
  if (category !== "all") filtered = filtered.filter(d => d.category === category);
  if (sort === "discount") filtered.sort((a,b) => parseInt(b.discount) - parseInt(a.discount));
  if (sort === "newest")   filtered.sort((a,b) => b.fetchedAt - a.fetchedAt);
  if (sort === "price_asc")filtered.sort((a,b) => parseFloat(a.price?.replace(/[₹$,]/g,"")) - parseFloat(b.price?.replace(/[₹$,]/g,"")));

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated  = filtered.slice((page-1)*PER_PAGE, page*PER_PAGE);

  return (
    <div>
      {showFilters && (
        <div style={s.controls}>
          {/* Search */}
          <div style={s.searchBox}>
            <span style={{fontSize:13,flexShrink:0}}>🔍</span>
            <input style={s.searchInput} placeholder="Search deals…" value={search}
              onChange={e=>{setSearch(e.target.value);setPage(1)}} />
            {search && <button style={s.clearBtn} onClick={()=>setSearch("")}>✕</button>}
          </div>

          {/* Market */}
          <div style={s.pills}>
            {[["ALL","🌍"],["IN","🇮🇳"],["US","🇺🇸"]].map(([v,icon])=>(
              <button key={v} style={{...s.pill,...(market===v?s.pillOn:{})}} onClick={()=>{setMarket(v);setPage(1)}}>{icon} {v}</button>
            ))}
          </div>

          {/* Sort */}
          <select style={s.select} value={sort} onChange={e=>{setSort(e.target.value);setPage(1)}}>
            <option value="discount">Highest Discount</option>
            <option value="newest">Newest First</option>
            <option value="price_asc">Price: Low to High</option>
          </select>

          <span style={{marginLeft:"auto",fontSize:12,color:"var(--text3)"}}>{filtered.length} deals</span>
        </div>
      )}

      {/* Category pills */}
      {showFilters && (
        <div style={s.catRow}>
          {CATEGORIES.map(c=>(
            <button key={c.slug} style={{...s.catPill,...(category===c.slug?s.catOn:{})}}
              onClick={()=>{setCategory(c.slug);setPage(1)}}>
              {c.icon} {c.label}
            </button>
          ))}
        </div>
      )}

      {/* Grid */}
      {paginated.length === 0 ? (
        <div style={s.empty}>
          <div style={{fontSize:44}}>🔍</div>
          <p>No deals found. Try a different filter.</p>
        </div>
      ) : (
        <div style={s.grid}>
          {paginated.map(d => <DealCard key={d.asin} deal={d} expired={expired} />)}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={s.pagination}>
          <button style={{...s.pageBtn,...(page===1?s.pageBtnOff:{})}} onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}>← Prev</button>
          <span style={{fontSize:13,color:"var(--text2)"}}>Page {page} of {totalPages}</span>
          <button style={{...s.pageBtn,...(page===totalPages?s.pageBtnOff:{})}} onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages}>Next →</button>
        </div>
      )}
    </div>
  );
}

const s = {
  controls:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:14},
  searchBox:{display:"flex",alignItems:"center",flex:1,minWidth:160,maxWidth:280,background:"var(--surface3)",border:"1px solid var(--border)",borderRadius:8,padding:"7px 11px",gap:7},
  searchInput:{background:"none",border:"none",outline:"none",color:"var(--text)",fontSize:13,width:"100%"},
  clearBtn:{background:"none",border:"none",color:"var(--text3)",cursor:"pointer",fontSize:12,padding:0},
  pills:{display:"flex",gap:4},
  pill:{padding:"6px 11px",borderRadius:999,fontSize:12,fontWeight:500,color:"var(--text2)",background:"var(--surface3)",border:"1px solid var(--border)",transition:"all .15s"},
  pillOn:{background:"var(--brand)",border:"1px solid var(--brand)",color:"#fff"},
  select:{background:"var(--surface3)",border:"1px solid var(--border)",color:"var(--text)",padding:"6px 10px",borderRadius:8,fontSize:12,outline:"none"},
  catRow:{display:"flex",gap:6,overflowX:"auto",paddingBottom:8,marginBottom:14,scrollbarWidth:"none"},
  catPill:{padding:"5px 12px",borderRadius:999,fontSize:12,fontWeight:500,color:"var(--text2)",background:"var(--surface3)",border:"1px solid var(--border)",whiteSpace:"nowrap",transition:"all .15s",flexShrink:0},
  catOn:{background:"var(--surface4)",border:"1px solid var(--brand)",color:"var(--brand)"},
  grid:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:14},
  empty:{textAlign:"center",padding:"60px 20px",color:"var(--text2)",display:"flex",flexDirection:"column",alignItems:"center",gap:12},
  pagination:{display:"flex",alignItems:"center",justifyContent:"center",gap:16,marginTop:28},
  pageBtn:{padding:"8px 18px",borderRadius:8,background:"var(--surface3)",border:"1px solid var(--border)",color:"var(--text)",fontSize:13,cursor:"pointer",transition:"all .15s"},
  pageBtnOff:{opacity:.4,cursor:"not-allowed"},
};
