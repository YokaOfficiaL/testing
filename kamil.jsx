import { useState, useEffect, useRef } from "react";

// ─── MOCK DATA ────────────────────────────────────────────────
const CATALOGS = [
  {
    id: "1", slug: "bot-telegram", name: "Bot Telegram",
    icon: "✈️", color: "#229ED9", bg: "from-[#229ED9]/20 to-[#1a7ab5]/5",
    badge: "bg-[#229ED9]/20 text-[#229ED9] border-[#229ED9]/30",
    desc: "Automasi canggih untuk Telegram",
  },
  {
    id: "2", slug: "bot-whatsapp", name: "Bot WhatsApp",
    icon: "💬", color: "#25D366", bg: "from-[#25D366]/20 to-[#1aad50]/5",
    badge: "bg-[#25D366]/20 text-[#25D366] border-[#25D366]/30",
    desc: "Solusi automasi WhatsApp terpercaya",
  },
];

const PRODUCTS = [
  { id:"p1", slug:"telegram-auto-reply", name:"Telegram Auto Reply Bot", price:149000, catalogId:"1", catalog:"Bot Telegram", image:"🤖", desc:"Bot pintar yang membalas pesan otomatis 24/7 dengan AI. Mendukung perintah custom, keyword triggers, dan integrasi database.", features:["Auto reply 24/7","Keyword triggers","Custom commands","Statistik lengkap"] },
  { id:"p2", slug:"telegram-broadcast", name:"Telegram Broadcast Pro", price:199000, catalogId:"1", catalog:"Bot Telegram", image:"📡", desc:"Kirim pesan massal ke ribuan member grup sekaligus dengan anti-spam protection dan scheduling canggih.", features:["Broadcast massal","Anti-spam shield","Jadwal otomatis","Template pesan"] },
  { id:"p3", slug:"telegram-member-bot", name:"Telegram Member Manager", price:249000, catalogId:"1", catalog:"Bot Telegram", image:"👥", desc:"Kelola member grup secara otomatis — welcome message, rules verification, dan anti-raid system.", features:["Welcome message","Verifikasi member","Anti-raid system","Log aktivitas"] },
  { id:"p4", slug:"wa-auto-reply", name:"WhatsApp Auto Reply Bot", price:179000, catalogId:"2", catalog:"Bot WhatsApp", image:"⚡", desc:"Bot WhatsApp yang membalas pesan pelanggan secara otomatis dengan respons AI dan human handoff.", features:["AI responses","Human handoff","Multi-session","Analytics"] },
  { id:"p5", slug:"wa-blast", name:"WhatsApp Blast Pro", price:229000, catalogId:"2", catalog:"Bot WhatsApp", image:"🚀", desc:"Platform blast pesan WhatsApp dengan rate control cerdas, anti-ban technology, dan laporan pengiriman real-time.", features:["Rate control","Anti-ban tech","Laporan real-time","Import kontak"] },
  { id:"p6", slug:"wa-crm", name:"WhatsApp CRM System", price:349000, catalogId:"2", catalog:"Bot WhatsApp", image:"💼", desc:"Sistem CRM lengkap berbasis WhatsApp untuk mengelola pelanggan, follow-up otomatis, dan pipeline penjualan.", features:["Pipeline penjualan","Follow-up otomatis","Label kontak","Integrasi API"] },
];

// ─── HELPERS ──────────────────────────────────────────────────
const fmt = (n) => new Intl.NumberFormat("id-ID", { style:"currency", currency:"IDR", minimumFractionDigits:0 }).format(n);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

// ─── ICONS ───────────────────────────────────────────────────
const Icon = {
  menu: ()=><svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  x: ()=><svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  arrow: ()=><svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>,
  check: ()=><svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>,
  copy: ()=><svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>,
  download: ()=><svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>,
  home: ()=><svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  grid: ()=><svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
  box: ()=><svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>,
  orders: ()=><svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
  chart: ()=><svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  logout: ()=><svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>,
  shield: ()=><svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  star: ()=><svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  tag: ()=><svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>,
  plus: ()=><svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  edit: ()=><svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  trash: ()=><svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>,
  eye: ()=><svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
};

// ─── QR CODE SVG (simulated) ──────────────────────────────────
const QRCodeSVG = ({ value, size = 160 }) => {
  const cells = [];
  const grid = 21;
  const cell = size / grid;
  // Generate deterministic pattern based on value
  const hash = value.split('').reduce((a,c)=>a+c.charCodeAt(0),0);
  for(let r=0;r<grid;r++){
    for(let c=0;c<grid;c++){
      const isCorner = (r<7&&c<7)||(r<7&&c>=grid-7)||(r>=grid-7&&c<7);
      const isInner = (r>=2&&r<=4&&c>=2&&c<=4)||(r>=2&&r<=4&&c>=grid-5&&c<=grid-3)||(r>=grid-5&&r<=grid-3&&c>=2&&c<=4);
      const isRand = ((r*grid+c+hash)%3===0)&&!isCorner;
      if(isCorner||isInner||isRand){
        cells.push(<rect key={`${r}-${c}`} x={c*cell} y={r*cell} width={cell-0.5} height={cell-0.5} fill="currentColor"/>);
      }
    }
  }
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{color:"#0a0a0f"}}>
      <rect width={size} height={size} fill="white" rx="4"/>
      {cells}
    </svg>
  );
};

// ─── TOAST ────────────────────────────────────────────────────
const Toast = ({ toasts }) => (
  <div style={{position:"fixed",top:20,right:20,zIndex:9999,display:"flex",flexDirection:"column",gap:8}}>
    {toasts.map(t=>(
      <div key={t.id} style={{
        background: t.type==="error" ? "rgba(239,68,68,0.15)" : "rgba(245,158,11,0.15)",
        border: `1px solid ${t.type==="error" ? "rgba(239,68,68,0.3)" : "rgba(245,158,11,0.3)"}`,
        backdropFilter:"blur(12px)", borderRadius:10, padding:"12px 16px",
        color: t.type==="error" ? "#fca5a5" : "#fcd34d", fontSize:13, maxWidth:280,
        animation:"slideIn 0.3s ease",boxShadow:"0 8px 32px rgba(0,0,0,0.4)"
      }}>
        {t.msg}
      </div>
    ))}
  </div>
);

// ─── NAVBAR ───────────────────────────────────────────────────
const Navbar = ({ nav, setNav, adminMode }) => {
  const [open, setOpen] = useState(false);
  return (
    <nav style={{
      position:"sticky",top:0,zIndex:100,
      background:"rgba(10,10,15,0.85)",
      backdropFilter:"blur(20px)",
      borderBottom:"1px solid rgba(245,158,11,0.15)",
      padding:"0 24px",height:60,
      display:"flex",alignItems:"center",justifyContent:"space-between"
    }}>
      <button onClick={()=>setNav("home")} style={{
        background:"none",border:"none",cursor:"pointer",
        display:"flex",alignItems:"center",gap:8
      }}>
        <span style={{
          background:"linear-gradient(135deg,#f59e0b,#ef4444)",
          borderRadius:8,width:32,height:32,
          display:"flex",alignItems:"center",justifyContent:"center",
          fontSize:14,fontWeight:900,color:"white",fontFamily:"serif"
        }}>K</span>
        <span style={{
          fontFamily:"'Playfair Display',Georgia,serif",
          fontWeight:700,fontSize:18,
          background:"linear-gradient(to right,#f59e0b,#fbbf24)",
          WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"
        }}>KAMIL SHOP</span>
      </button>

      <div style={{display:"flex",alignItems:"center",gap:8}}>
        {["home","catalog","admin"].map(n=>(
          <button key={n} onClick={()=>setNav(n)} style={{
            background:nav===n?"rgba(245,158,11,0.15)":"transparent",
            border:nav===n?"1px solid rgba(245,158,11,0.3)":"1px solid transparent",
            color:nav===n?"#f59e0b":"rgba(255,255,255,0.6)",
            borderRadius:8,padding:"6px 14px",fontSize:13,cursor:"pointer",
            transition:"all 0.2s",fontFamily:"'DM Sans',sans-serif",letterSpacing:"0.02em",
            textTransform:"capitalize"
          }}>
            {n==="home"?"Beranda":n==="catalog"?"Katalog":"Admin"}
          </button>
        ))}
      </div>
    </nav>
  );
};

// ─── HOME PAGE ────────────────────────────────────────────────
const HomePage = ({ setNav, setSelectedProduct }) => {
  const [hovered, setHovered] = useState(null);
  const [loaded, setLoaded] = useState(false);
  useEffect(()=>{ setTimeout(()=>setLoaded(true),100); },[]);

  return (
    <div style={{minHeight:"100vh"}}>
      {/* Hero */}
      <div style={{
        minHeight:"85vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",
        padding:"80px 24px",textAlign:"center",position:"relative",overflow:"hidden"
      }}>
        {/* BG effects */}
        <div style={{position:"absolute",top:-100,left:"50%",transform:"translateX(-50%)",
          width:600,height:600,borderRadius:"50%",
          background:"radial-gradient(circle,rgba(245,158,11,0.08) 0%,transparent 70%)",
          pointerEvents:"none"}}/>
        <div style={{position:"absolute",top:200,left:100,width:300,height:300,borderRadius:"50%",
          background:"radial-gradient(circle,rgba(34,158,217,0.06) 0%,transparent 70%)",pointerEvents:"none"}}/>
        <div style={{position:"absolute",top:150,right:80,width:250,height:250,borderRadius:"50%",
          background:"radial-gradient(circle,rgba(37,211,102,0.06) 0%,transparent 70%)",pointerEvents:"none"}}/>

        {/* Floating particles */}
        {[...Array(6)].map((_,i)=>(
          <div key={i} style={{
            position:"absolute",
            top:`${15+i*15}%`,left:`${5+i*18}%`,
            width:2,height:2,borderRadius:"50%",
            background:"rgba(245,158,11,0.4)",
            animation:`float ${3+i}s ease-in-out infinite alternate`,
            animationDelay:`${i*0.5}s`
          }}/>
        ))}

        <div style={{
          opacity:loaded?1:0,transform:loaded?"translateY(0)":"translateY(30px)",
          transition:"all 0.8s cubic-bezier(0.16,1,0.3,1)",
          maxWidth:720,position:"relative"
        }}>
          <div style={{
            display:"inline-flex",alignItems:"center",gap:8,
            background:"rgba(245,158,11,0.08)",border:"1px solid rgba(245,158,11,0.2)",
            borderRadius:999,padding:"6px 16px",marginBottom:32,
            color:"#fcd34d",fontSize:12,letterSpacing:"0.1em",textTransform:"uppercase",
            fontFamily:"'DM Mono',monospace"
          }}>
            <span style={{width:6,height:6,borderRadius:"50%",background:"#f59e0b",animation:"pulse 2s infinite"}}/>
            Digital Products Store · kamilshop.my.id
          </div>

          <h1 style={{
            fontFamily:"'Playfair Display',Georgia,serif",
            fontSize:"clamp(40px,6vw,80px)",fontWeight:900,
            lineHeight:1.05,letterSpacing:"-0.02em",marginBottom:24,
            color:"white"
          }}>
            Automasi{" "}
            <span style={{
              background:"linear-gradient(135deg,#f59e0b 0%,#ef4444 50%,#8b5cf6 100%)",
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"
            }}>Bisnis</span>
            <br/>Anda Hari Ini
          </h1>

          <p style={{
            fontSize:18,lineHeight:1.7,
            color:"rgba(255,255,255,0.55)",marginBottom:40,
            fontFamily:"'DM Sans',sans-serif",maxWidth:540,margin:"0 auto 40px"
          }}>
            Bot Telegram & WhatsApp premium yang mengotomatisasi bisnis Anda —
            download instan setelah pembayaran.
          </p>

          <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
            <button onClick={()=>setNav("catalog")} style={{
              background:"linear-gradient(135deg,#f59e0b,#ef4444)",
              border:"none",borderRadius:12,padding:"14px 32px",
              color:"white",fontSize:15,fontWeight:700,cursor:"pointer",
              fontFamily:"'DM Sans',sans-serif",letterSpacing:"0.02em",
              boxShadow:"0 0 40px rgba(245,158,11,0.3)",
              transition:"all 0.3s"
            }}>
              Lihat Katalog →
            </button>
            <button onClick={()=>setNav("product")} style={{
              background:"rgba(255,255,255,0.05)",
              border:"1px solid rgba(255,255,255,0.15)",
              borderRadius:12,padding:"14px 32px",
              color:"rgba(255,255,255,0.8)",fontSize:15,cursor:"pointer",
              fontFamily:"'DM Sans',sans-serif",
              transition:"all 0.3s"
            }}>
              Lihat Contoh Produk
            </button>
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display:"flex",gap:48,marginTop:80,flexWrap:"wrap",justifyContent:"center",
          opacity:loaded?1:0,transition:"opacity 1s 0.4s"
        }}>
          {[["500+","Pelanggan Puas"],["99.9%","Uptime Guaranteed"],["24/7","Support Aktif"]].map(([n,l])=>(
            <div key={l} style={{textAlign:"center"}}>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:32,fontWeight:800,color:"#f59e0b"}}>{n}</div>
              <div style={{fontSize:12,color:"rgba(255,255,255,0.4)",letterSpacing:"0.05em",marginTop:4}}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Catalogs */}
      <div style={{padding:"60px 24px",maxWidth:1100,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:48}}>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:36,fontWeight:700,color:"white",marginBottom:12}}>
            Koleksi Produk
          </h2>
          <p style={{color:"rgba(255,255,255,0.45)",fontSize:15}}>Pilih solusi automasi terbaik untuk bisnis Anda</p>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:24,marginBottom:60}}>
          {CATALOGS.map(cat=>(
            <button key={cat.id} onClick={()=>setNav("catalog")}
              onMouseEnter={()=>setHovered(cat.id)} onMouseLeave={()=>setHovered(null)}
              style={{
                background:hovered===cat.id
                  ?"rgba(255,255,255,0.07)":"rgba(255,255,255,0.03)",
                border:`1px solid ${hovered===cat.id?cat.color+"40":"rgba(255,255,255,0.08)"}`,
                borderRadius:20,padding:32,textAlign:"left",cursor:"pointer",
                transition:"all 0.3s cubic-bezier(0.16,1,0.3,1)",
                transform:hovered===cat.id?"translateY(-4px)":"none",
                boxShadow:hovered===cat.id?`0 20px 60px ${cat.color}18`:"none",
                backdropFilter:"blur(10px)",
              }}>
              <div style={{fontSize:40,marginBottom:16}}>{cat.icon}</div>
              <div style={{
                display:"inline-block",fontSize:11,fontWeight:600,letterSpacing:"0.08em",
                padding:"4px 10px",borderRadius:999,marginBottom:12,border:"1px solid",
                textTransform:"uppercase",
                background:`${cat.color}20`,color:cat.color,borderColor:`${cat.color}30`
              }}>{cat.name}</div>
              <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:22,color:"white",marginBottom:8,fontWeight:700}}>{cat.name}</h3>
              <p style={{fontSize:14,color:"rgba(255,255,255,0.45)",lineHeight:1.6,marginBottom:20}}>{cat.desc}</p>
              <div style={{color:cat.color,fontSize:13,display:"flex",alignItems:"center",gap:6,fontWeight:600}}>
                Lihat Produk <Icon.arrow/>
              </div>
            </button>
          ))}
        </div>

        {/* Featured Products */}
        <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:28,fontWeight:700,color:"white",marginBottom:8}}>
          Produk Unggulan
        </h2>
        <p style={{color:"rgba(255,255,255,0.4)",fontSize:14,marginBottom:32}}>Paling banyak dibeli</p>

        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:20}}>
          {PRODUCTS.slice(0,3).map(p=>(
            <ProductCard key={p.id} product={p} onBuy={()=>{setSelectedProduct(p);setNav("product");}} onHover={hovered} setHover={setHovered}/>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── PRODUCT CARD ─────────────────────────────────────────────
const ProductCard = ({ product:p, onBuy }) => {
  const [hov, setHov] = useState(false);
  const cat = CATALOGS.find(c=>c.id===p.catalogId);
  return (
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} style={{
      background:hov?"rgba(255,255,255,0.06)":"rgba(255,255,255,0.03)",
      border:`1px solid ${hov?"rgba(245,158,11,0.25)":"rgba(255,255,255,0.08)"}`,
      borderRadius:16,overflow:"hidden",
      transition:"all 0.3s cubic-bezier(0.16,1,0.3,1)",
      transform:hov?"translateY(-4px)":"none",
      boxShadow:hov?"0 20px 40px rgba(0,0,0,0.4)":"none",
    }}>
      {/* Image area */}
      <div style={{
        height:140,display:"flex",alignItems:"center",justifyContent:"center",
        background:`linear-gradient(135deg,${cat?.color}15,${cat?.color}05)`,
        borderBottom:"1px solid rgba(255,255,255,0.06)",fontSize:56,
        position:"relative"
      }}>
        {p.image}
        <div style={{
          position:"absolute",top:12,right:12,
          background:`${cat?.color}20`,border:`1px solid ${cat?.color}30`,
          borderRadius:999,padding:"3px 10px",
          fontSize:10,color:cat?.color,fontWeight:600,letterSpacing:"0.05em"
        }}>{cat?.name}</div>
      </div>
      <div style={{padding:"20px"}}>
        <h3 style={{fontSize:15,fontWeight:700,color:"white",marginBottom:6,fontFamily:"'DM Sans',sans-serif"}}>{p.name}</h3>
        <p style={{fontSize:12,color:"rgba(255,255,255,0.4)",lineHeight:1.6,marginBottom:16,
          display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>
          {p.desc}
        </p>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div>
            <div style={{fontSize:11,color:"rgba(255,255,255,0.35)",marginBottom:2}}>Harga</div>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,
              background:"linear-gradient(to right,#f59e0b,#fbbf24)",
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
              {fmt(p.price)}
            </div>
          </div>
          <button onClick={onBuy} style={{
            background:"linear-gradient(135deg,#f59e0b,#ef4444)",
            border:"none",borderRadius:10,padding:"8px 16px",
            color:"white",fontSize:12,fontWeight:700,cursor:"pointer",
            fontFamily:"'DM Sans',sans-serif",whiteSpace:"nowrap"
          }}>Beli Sekarang</button>
        </div>
      </div>
    </div>
  );
};

// ─── CATALOG PAGE ─────────────────────────────────────────────
const CatalogPage = ({ setSelectedProduct, setNav }) => {
  const [active, setActive] = useState("all");
  const filtered = active==="all" ? PRODUCTS : PRODUCTS.filter(p=>p.catalogId===active);

  return (
    <div style={{padding:"40px 24px",maxWidth:1100,margin:"0 auto"}}>
      <div style={{marginBottom:8}}>
        <span style={{fontSize:12,color:"rgba(255,255,255,0.35)"}}>Beranda</span>
        <span style={{fontSize:12,color:"rgba(255,255,255,0.35)"}}> / </span>
        <span style={{fontSize:12,color:"#f59e0b"}}>Katalog</span>
      </div>
      <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:36,fontWeight:700,color:"white",marginBottom:8}}>Katalog Produk</h1>
      <p style={{color:"rgba(255,255,255,0.45)",marginBottom:36}}>Semua solusi automasi digital untuk bisnis Anda</p>

      {/* Filter tabs */}
      <div style={{display:"flex",gap:10,marginBottom:36,flexWrap:"wrap"}}>
        {[{id:"all",name:"Semua Produk",color:"#f59e0b"},...CATALOGS].map(c=>(
          <button key={c.id} onClick={()=>setActive(c.id)} style={{
            background:active===c.id?`${c.color}20`:"rgba(255,255,255,0.03)",
            border:`1px solid ${active===c.id?c.color+"40":"rgba(255,255,255,0.1)"}`,
            borderRadius:999,padding:"8px 20px",color:active===c.id?c.color:"rgba(255,255,255,0.5)",
            fontSize:13,fontWeight:600,cursor:"pointer",transition:"all 0.2s",
            fontFamily:"'DM Sans',sans-serif"
          }}>{c.name}{c.icon?" "+c.icon:""}</button>
        ))}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:20}}>
        {filtered.map(p=>(
          <ProductCard key={p.id} product={p} onBuy={()=>{setSelectedProduct(p);setNav("product");}}/>
        ))}
      </div>
    </div>
  );
};

// ─── PRODUCT DETAIL PAGE ──────────────────────────────────────
const ProductPage = ({ product:p, setNav, addToast }) => {
  const [form, setForm] = useState({name:"",email:"",wa:""});
  const [step, setStep] = useState("form"); // form | checkout | success
  const [orderId] = useState(`INV${Date.now()}`);
  const [polling, setPolling] = useState(false);
  const [timeLeft, setTimeLeft] = useState(900); // 15min
  const cat = CATALOGS.find(c=>c.id===p?.catalogId);

  useEffect(()=>{
    if(step!=="checkout") return;
    setPolling(true);
    const timer = setInterval(()=>setTimeLeft(t=>t>0?t-1:0),1000);
    // Simulate payment after 8 seconds for demo
    const paid = setTimeout(()=>{ setStep("success"); setPolling(false); },8000);
    return ()=>{ clearInterval(timer); clearTimeout(paid); };
  },[step]);

  const mins = String(Math.floor(timeLeft/60)).padStart(2,"0");
  const secs = String(timeLeft%60).padStart(2,"0");

  if(!p) return null;

  return (
    <div style={{padding:"40px 24px",maxWidth:900,margin:"0 auto"}}>
      <div style={{marginBottom:16}}>
        <span style={{fontSize:12,color:"rgba(255,255,255,0.35)",cursor:"pointer"}} onClick={()=>setNav("catalog")}>Katalog</span>
        <span style={{fontSize:12,color:"rgba(255,255,255,0.35)"}}> / {p.catalog} / </span>
        <span style={{fontSize:12,color:"#f59e0b"}}>{p.name}</span>
      </div>

      {step==="success" ? (
        // SUCCESS STATE
        <div style={{
          background:"rgba(34,197,94,0.05)",border:"1px solid rgba(34,197,94,0.2)",
          borderRadius:24,padding:48,textAlign:"center"
        }}>
          <div style={{fontSize:72,marginBottom:24}}>🎉</div>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:32,color:"#4ade80",marginBottom:12,fontWeight:700}}>
            Pembayaran Berhasil!
          </h2>
          <p style={{color:"rgba(255,255,255,0.6)",marginBottom:8}}>Order ID: <span style={{color:"#fcd34d",fontFamily:"monospace"}}>{orderId}</span></p>
          <p style={{color:"rgba(255,255,255,0.5)",marginBottom:36,fontSize:14}}>Terima kasih {form.name||"Pelanggan"}! Link download Anda sudah siap.</p>
          
          <div style={{
            background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.1)",
            borderRadius:16,padding:24,marginBottom:24,maxWidth:480,margin:"0 auto 24px"
          }}>
            <div style={{fontSize:13,color:"rgba(255,255,255,0.5)",marginBottom:16}}>📦 {p.name}</div>
            <div style={{
              display:"flex",alignItems:"center",gap:8,justifyContent:"space-between",
              background:"rgba(245,158,11,0.08)",border:"1px solid rgba(245,158,11,0.2)",
              borderRadius:10,padding:"10px 16px",fontFamily:"monospace",fontSize:12,
              color:"#fcd34d",marginBottom:16
            }}>
              <span>https://cdn.kamilshop.my.id/files/***hidden***</span>
              <button onClick={()=>addToast("Link disalin!")} style={{
                background:"rgba(245,158,11,0.15)",border:"none",borderRadius:6,
                padding:"4px 8px",color:"#f59e0b",cursor:"pointer"
              }}><Icon.copy/></button>
            </div>
            <button style={{
              background:"linear-gradient(135deg,#22c55e,#16a34a)",
              border:"none",borderRadius:12,padding:"12px 28px",
              color:"white",fontSize:14,fontWeight:700,cursor:"pointer",width:"100%",
              display:"flex",alignItems:"center",justifyContent:"center",gap:8
            }}>
              <Icon.download/> Download Sekarang
            </button>
          </div>
          <p style={{fontSize:12,color:"rgba(255,255,255,0.3)"}}>Link download akan dikirim juga ke email {form.email||"Anda"}</p>
        </div>
      ) : step==="checkout" ? (
        // CHECKOUT STATE - QR Payment
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:32,alignItems:"start"}}>
          <div>
            <div style={{
              background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.1)",
              borderRadius:20,padding:28,marginBottom:20
            }}>
              <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:22,color:"white",marginBottom:20,fontWeight:700}}>
                Detail Pesanan
              </h2>
              <div style={{display:"flex",gap:14,alignItems:"center",padding:"16px",
                background:"rgba(255,255,255,0.03)",borderRadius:12,marginBottom:16}}>
                <div style={{fontSize:36}}>{p.image}</div>
                <div>
                  <div style={{fontSize:14,fontWeight:600,color:"white"}}>{p.name}</div>
                  <div style={{fontSize:12,color:"rgba(255,255,255,0.4)"}}>{p.catalog}</div>
                </div>
              </div>
              {[["Order ID",orderId],["Nama",form.name],["Email",form.email],["Metode","QRIS"]].map(([k,v])=>(
                <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",
                  borderBottom:"1px solid rgba(255,255,255,0.05)"}}>
                  <span style={{fontSize:13,color:"rgba(255,255,255,0.4)"}}>{k}</span>
                  <span style={{fontSize:13,color:"white",fontFamily:k==="Order ID"?"monospace":"inherit"}}>{v}</span>
                </div>
              ))}
              <div style={{display:"flex",justifyContent:"space-between",marginTop:16,paddingTop:16,
                borderTop:"1px solid rgba(245,158,11,0.2)"}}>
                <span style={{color:"rgba(255,255,255,0.6)",fontWeight:600}}>Total</span>
                <span style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,
                  background:"linear-gradient(to right,#f59e0b,#fbbf24)",
                  WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
                  {fmt(p.price)}
                </span>
              </div>
            </div>

            <div style={{
              background:"rgba(245,158,11,0.05)",border:"1px solid rgba(245,158,11,0.15)",
              borderRadius:12,padding:"12px 16px",fontSize:12,color:"rgba(255,255,255,0.5)",lineHeight:1.7
            }}>
              ⚡ Download link muncul otomatis di halaman ini setelah pembayaran dikonfirmasi
            </div>
          </div>

          <div>
            <div style={{
              background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.1)",
              borderRadius:20,padding:28,textAlign:"center"
            }}>
              <div style={{fontSize:13,color:"rgba(255,255,255,0.5)",marginBottom:6}}>Scan QR untuk membayar</div>
              <div style={{
                fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,
                color:"#f59e0b",marginBottom:20
              }}>{fmt(p.price)}</div>

              <div style={{
                background:"white",borderRadius:16,padding:16,
                display:"inline-flex",margin:"0 auto",marginBottom:20,
                boxShadow:"0 0 40px rgba(245,158,11,0.2)"
              }}>
                <QRCodeSVG value={orderId} size={170}/>
              </div>

              <div style={{
                display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginBottom:20
              }}>
                <div style={{
                  width:8,height:8,borderRadius:"50%",background:"#f59e0b",
                  animation:"pulse 1.5s infinite"
                }}/>
                <span style={{fontSize:12,color:"rgba(255,255,255,0.5)"}}>Menunggu pembayaran...</span>
              </div>

              <div style={{
                background:"rgba(239,68,68,0.08)",border:"1px solid rgba(239,68,68,0.2)",
                borderRadius:10,padding:"10px 16px",marginBottom:16
              }}>
                <div style={{fontSize:11,color:"rgba(255,255,255,0.4)",marginBottom:4}}>Kedaluwarsa dalam</div>
                <div style={{fontFamily:"monospace",fontSize:28,fontWeight:700,color:"#f87171"}}>
                  {mins}:{secs}
                </div>
              </div>

              <div style={{
                background:"rgba(255,255,255,0.03)",borderRadius:10,padding:"10px",
                fontSize:11,color:"rgba(255,255,255,0.35)"
              }}>
                🔄 Status diperbarui otomatis setiap 5 detik<br/>
                <span style={{color:"#fcd34d"}}>Demo: Pembayaran akan dikonfirmasi dalam 8 detik</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        // FORM STATE
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:32,alignItems:"start"}}>
          <div>
            {/* Product info */}
            <div style={{
              background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.1)",
              borderRadius:20,padding:28,marginBottom:20
            }}>
              <div style={{
                height:180,display:"flex",alignItems:"center",justifyContent:"center",
                background:`linear-gradient(135deg,${cat?.color}15,${cat?.color}05)`,
                borderRadius:12,marginBottom:20,fontSize:80
              }}>{p.image}</div>

              <div style={{
                display:"inline-flex",padding:"4px 12px",borderRadius:999,marginBottom:12,
                background:`${cat?.color}20`,border:`1px solid ${cat?.color}30`,
                fontSize:11,color:cat?.color,fontWeight:600,letterSpacing:"0.06em"
              }}>{p.catalog}</div>

              <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:24,fontWeight:700,color:"white",marginBottom:12}}>
                {p.name}
              </h1>
              <p style={{fontSize:14,color:"rgba(255,255,255,0.5)",lineHeight:1.7,marginBottom:20}}>{p.desc}</p>

              <div style={{marginBottom:20}}>
                {p.features?.map(f=>(
                  <div key={f} style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                    <div style={{
                      width:18,height:18,borderRadius:"50%",
                      background:"rgba(245,158,11,0.15)",border:"1px solid rgba(245,158,11,0.3)",
                      display:"flex",alignItems:"center",justifyContent:"center",color:"#f59e0b",flexShrink:0
                    }}><Icon.check/></div>
                    <span style={{fontSize:13,color:"rgba(255,255,255,0.6)"}}>{f}</span>
                  </div>
                ))}
              </div>

              <div style={{
                background:"linear-gradient(135deg,rgba(245,158,11,0.1),rgba(239,68,68,0.05))",
                border:"1px solid rgba(245,158,11,0.2)",borderRadius:12,padding:"16px 20px"
              }}>
                <div style={{fontSize:11,color:"rgba(255,255,255,0.4)",marginBottom:4}}>Harga</div>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:32,fontWeight:700,
                  background:"linear-gradient(to right,#f59e0b,#fbbf24)",
                  WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
                  {fmt(p.price)}
                </div>
              </div>
            </div>
          </div>

          <div>
            <div style={{
              background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.1)",
              borderRadius:20,padding:28
            }}>
              <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:22,color:"white",marginBottom:6,fontWeight:700}}>
                Checkout
              </h2>
              <p style={{fontSize:13,color:"rgba(255,255,255,0.4)",marginBottom:24}}>
                Isi data Anda untuk melanjutkan pembayaran
              </p>

              {[
                {key:"name",label:"Nama Lengkap",placeholder:"Masukkan nama lengkap",type:"text",req:true},
                {key:"email",label:"Email",placeholder:"email@contoh.com",type:"email",req:true},
                {key:"wa",label:"WhatsApp (Opsional)",placeholder:"+62 8xx xxxx xxxx",type:"tel",req:false},
              ].map(f=>(
                <div key={f.key} style={{marginBottom:18}}>
                  <label style={{fontSize:13,color:"rgba(255,255,255,0.6)",display:"block",marginBottom:8,fontWeight:600}}>
                    {f.label} {f.req&&<span style={{color:"#f59e0b"}}>*</span>}
                  </label>
                  <input type={f.type} placeholder={f.placeholder} value={form[f.key]}
                    onChange={e=>setForm(s=>({...s,[f.key]:e.target.value}))}
                    style={{
                      width:"100%",background:"rgba(255,255,255,0.05)",
                      border:"1px solid rgba(255,255,255,0.12)",borderRadius:10,
                      padding:"12px 16px",color:"white",fontSize:14,
                      outline:"none",fontFamily:"'DM Sans',sans-serif",boxSizing:"border-box",
                      transition:"border-color 0.2s"
                    }}
                    onFocus={e=>e.target.style.borderColor="rgba(245,158,11,0.5)"}
                    onBlur={e=>e.target.style.borderColor="rgba(255,255,255,0.12)"}
                  />
                </div>
              ))}

              {/* Payment method */}
              <div style={{marginBottom:24}}>
                <label style={{fontSize:13,color:"rgba(255,255,255,0.6)",display:"block",marginBottom:10,fontWeight:600}}>
                  Metode Pembayaran
                </label>
                <div style={{
                  display:"flex",alignItems:"center",gap:10,
                  background:"rgba(245,158,11,0.08)",border:"1px solid rgba(245,158,11,0.25)",
                  borderRadius:10,padding:"12px 16px"
                }}>
                  <div style={{
                    width:36,height:36,borderRadius:8,
                    background:"linear-gradient(135deg,#f59e0b,#ef4444)",
                    display:"flex",alignItems:"center",justifyContent:"center",
                    fontSize:16,color:"white",fontWeight:700
                  }}>⬛</div>
                  <div>
                    <div style={{fontSize:13,color:"white",fontWeight:600}}>QRIS</div>
                    <div style={{fontSize:11,color:"rgba(255,255,255,0.4)"}}>Scan QR — semua e-wallet & bank</div>
                  </div>
                  <div style={{marginLeft:"auto",width:16,height:16,borderRadius:"50%",
                    background:"#f59e0b",border:"3px solid rgba(245,158,11,0.3)"}}/>
                </div>
              </div>

              <button
                onClick={()=>{
                  if(!form.name||!form.email){addToast("Nama dan email wajib diisi!","error");return;}
                  setStep("checkout");
                }}
                style={{
                  width:"100%",background:"linear-gradient(135deg,#f59e0b,#ef4444)",
                  border:"none",borderRadius:12,padding:"14px",
                  color:"white",fontSize:15,fontWeight:700,cursor:"pointer",
                  fontFamily:"'DM Sans',sans-serif",
                  boxShadow:"0 0 30px rgba(245,158,11,0.2)",transition:"all 0.2s"
                }}
              >
                🔒 Bayar Sekarang — {fmt(p.price)}
              </button>
              <p style={{fontSize:11,color:"rgba(255,255,255,0.3)",textAlign:"center",marginTop:12}}>
                Diproses via Pakasir Payment Gateway · Aman & Terenkripsi
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── ADMIN LOGIN ──────────────────────────────────────────────
const AdminLogin = ({ onLogin }) => {
  const [email, setEmail] = useState("admin@kamilshop.my.id");
  const [pass, setPass] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const handleLogin = async () => {
    if(!pass){ setErr("Password wajib diisi"); return; }
    setLoading(true); setErr("");
    await sleep(1200);
    if(pass==="No20110913") onLogin();
    else { setErr("Password salah. Gunakan: Khusus Admin"); setLoading(false); }
  };

  return (
    <div style={{
      minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",
      background:"radial-gradient(ellipse at 50% 0%,rgba(245,158,11,0.06) 0%,transparent 60%)"
    }}>
      <div style={{
        background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.1)",
        borderRadius:24,padding:40,width:"100%",maxWidth:400,
        backdropFilter:"blur(20px)"
      }}>
        <div style={{textAlign:"center",marginBottom:32}}>
          <div style={{
            width:56,height:56,borderRadius:16,margin:"0 auto 16px",
            background:"linear-gradient(135deg,#f59e0b,#ef4444)",
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:24,fontFamily:"serif",fontWeight:900,color:"white"
          }}>K</div>
          <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:24,fontWeight:700,color:"white",marginBottom:4}}>
            Admin Panel
          </h1>
          <p style={{fontSize:13,color:"rgba(255,255,255,0.4)"}}>KAMIL SHOP Dashboard</p>
        </div>

        {[
          {label:"Email",val:email,set:setEmail,type:"email",ph:"Admin email"},
          {label:"Password",val:pass,set:setPass,type:"password",ph:"•••••••• (demo: No20110913)"},
        ].map(f=>(
          <div key={f.label} style={{marginBottom:18}}>
            <label style={{fontSize:13,color:"rgba(255,255,255,0.6)",display:"block",marginBottom:8,fontWeight:600}}>{f.label}</label>
            <input type={f.type} value={f.val} placeholder={f.ph}
              onChange={e=>f.set(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&handleLogin()}
              style={{
                width:"100%",background:"rgba(255,255,255,0.05)",
                border:`1px solid ${err?"rgba(239,68,68,0.4)":"rgba(255,255,255,0.12)"}`,
                borderRadius:10,padding:"12px 16px",color:"white",fontSize:14,
                outline:"none",boxSizing:"border-box"
              }}/>
          </div>
        ))}

        {err&&<div style={{color:"#f87171",fontSize:12,marginBottom:16,
          background:"rgba(239,68,68,0.08)",borderRadius:8,padding:"8px 12px"}}>{err}</div>}

        <button onClick={handleLogin} disabled={loading} style={{
          width:"100%",background:loading?"rgba(255,255,255,0.05)":"linear-gradient(135deg,#f59e0b,#ef4444)",
          border:"none",borderRadius:12,padding:"13px",color:"white",
          fontSize:14,fontWeight:700,cursor:loading?"not-allowed":"pointer",transition:"all 0.2s"
        }}>
          {loading?"Memverifikasi...":"Masuk ke Dashboard"}
        </button>

        <p style={{fontSize:11,color:"rgba(255,255,255,0.25)",textAlign:"center",marginTop:16}}>
          <Icon.shield/> Route diproteksi NextAuth.js middleware
        </p>
      </div>
    </div>
  );
};

// ─── ADMIN DASHBOARD ──────────────────────────────────────────
const AdminDashboard = ({ onLogout }) => {
  const [section, setSection] = useState("overview");
  const [products, setProducts] = useState(PRODUCTS);
  const [orders] = useState([
    {id:"INV1749001",buyer:"Budi Santoso",email:"budi@email.com",product:"Telegram Auto Reply Bot",amount:149000,status:"PAID",date:"2025-06-04"},
    {id:"INV1749002",buyer:"Siti Rahayu",email:"siti@email.com",product:"WhatsApp Blast Pro",amount:229000,status:"PAID",date:"2025-06-04"},
    {id:"INV1749003",buyer:"Ahmad Fauzi",email:"ahmad@email.com",product:"Telegram Broadcast Pro",amount:199000,status:"PENDING",date:"2025-06-05"},
    {id:"INV1749004",buyer:"Dewi Lestari",email:"dewi@email.com",product:"WhatsApp CRM System",amount:349000,status:"EXPIRED",date:"2025-06-05"},
    {id:"INV1749005",buyer:"Rizki Kurniawan",email:"rizki@email.com",product:"Telegram Member Manager",amount:249000,status:"PAID",date:"2025-06-05"},
  ]);

  const stats = [
    {label:"Total Pendapatan",value:`Rp ${(orders.filter(o=>o.status==="PAID").reduce((a,o)=>a+o.amount,0)/1000).toFixed(0)}K`,icon:"💰",color:"#f59e0b"},
    {label:"Total Pesanan",value:orders.length,icon:"📦",color:"#06b6d4"},
    {label:"Pesanan Pending",value:orders.filter(o=>o.status==="PENDING").length,icon:"⏳",color:"#8b5cf6"},
    {label:"Pesanan Sukses",value:orders.filter(o=>o.status==="PAID").length,icon:"✅",color:"#22c55e"},
  ];

  const MENUS = [
    {id:"overview",icon:<Icon.chart/>,label:"Overview"},
    {id:"products",icon:<Icon.box/>,label:"Produk"},
    {id:"orders",icon:<Icon.orders/>,label:"Pesanan"},
    {id:"catalogs",icon:<Icon.grid/>,label:"Katalog"},
  ];

  const statusColor = {PAID:"#22c55e",PENDING:"#f59e0b",EXPIRED:"#6b7280",FAILED:"#ef4444"};

  return (
    <div style={{display:"flex",minHeight:"calc(100vh - 60px)"}}>
      {/* Sidebar */}
      <div style={{
        width:220,background:"rgba(255,255,255,0.02)",
        borderRight:"1px solid rgba(255,255,255,0.06)",
        padding:"24px 16px",flexShrink:0
      }}>
        <div style={{fontSize:11,color:"rgba(255,255,255,0.3)",letterSpacing:"0.08em",marginBottom:16,paddingLeft:12}}>MENU</div>
        {MENUS.map(m=>(
          <button key={m.id} onClick={()=>setSection(m.id)} style={{
            display:"flex",alignItems:"center",gap:10,width:"100%",
            background:section===m.id?"rgba(245,158,11,0.12)":"transparent",
            border:"none",borderRadius:10,padding:"10px 12px",
            color:section===m.id?"#f59e0b":"rgba(255,255,255,0.5)",
            fontSize:14,cursor:"pointer",marginBottom:4,textAlign:"left",
            transition:"all 0.2s",fontFamily:"'DM Sans',sans-serif"
          }}>
            <span style={{opacity:0.8}}>{m.icon}</span>{m.label}
          </button>
        ))}
        <div style={{borderTop:"1px solid rgba(255,255,255,0.06)",marginTop:16,paddingTop:16}}>
          <button onClick={onLogout} style={{
            display:"flex",alignItems:"center",gap:10,width:"100%",
            background:"transparent",border:"none",borderRadius:10,
            padding:"10px 12px",color:"rgba(239,68,68,0.7)",
            fontSize:14,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"
          }}>
            <Icon.logout/> Keluar
          </button>
        </div>
      </div>

      {/* Main */}
      <div style={{flex:1,padding:"32px 24px",overflowY:"auto"}}>
        {section==="overview" && (
          <>
            <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:28,fontWeight:700,color:"white",marginBottom:6}}>Dashboard</h1>
            <p style={{color:"rgba(255,255,255,0.4)",fontSize:14,marginBottom:32}}>Selamat datang kembali, Admin 👋</p>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:16,marginBottom:32}}>
              {stats.map(s=>(
                <div key={s.label} style={{
                  background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.08)",
                  borderRadius:16,padding:20,position:"relative",overflow:"hidden"
                }}>
                  <div style={{position:"absolute",top:-20,right:-20,fontSize:60,opacity:0.06}}>{s.icon}</div>
                  <div style={{fontSize:11,color:"rgba(255,255,255,0.4)",marginBottom:8,textTransform:"uppercase",letterSpacing:"0.06em"}}>{s.label}</div>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:28,fontWeight:700,color:s.color}}>{s.value}</div>
                </div>
              ))}
            </div>
            {/* Recent orders */}
            <h2 style={{fontSize:16,fontWeight:700,color:"white",marginBottom:16}}>Pesanan Terbaru</h2>
            <div style={{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:16,overflow:"hidden"}}>
              {orders.slice(0,4).map((o,i)=>(
                <div key={o.id} style={{
                  display:"flex",alignItems:"center",gap:16,padding:"14px 20px",
                  borderBottom:i<3?"1px solid rgba(255,255,255,0.05)":"none"
                }}>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,color:"white",fontWeight:600}}>{o.buyer}</div>
                    <div style={{fontSize:11,color:"rgba(255,255,255,0.4)",fontFamily:"monospace"}}>{o.id}</div>
                  </div>
                  <div style={{fontSize:13,color:"rgba(255,255,255,0.5)",display:"none"}}>{o.product.substring(0,20)+"..."}</div>
                  <div style={{fontWeight:700,fontSize:13,color:"#fcd34d"}}>{fmt(o.amount)}</div>
                  <div style={{
                    fontSize:11,fontWeight:600,padding:"3px 10px",borderRadius:999,
                    background:`${statusColor[o.status]}18`,color:statusColor[o.status],
                    border:`1px solid ${statusColor[o.status]}30`
                  }}>{o.status}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {section==="products" && (
          <>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:28}}>
              <div>
                <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:26,fontWeight:700,color:"white",marginBottom:4}}>Kelola Produk</h1>
                <p style={{color:"rgba(255,255,255,0.4)",fontSize:13}}>{products.length} produk terdaftar</p>
              </div>
              <button style={{
                display:"flex",alignItems:"center",gap:6,
                background:"linear-gradient(135deg,#f59e0b,#ef4444)",
                border:"none",borderRadius:10,padding:"9px 18px",
                color:"white",fontSize:13,fontWeight:700,cursor:"pointer"
              }}><Icon.plus/>Tambah Produk</button>
            </div>
            <div style={{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:16,overflow:"hidden"}}>
              <div style={{display:"grid",gridTemplateColumns:"auto 1fr auto auto auto auto",
                gap:16,padding:"12px 20px",borderBottom:"1px solid rgba(255,255,255,0.07)",
                fontSize:11,color:"rgba(255,255,255,0.3)",textTransform:"uppercase",letterSpacing:"0.06em"}}>
                <span>Img</span><span>Nama</span><span>Katalog</span><span>Harga</span><span>Status</span><span>Aksi</span>
              </div>
              {products.map((p,i)=>(
                <div key={p.id} style={{
                  display:"grid",gridTemplateColumns:"auto 1fr auto auto auto auto",
                  gap:16,padding:"14px 20px",alignItems:"center",
                  borderBottom:i<products.length-1?"1px solid rgba(255,255,255,0.04)":"none"
                }}>
                  <div style={{fontSize:24}}>{p.image}</div>
                  <div>
                    <div style={{fontSize:13,color:"white",fontWeight:600}}>{p.name}</div>
                    <div style={{fontSize:11,color:"rgba(255,255,255,0.3)",marginTop:2,fontFamily:"monospace"}}>/{p.slug}</div>
                  </div>
                  <div style={{
                    fontSize:11,padding:"3px 8px",borderRadius:999,whiteSpace:"nowrap",
                    background:p.catalogId==="1"?"rgba(34,158,217,0.15)":"rgba(37,211,102,0.15)",
                    color:p.catalogId==="1"?"#22c55e":"#4ade80"
                  }}>{p.catalog}</div>
                  <div style={{fontWeight:700,fontSize:13,color:"#fcd34d",whiteSpace:"nowrap"}}>{fmt(p.price)}</div>
                  <div style={{
                    fontSize:11,padding:"3px 8px",borderRadius:999,
                    background:"rgba(34,197,94,0.12)",color:"#4ade80",border:"1px solid rgba(34,197,94,0.2)"
                  }}>Aktif</div>
                  <div style={{display:"flex",gap:6}}>
                    <button style={{background:"rgba(245,158,11,0.12)",border:"1px solid rgba(245,158,11,0.2)",
                      borderRadius:8,padding:"6px 8px",color:"#f59e0b",cursor:"pointer"}}><Icon.edit/></button>
                    <button style={{background:"rgba(239,68,68,0.1)",border:"1px solid rgba(239,68,68,0.2)",
                      borderRadius:8,padding:"6px 8px",color:"#f87171",cursor:"pointer"}}><Icon.trash/></button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {section==="orders" && (
          <>
            <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:26,fontWeight:700,color:"white",marginBottom:4}}>Kelola Pesanan</h1>
            <p style={{color:"rgba(255,255,255,0.4)",fontSize:13,marginBottom:28}}>{orders.length} total pesanan</p>
            <div style={{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:16,overflow:"hidden"}}>
              {orders.map((o,i)=>(
                <div key={o.id} style={{
                  display:"flex",alignItems:"center",gap:16,padding:"16px 20px",
                  borderBottom:i<orders.length-1?"1px solid rgba(255,255,255,0.04)":"none"
                }}>
                  <div style={{flex:1}}>
                    <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                      <span style={{fontSize:13,color:"white",fontWeight:600}}>{o.buyer}</span>
                      <span style={{fontSize:11,color:"rgba(255,255,255,0.3)",fontFamily:"monospace"}}>{o.id}</span>
                    </div>
                    <div style={{fontSize:12,color:"rgba(255,255,255,0.4)"}}>{o.email} · {o.product}</div>
                  </div>
                  <div style={{fontSize:13,fontWeight:700,color:"#fcd34d"}}>{fmt(o.amount)}</div>
                  <div style={{
                    fontSize:11,fontWeight:600,padding:"4px 12px",borderRadius:999,
                    background:`${statusColor[o.status]}18`,color:statusColor[o.status],
                    border:`1px solid ${statusColor[o.status]}30`
                  }}>{o.status}</div>
                  <button style={{background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",
                    borderRadius:8,padding:"6px 8px",color:"rgba(255,255,255,0.5)",cursor:"pointer"}}><Icon.eye/></button>
                </div>
              ))}
            </div>
          </>
        )}

        {section==="catalogs" && (
          <>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:28}}>
              <div>
                <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:26,fontWeight:700,color:"white",marginBottom:4}}>Kelola Katalog</h1>
                <p style={{color:"rgba(255,255,255,0.4)",fontSize:13}}>{CATALOGS.length} katalog terdaftar</p>
              </div>
              <button style={{
                display:"flex",alignItems:"center",gap:6,
                background:"linear-gradient(135deg,#f59e0b,#ef4444)",
                border:"none",borderRadius:10,padding:"9px 18px",
                color:"white",fontSize:13,fontWeight:700,cursor:"pointer"
              }}><Icon.plus/>Tambah Katalog</button>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:16}}>
              {CATALOGS.map(c=>(
                <div key={c.id} style={{
                  background:"rgba(255,255,255,0.03)",border:`1px solid ${c.color}25`,
                  borderRadius:16,padding:24
                }}>
                  <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:16}}>
                    <div style={{fontSize:32}}>{c.icon}</div>
                    <div>
                      <div style={{fontSize:16,fontWeight:700,color:"white"}}>{c.name}</div>
                      <div style={{fontSize:11,color:"rgba(255,255,255,0.35)",fontFamily:"monospace"}}>/{c.slug}</div>
                    </div>
                  </div>
                  <p style={{fontSize:13,color:"rgba(255,255,255,0.45)",marginBottom:16,lineHeight:1.6}}>{c.desc}</p>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <span style={{fontSize:12,color:"rgba(255,255,255,0.35)"}}>
                      {PRODUCTS.filter(p=>p.catalogId===c.id).length} produk
                    </span>
                    <div style={{display:"flex",gap:8}}>
                      <button style={{background:"rgba(245,158,11,0.12)",border:"1px solid rgba(245,158,11,0.2)",
                        borderRadius:8,padding:"6px 10px",color:"#f59e0b",cursor:"pointer",fontSize:12,display:"flex",alignItems:"center",gap:4}}>
                        <Icon.edit/> Edit
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// ─── MAIN APP ─────────────────────────────────────────────────
export default function App() {
  const [nav, setNav] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);
  const [toasts, setToasts] = useState([]);

  const addToast = (msg, type="success") => {
    const id = Date.now();
    setToasts(t=>[...t,{id,msg,type}]);
    setTimeout(()=>setToasts(t=>t.filter(x=>x.id!==id)),3500);
  };

  return (
    <div style={{
      minHeight:"100vh",
      background:"#0a0a0f",
      color:"white",
      fontFamily:"'DM Sans',system-ui,sans-serif"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap');
        *{margin:0;padding:0;box-sizing:border-box;}
        ::placeholder{color:rgba(255,255,255,0.2)!important;}
        input{color-scheme:dark;}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
        @keyframes float{0%{transform:translateY(0)}100%{transform:translateY(-12px)}}
        @keyframes slideIn{from{transform:translateX(20px);opacity:0}to{transform:none;opacity:1}}
        ::-webkit-scrollbar{width:6px;background:transparent}
        ::-webkit-scrollbar-thumb{background:rgba(245,158,11,0.2);border-radius:99px}
      `}</style>

      <Toast toasts={toasts}/>

      {nav==="admin" && !adminLoggedIn ? (
        <AdminLogin onLogin={()=>setAdminLoggedIn(true)}/>
      ) : nav==="admin" && adminLoggedIn ? (
        <>
          <Navbar nav={nav} setNav={setNav}/>
          <AdminDashboard onLogout={()=>{setAdminLoggedIn(false);setNav("home");}}/>
        </>
      ) : (
        <>
          <Navbar nav={nav} setNav={setNav}/>
          {nav==="home" && <HomePage setNav={setNav} setSelectedProduct={setSelectedProduct}/>}
          {nav==="catalog" && <CatalogPage setSelectedProduct={setSelectedProduct} setNav={setNav}/>}
          {nav==="product" && <ProductPage product={selectedProduct} setNav={setNav} addToast={addToast}/>}
        </>
      )}
    </div>
  );
}
