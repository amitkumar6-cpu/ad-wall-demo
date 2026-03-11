
import { useState, useEffect, useRef } from "react";

const AdWallDemo = () => {
  const [phase, setPhase] = useState("reading");
  const [countdown, setCountdown] = useState(15);
  const [adProgress, setAdProgress] = useState(0);
  const [canSkip, setCanSkip] = useState(false);
  const [skipped, setSkipped] = useState(false);
  const timerRef = useRef(null);

  const startAd = () => {
    setPhase("watching");
    setCountdown(15);
    setAdProgress(0);
    setCanSkip(false);
    setSkipped(false);
  };

  useEffect(() => {
    if (phase !== "watching") return;
    timerRef.current = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) { clearInterval(timerRef.current); setPhase("unlocked"); return 0; }
        if (c === 10) setCanSkip(true);
        return c - 1;
      });
      setAdProgress((p) => Math.min(p + 100 / 15, 100));
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [phase]);

  const handleSkip = () => { clearInterval(timerRef.current); setSkipped(true); setPhase("gate"); };
  const scrollRef = useRef(null);
  useEffect(() => { if (phase === "gate" && scrollRef.current) scrollRef.current.scrollIntoView({ behavior: "smooth", block: "center" }); }, [phase]);

  const lockedContent = (
    <>
      <p style={{fontSize:16,lineHeight:1.8,color:"#2d2d2d",marginBottom:18,fontWeight:300}}>The Reserve Bank of India's decision comes amid growing pressure from global investors who have been closely watching the rupee's trajectory. <strong>Governor Sanjay Malhotra</strong> signaled that the central bank's primary concern remains anchoring inflation expectations while supporting an economy that grew at 6.4% in the last fiscal year.</p>
      <p style={{fontSize:16,lineHeight:1.8,color:"#2d2d2d",marginBottom:18,fontWeight:300}}>Market analysts at Goldman Sachs and Morgan Stanley both revised their year-end forecasts, with most expecting at least two more rate adjustments before December. The bond markets responded swiftly, with the 10-year yield falling 12 basis points to its lowest level since February.</p>
      <p style={{fontSize:16,lineHeight:1.8,color:"#2d2d2d",marginBottom:18,fontWeight:300}}>Corporate India welcomed the development, with the CII noting that lower borrowing costs would provide critical relief to mid-sized enterprises. The BSE Sensex added 847 points in afternoon trade.</p>
    </>
  );

  return (
    <div style={{fontFamily:"Georgia,serif",background:"#faf9f7",minHeight:"100vh"}}>
      {/* Topbar */}
      <div style={{background:"#e8001c",color:"white",padding:"0 20px",display:"flex",alignItems:"center",justifyContent:"space-between",height:48,position:"sticky",top:0,zIndex:100,boxShadow:"0 2px 8px rgba(0,0,0,0.2)"}}>
        <div style={{fontSize:22,fontWeight:700,letterSpacing:"-0.5px"}}>Times of India</div>
        <div style={{display:"flex",gap:20,fontSize:12,fontWeight:500}}>
          {["India","World","Business","Tech","Sports"].map(n=><span key={n} style={{cursor:"pointer"}}>{n}</span>)}
        </div>
      </div>

      {/* Article */}
      <div style={{maxWidth:700,margin:"0 auto",padding:"32px 20px 60px"}}>
        <div style={{fontSize:11,fontWeight:600,color:"#e8001c",letterSpacing:"1.5px",textTransform:"uppercase",marginBottom:12}}>Business · Economy</div>
        <h1 style={{fontSize:"clamp(24px,4vw,34px)",fontWeight:700,color:"#1a1a1a",lineHeight:1.25,marginBottom:14}}>RBI Cuts Repo Rate by 25 bps in Surprise Move; Markets Rally Sharply</h1>
        <div style={{fontSize:12,color:"#888",marginBottom:24,display:"flex",gap:16,alignItems:"center",flexWrap:"wrap"}}>
          <span>Priya Nambiar, ET Bureau</span><span>·</span><span>March 10, 2026, 11:42 IST</span><span>·</span><span>4 min read</span>
        </div>

        <div style={{width:"100%",height:240,background:"linear-gradient(135deg,#1a3a6b,#c8102e)",borderRadius:4,marginBottom:8,display:"flex",alignItems:"center",justifyContent:"center",color:"rgba(255,255,255,0.4)",fontSize:13}}>[ Article Image Placeholder ]</div>
        <div style={{fontSize:11,color:"#999",marginBottom:24,fontStyle:"italic"}}>RBI Governor Sanjay Malhotra addressing the press conference in Mumbai.</div>

        <p style={{fontSize:16,lineHeight:1.8,color:"#2d2d2d",marginBottom:18,fontWeight:300}}>The <strong>Reserve Bank of India</strong> on Monday delivered a surprise 25-basis-point cut to its benchmark repo rate, bringing it to 6.00%, triggering the sharpest single-day rally in the Sensex in over four months. The Monetary Policy Committee voted 5-1 in favour.</p>
        <p style={{fontSize:16,lineHeight:1.8,color:"#2d2d2d",marginBottom:18,fontWeight:300}}>The decision marks a decisive shift after eighteen months of holding rates steady, signaling confidence that retail inflation — which touched a 14-month low of 4.1% in January — has durably moderated within the 2–6% comfort band.</p>

        <div style={{borderLeft:"3px solid #e8001c",padding:"12px 20px",margin:"24px 0",fontSize:18,fontStyle:"italic",color:"#333",background:"#fff8f8"}}>"We are in a position today where the data gives us confidence to support growth without compromising on price stability." — Governor Malhotra</div>

        <p style={{fontSize:16,lineHeight:1.8,color:"#2d2d2d",marginBottom:18,fontWeight:300}}>The rate cut is expected to lower EMIs on home, auto, and personal loans for millions of borrowers. HDFC Bank, ICICI Bank, and Kotak Mahindra indicated they would pass on the benefit within the fortnight.</p>

        {/* Inline Ad */}
        <div style={{background:"linear-gradient(90deg,#1a1a2e,#16213e)",borderRadius:8,padding:"14px 18px",margin:"28px 0",display:"flex",alignItems:"center",gap:14,border:"1px solid rgba(255,255,255,0.06)"}}>
          <div><div style={{fontSize:9,color:"#666",letterSpacing:1,textTransform:"uppercase"}}>Advertisement</div><div style={{fontSize:18,color:"#ffc800",fontWeight:700}}>HDFC Bank</div></div>
          <div style={{flex:1,fontSize:12,color:"rgba(255,255,255,0.6)"}}>Home Loans from 8.35% p.a. — Apply Now</div>
          <button style={{background:"#ffc800",color:"#000",border:"none",padding:"8px 16px",borderRadius:5,fontSize:12,fontWeight:700,cursor:"pointer"}}>Apply</button>
        </div>

        <div style={{fontSize:20,fontWeight:700,color:"#1a1a1a",margin:"28px 0 12px"}}>What changes for borrowers?</div>
        <p style={{fontSize:16,lineHeight:1.8,color:"#2d2d2d",marginBottom:18,fontWeight:300}}>For a ₹50 lakh home loan with a 20-year tenure, the EMI reduction could be ₹800–₹1,200 per month depending on the lender's spread. Floating-rate borrowers will see the benefit automatically.</p>

        {/* Gate / Unlocked */}
        {phase !== "unlocked" ? (
          <div ref={scrollRef}>
            <div style={{position:"relative",overflow:"hidden",maxHeight:160}}>
              <div style={{filter:"blur(3.5px)",userSelect:"none",pointerEvents:"none"}}>{lockedContent}</div>
              <div style={{position:"absolute",bottom:0,left:0,right:0,height:160,background:"linear-gradient(to bottom,rgba(250,249,247,0),rgba(250,249,247,0.97))"}}/>
            </div>
            <div style={{background:"#fff",border:"1.5px solid #e8e8e8",borderRadius:12,padding:"32px 28px",marginTop:12,boxShadow:"0 8px 40px rgba(0,0,0,0.08)",textAlign:"center"}}>
              <div style={{width:52,height:52,background:"#fff5f5",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px",fontSize:24}}>🔒</div>
              <div style={{fontSize:20,fontWeight:700,color:"#1a1a1a",marginBottom:8}}>You've reached the end of your free preview</div>
              <div style={{fontSize:13.5,color:"#666",lineHeight:1.6,marginBottom:24}}>Read the full story — analyst forecasts, sector-wise impact, and expert views — for free by watching a short ad.</div>
              <div style={{display:"flex",gap:12,flexWrap:"wrap",justifyContent:"center"}}>
                <button onClick={startAd} style={{background:"#e8001c",color:"white",border:"none",padding:"14px 28px",borderRadius:8,fontSize:14,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:8,boxShadow:"0 4px 16px rgba(232,0,28,0.3)"}}>▶ Watch a 15-sec ad — Unlock Free</button>
                <button style={{background:"#fff",color:"#333",border:"1.5px solid #ddd",padding:"14px 28px",borderRadius:8,fontSize:14,fontWeight:500,cursor:"pointer"}}>TOI+ Subscribe — ₹99/mo</button>
              </div>
              <div style={{fontSize:11,color:"#aaa",marginTop:16}}>No signup required · Ad-supported free access</div>
              {skipped && <div style={{fontSize:12,color:"#e8001c",marginTop:12,fontWeight:500}}>⚠ Ad skipped — please watch the full ad to unlock.</div>}
            </div>
          </div>
        ) : (
          <>
            <div style={{background:"linear-gradient(135deg,#0a5c2b,#157a3c)",color:"white",padding:"14px 20px",borderRadius:10,display:"flex",alignItems:"center",gap:12,marginBottom:20,boxShadow:"0 4px 20px rgba(21,122,60,0.3)"}}>
              <span style={{fontSize:22}}>✅</span>
              <div><div style={{fontSize:14,fontWeight:600}}>Article Unlocked — Thank you!</div><div style={{fontSize:12,opacity:0.85,marginTop:2}}>You've earned full access by watching the ad.</div></div>
            </div>
            {lockedContent}
          </>
        )}
      </div>

      {/* Ad Overlay */}
      {phase === "watching" && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.85)",zIndex:999,display:"flex",alignItems:"center",justifyContent:"center"}}>
          <div style={{width:"min(420px,92vw)",background:"#0d0d0d",borderRadius:16,overflow:"hidden",boxShadow:"0 24px 80px rgba(0,0,0,0.6)"}}>
            <div style={{padding:"12px 16px",background:"#1a1a1a",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <span style={{fontSize:10,color:"#888",letterSpacing:1,textTransform:"uppercase"}}>Advertisement · Rewarded</span>
              <span style={{fontSize:12,color:"#fff",fontWeight:600,background:"rgba(255,255,255,0.1)",padding:"4px 10px",borderRadius:20}}>Unlocks in {countdown}s</span>
            </div>
            <div style={{height:240,background:"linear-gradient(145deg,#0f2027,#203a43,#2c5364)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:8}}>
              <div style={{fontSize:28,color:"#ffc800",fontWeight:700}}>GoldFinity™</div>
              <div style={{fontSize:13,color:"rgba(255,255,255,0.7)"}}>India's #1 Digital Gold Investment Platform</div>
              <button style={{marginTop:8,background:"#ffc800",color:"#000",border:"none",padding:"10px 22px",borderRadius:6,fontSize:13,fontWeight:700,cursor:"pointer"}}>Start Investing →</button>
            </div>
            <div style={{height:4,background:"#2a2a2a"}}><div style={{height:"100%",background:"linear-gradient(90deg,#e8001c,#ff6b35)",width:`${adProgress}%`,transition:"width 0.8s linear"}}/></div>
            <div style={{padding:"14px 16px",background:"#111",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <span style={{fontSize:12,color:"#666"}}>🔓 Watching unlocks full article</span>
              <button onClick={canSkip ? handleSkip : undefined} disabled={!canSkip} style={{fontSize:12,color:"#fff",background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.15)",padding:"6px 14px",borderRadius:6,cursor:canSkip?"pointer":"not-allowed",opacity:canSkip?1:0.3}}>
                {canSkip ? "Skip Ad ›" : `Skip in ${countdown - 5}s`}
              </button>
            </div>
          </div>
        </div>
      )}

      <div style={{position:"fixed",bottom:16,right:16,background:"#1a1a1a",color:"#ffc800",fontSize:10,fontWeight:600,letterSpacing:1,textTransform:"uppercase",padding:"6px 12px",borderRadius:20,zIndex:200}}>Ad Wall Demo</div>
    </div>
  );
};

export default AdWallDemo;