// Auto-extracted from the original static index.html to preserve the exact design.
export const HOME_STYLE = `

  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@200;300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');

  :root{
    --bg:#f6f8f9;
    --bg-soft:#eef3f4;
    --ink:#0c2a2e;
    --ink-soft:#3c5d61;
    --ink-faint:#7c989c;
    --teal:#0bb8a6;
    --teal-deep:#067a73;
    --coral:#ff6a5a;
    --coral-soft:#ff8c7e;
    --line:rgba(12,42,46,.10);
    --white:#ffffff;
    --display:'Sora',sans-serif;
    --alt:'Space Grotesk',sans-serif;
    --mono:'IBM Plex Mono',monospace;
  }

  *{box-sizing:border-box;margin:0;padding:0;}
  html{scroll-behavior:smooth;}
  body{
    background:var(--bg);
    color:var(--ink);
    font-family:var(--display);
    -webkit-font-smoothing:antialiased;
    overflow-x:hidden;
    line-height:1.5;
  }
  ::selection{background:var(--coral);color:#fff;}

  /* ===== fixed 3D canvas ===== */
  #scene{position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;}
  /* keeps the helix from sitting under body text once you scroll past the hero */
  #scene-mask{position:fixed;inset:0;z-index:1;pointer-events:none;opacity:0;transition:opacity .5s;
    background:linear-gradient(180deg,rgba(246,248,249,0) 0%,rgba(246,248,249,.78) 22%,rgba(246,248,249,.78) 100%);}
  #scene-mask.on{opacity:1;}

  .page{position:relative;z-index:2;}
  .wrap{max-width:1240px;margin:0 auto;padding:0 36px;}

  /* ===== custom cursor dot ===== */
  #cursor{position:fixed;width:18px;height:18px;border:1.5px solid var(--teal-deep);border-radius:50%;
    z-index:200;pointer-events:none;transform:translate(-50%,-50%);transition:width .25s,height .25s,background .25s,border-color .25s;mix-blend-mode:normal;}
  #cursor.big{width:54px;height:54px;background:rgba(11,184,166,.12);border-color:var(--teal);}
  @media(max-width:820px){#cursor{display:none;}}

  /* ===== nav ===== */
  .nav{position:fixed;top:0;left:0;right:0;z-index:100;display:flex;justify-content:space-between;align-items:center;
    padding:20px 36px;transition:background .3s,box-shadow .3s,padding .3s;}
  .nav.scrolled{background:rgba(246,248,249,.82);backdrop-filter:blur(14px);box-shadow:0 1px 0 var(--line);padding:14px 36px;}
  .logo{font-family:var(--display);font-weight:700;font-size:18px;letter-spacing:-.01em;display:flex;align-items:center;gap:10px;}
  .logo .pulse{width:11px;height:11px;border-radius:50%;background:var(--coral);box-shadow:0 0 0 0 rgba(255,106,90,.6);animation:pulse 2.4s infinite;}
  @keyframes pulse{0%{box-shadow:0 0 0 0 rgba(255,106,90,.5);}70%{box-shadow:0 0 0 12px rgba(255,106,90,0);}100%{box-shadow:0 0 0 0 rgba(255,106,90,0);}}
  .navlinks{display:flex;gap:34px;font-family:var(--mono);font-size:15px;letter-spacing:.03em;}
  .navlinks a{color:var(--ink-soft);text-decoration:none;position:relative;transition:color .2s;}
  .navlinks a::after{content:"";position:absolute;left:0;bottom:-5px;width:0;height:1.5px;background:var(--teal);transition:width .25s;}
  .navlinks a:hover{color:var(--ink);}
  .navlinks a:hover::after{width:100%;}
  @media(max-width:820px){.navlinks{display:none;}}

  /* ===== hero ===== */
  .hero{min-height:100vh;display:flex;flex-direction:column;justify-content:center;position:relative;padding-top:80px;}
  .hero-eyebrow{font-family:var(--mono);font-size:13px;letter-spacing:.18em;text-transform:uppercase;color:var(--teal-deep);
    margin-bottom:30px;overflow:hidden;}
  .hero-eyebrow span{display:inline-block;}
  h1.mega{font-family:var(--display);font-weight:300;font-size:clamp(46px,9vw,128px);line-height:.96;letter-spacing:-.035em;max-width:13ch;}
  h1.mega .row{overflow:hidden;display:block;}
  h1.mega .row span{display:inline-block;will-change:transform;}
  h1.mega b{font-weight:700;}
  h1.mega .tealword{color:var(--teal-deep);font-style:normal;position:relative;}
  h1.mega .coralword{color:var(--coral);font-weight:700;}
  .hero-sub{font-family:var(--display);font-weight:300;font-size:clamp(17px,2vw,23px);color:var(--ink-soft);
    max-width:36ch;margin-top:36px;line-height:1.55;}
  .hero-cta{display:flex;gap:16px;margin-top:44px;flex-wrap:wrap;}
  .btn{font-family:var(--alt);font-weight:500;font-size:15px;padding:16px 30px;border-radius:100px;text-decoration:none;
    display:inline-flex;align-items:center;gap:10px;transition:transform .25s,box-shadow .25s,background .25s;cursor:none;}
  .btn-primary{background:var(--teal-deep);color:#fff;box-shadow:0 10px 30px -10px rgba(6,122,115,.6);}
  .btn-primary:hover{transform:translateY(-3px);box-shadow:0 18px 44px -12px rgba(6,122,115,.7);}
  .btn-ghost{background:transparent;color:var(--ink);border:1.5px solid var(--line);}
  .btn-ghost:hover{border-color:var(--teal);color:var(--teal-deep);transform:translateY(-3px);}
  .hero-scrollhint{position:absolute;bottom:34px;left:36px;font-family:var(--mono);font-size:11px;letter-spacing:.16em;
    text-transform:uppercase;color:var(--ink-faint);display:flex;align-items:center;gap:12px;}
  .hero-scrollhint .ln{width:46px;height:1px;background:var(--ink-faint);position:relative;overflow:hidden;}
  .hero-scrollhint .ln::after{content:"";position:absolute;inset:0;background:var(--teal);animation:slidein 2s infinite;}
  @keyframes slidein{0%{transform:translateX(-100%);}100%{transform:translateX(100%);}}

  /* reveal util */
  .reveal{opacity:0;transform:translateY(40px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1);}
  .reveal.in{opacity:1;transform:none;}
  .reveal.d1{transition-delay:.08s;}.reveal.d2{transition-delay:.16s;}.reveal.d3{transition-delay:.24s;}.reveal.d4{transition-delay:.32s;}

  /* ===== section frame ===== */
  section{position:relative;z-index:2;padding:160px 0;}
  .sec-head{display:flex;align-items:flex-end;justify-content:space-between;gap:30px;margin-bottom:70px;flex-wrap:wrap;}
  .sec-tag{font-family:var(--mono);font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:var(--coral);
    display:flex;align-items:center;gap:12px;margin-bottom:20px;}
  .sec-tag::before{content:"";width:32px;height:1.5px;background:var(--coral);}
  h2.title{font-family:var(--display);font-weight:300;font-size:clamp(32px,5vw,64px);letter-spacing:-.025em;line-height:1.02;}
  h2.title b{font-weight:700;}
  h2.title .tl{color:var(--teal-deep);}
  .sec-lead{font-family:var(--display);font-weight:300;font-size:18px;color:var(--ink-soft);max-width:40ch;line-height:1.6;}

  /* ===== pipeline (horizontal, animated counters) ===== */
  .pipe{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;}
  @media(max-width:860px){.pipe{grid-template-columns:1fr;}}
  .pcard{background:var(--white);border-radius:24px;padding:40px 34px;position:relative;overflow:hidden;
    box-shadow:0 24px 60px -34px rgba(12,42,46,.4);transition:transform .4s cubic-bezier(.2,.7,.2,1),box-shadow .4s;}
  .pcard:hover{transform:translateY(-10px);box-shadow:0 40px 80px -36px rgba(12,42,46,.45);}
  .pcard::before{content:"";position:absolute;top:0;left:0;right:0;height:4px;background:linear-gradient(90deg,var(--teal),var(--coral));transform:scaleX(0);transform-origin:left;transition:transform .5s;}
  .pcard:hover::before{transform:scaleX(1);}
  .pstage{font-family:var(--mono);font-size:12px;color:var(--teal-deep);letter-spacing:.1em;}
  .pcard h3{font-family:var(--display);font-weight:700;font-size:30px;margin:16px 0 4px;letter-spacing:-.02em;}
  .pcap{font-family:var(--mono);font-size:11px;text-transform:uppercase;letter-spacing:.12em;color:var(--coral);margin-bottom:18px;}
  .pcard p{color:var(--ink-soft);font-size:15.5px;line-height:1.68;font-weight:300;}
  .pnum{position:absolute;right:26px;bottom:18px;font-family:var(--display);font-weight:800;font-size:80px;color:var(--bg-soft);line-height:1;z-index:0;}

  /* ===== products ===== */
  .prod{display:grid;gap:24px;}
  .pfeature{background:var(--white);border-radius:28px;padding:0;overflow:hidden;display:grid;grid-template-columns:1.1fr .9fr;
    box-shadow:0 30px 70px -40px rgba(12,42,46,.4);}
  @media(max-width:860px){.pfeature{grid-template-columns:1fr;}}
  .pfeature .pf-body{padding:48px 44px;}
  .pf-badge{display:inline-flex;align-items:center;gap:8px;font-family:var(--mono);font-size:11px;letter-spacing:.1em;text-transform:uppercase;
    color:var(--teal-deep);background:rgba(11,184,166,.1);padding:7px 14px;border-radius:100px;margin-bottom:24px;}
  .pfeature h3{font-family:var(--display);font-weight:700;font-size:38px;letter-spacing:-.02em;margin-bottom:10px;}
  .pf-meta{font-family:var(--mono);font-size:12px;color:var(--ink-faint);margin-bottom:22px;}
  .pfeature p{color:var(--ink-soft);font-size:16px;line-height:1.7;font-weight:300;margin-bottom:30px;}
  .pf-link{font-family:var(--alt);font-weight:600;font-size:15px;color:var(--coral);text-decoration:none;display:inline-flex;gap:8px;align-items:center;transition:gap .25s;cursor:none;}
  .pf-link:hover{gap:14px;}
  .pf-visual{background:linear-gradient(150deg,#063e3a,#0bb8a6 80%);position:relative;overflow:hidden;min-height:300px;}
  .pf-visual.coralgrad{background:linear-gradient(150deg,#7a2d24,#ff6a5a 85%);}
  .pf-visual canvas{position:absolute;inset:0;}
  .pf-glyph{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
    font-family:var(--mono);color:rgba(255,255,255,.92);font-size:13px;line-height:1.5;white-space:pre;text-shadow:0 2px 20px rgba(0,0,0,.3);}
  .pf-shot{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top center;display:block;}

  .tools{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:24px;}
  @media(max-width:860px){.tools{grid-template-columns:1fr 1fr;}}
  .tool{background:var(--white);border-radius:18px;padding:24px 22px;box-shadow:0 18px 44px -34px rgba(12,42,46,.4);
    transition:transform .3s,box-shadow .3s;position:relative;overflow:hidden;}
  .tool:hover{transform:translateY(-6px);box-shadow:0 30px 60px -34px rgba(12,42,46,.45);}
  .tool .ti{width:40px;height:40px;border-radius:12px;background:linear-gradient(140deg,var(--teal),var(--teal-deep));margin-bottom:16px;
    display:flex;align-items:center;justify-content:center;color:#fff;font-family:var(--mono);font-size:14px;font-weight:600;}
  .tool:nth-child(2) .ti{background:linear-gradient(140deg,var(--coral-soft),var(--coral));}
  .tool:nth-child(3) .ti{background:linear-gradient(140deg,#5ad1c4,var(--teal-deep));}
  .tool:nth-child(4) .ti{background:linear-gradient(140deg,#ffb199,var(--coral));}
  .tool .tn{font-family:var(--display);font-weight:600;font-size:17px;margin-bottom:6px;}
  .tool .td{font-family:var(--mono);font-size:11.5px;color:var(--ink-faint);letter-spacing:.03em;}

  /* ===== research ===== */
  .pubrow{display:grid;grid-template-columns:84px 1fr auto;gap:28px;padding:30px 8px;border-top:1px solid var(--line);
    align-items:baseline;transition:background .3s,padding-left .3s;border-radius:14px;position:relative;}
  @media(max-width:720px){.pubrow{grid-template-columns:1fr;gap:10px;}}
  .pubrow:hover{background:var(--white);padding-left:24px;box-shadow:0 20px 50px -38px rgba(12,42,46,.45);}
  .pubrow:last-child{border-bottom:1px solid var(--line);}
  .pubrow .py{font-family:var(--mono);font-size:14px;color:var(--teal-deep);}
  .pubrow .pt{font-family:var(--display);font-weight:500;font-size:19px;line-height:1.35;letter-spacing:-.01em;}
  .pubrow .pj{font-family:var(--mono);font-size:12px;color:var(--ink-faint);margin-top:8px;}
  .pubrow .pif{font-family:var(--mono);font-size:12px;color:var(--coral);white-space:nowrap;font-weight:500;}

  /* counters strip */
  .counters{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-top:80px;}
  @media(max-width:720px){.counters{grid-template-columns:1fr 1fr;}}
  .counter{text-align:left;}
  .counter .cn{font-family:var(--display);font-weight:200;font-size:clamp(48px,7vw,88px);letter-spacing:-.04em;line-height:1;
    background:linear-gradient(120deg,var(--teal-deep),var(--coral));-webkit-background-clip:text;background-clip:text;color:transparent;}
  .counter .cl{font-family:var(--mono);font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-faint);margin-top:14px;}

  /* ===== contact ===== */
  .contact{text-align:center;padding:200px 0 160px;}
  .contact h2{font-family:var(--display);font-weight:300;font-size:clamp(40px,8vw,108px);letter-spacing:-.04em;line-height:.98;}
  .contact h2 b{font-weight:700;}
  .contact h2 .g{background:linear-gradient(120deg,var(--teal-deep),var(--coral));-webkit-background-clip:text;background-clip:text;color:transparent;}
  .contact .clinks{display:flex;gap:14px;justify-content:center;margin-top:48px;flex-wrap:wrap;}
  .clink{font-family:var(--alt);font-weight:500;font-size:14px;padding:13px 24px;border-radius:100px;border:1.5px solid var(--line);
    text-decoration:none;color:var(--ink);transition:all .25s;cursor:none;}
  .clink:hover{background:var(--ink);color:#fff;border-color:var(--ink);transform:translateY(-3px);}

  footer{position:relative;z-index:2;padding:50px 0;border-top:1px solid var(--line);}
  .foot{display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap;font-family:var(--mono);font-size:11.5px;color:var(--ink-faint);letter-spacing:.03em;}
  .foot-links{display:flex;gap:22px;font-family:var(--mono);font-size:11.5px;letter-spacing:.03em;}
  .foot-links a{color:var(--ink-soft);text-decoration:none;position:relative;transition:color .2s;}
  .foot-links a::after{content:"";position:absolute;left:0;bottom:-4px;width:0;height:1.5px;background:var(--teal);transition:width .25s;}
  .foot-links a:hover{color:var(--ink);}
  .foot-links a:hover::after{width:100%;}

  /* ===== clickable research pipeline card ===== */
  .pcard.clickable{cursor:pointer;}
  .pcard .pmore{position:absolute;left:34px;bottom:22px;font-family:var(--alt);font-weight:600;font-size:13.5px;
    color:var(--coral);display:inline-flex;align-items:center;gap:8px;transition:gap .25s;z-index:2;}
  .pcard.clickable:hover .pmore{gap:14px;}
  .pcard .pmore span{transition:transform .25s;}

  /* ===== full-screen research overlay ===== */
  .rfull{position:fixed;inset:0;z-index:300;background:var(--bg);overflow-y:auto;
    opacity:0;visibility:hidden;transition:opacity .45s ease;}
  .rfull.open{opacity:1;visibility:visible;}
  .rfull-inner{max-width:1000px;margin:0 auto;padding:88px 36px 120px;}
  .rfull-top{display:flex;justify-content:space-between;align-items:center;position:sticky;top:0;
    background:rgba(246,248,249,.9);backdrop-filter:blur(14px);margin:-88px -36px 0;padding:22px 36px;z-index:5;border-bottom:1px solid var(--line);}
  .rfull-top .rlogo{font-family:var(--display);font-weight:700;font-size:16px;display:flex;align-items:center;gap:10px;}
  .rfull-top .rlogo .pulse{width:10px;height:10px;border-radius:50%;background:var(--coral);}
  .rclose{font-family:var(--mono);font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink);
    background:transparent;border:1.5px solid var(--line);border-radius:100px;padding:11px 22px;cursor:pointer;transition:all .25s;
    display:inline-flex;align-items:center;gap:9px;}
  .rclose:hover{background:var(--ink);color:#fff;border-color:var(--ink);}
  .rfull h1{font-family:var(--display);font-weight:300;font-size:clamp(38px,6vw,72px);letter-spacing:-.03em;line-height:1;margin:56px 0 18px;}
  .rfull h1 b{font-weight:700;}
  .rfull h1 .tl{color:var(--teal-deep);}
  .rfull .rlead{font-family:var(--display);font-weight:300;font-size:18px;color:var(--ink-soft);max-width:60ch;line-height:1.6;margin-bottom:26px;}
  .rmeta{display:flex;gap:26px;flex-wrap:wrap;font-family:var(--mono);font-size:12px;color:var(--ink-faint);letter-spacing:.03em;
    border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:20px 0;margin-bottom:60px;}
  .rmeta b{color:var(--teal-deep);font-weight:500;}
  .rgroup{margin-bottom:64px;}
  .rgroup-tag{font-family:var(--mono);font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:var(--coral);
    display:flex;align-items:center;gap:12px;margin-bottom:8px;}
  .rgroup-tag::before{content:"";width:32px;height:1.5px;background:var(--coral);}
  .rgroup-tag .cnt{color:var(--ink-faint);letter-spacing:.05em;}
  .ritem{display:grid;grid-template-columns:76px 1fr auto;gap:26px;padding:26px 8px;border-top:1px solid var(--line);
    align-items:baseline;border-radius:14px;transition:background .3s,padding-left .3s;}
  .ritem:hover{background:var(--white);padding-left:22px;box-shadow:0 20px 50px -38px rgba(12,42,46,.45);}
  .ritem:last-child{border-bottom:1px solid var(--line);}
  @media(max-width:720px){.ritem{grid-template-columns:1fr;gap:10px;}}
  .ritem .ry{font-family:var(--mono);font-size:14px;color:var(--teal-deep);}
  .ritem .rt{font-family:var(--display);font-weight:500;font-size:18.5px;line-height:1.36;letter-spacing:-.01em;}
  .ritem .rj{font-family:var(--mono);font-size:12px;color:var(--ink-faint);margin-top:8px;line-height:1.6;}
  .ritem .rj a{color:var(--teal-deep);text-decoration:none;border-bottom:1px solid var(--line);transition:border-color .2s;}
  .ritem .rj a:hover{border-color:var(--teal);}
  .ritem .rif{font-family:var(--mono);font-size:12px;color:var(--coral);white-space:nowrap;font-weight:500;}
  .ritem .rif.rev{color:var(--ink-faint);}

  /* ===== tools grid inside overlay ===== */
  .tgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:20px;}
  @media(max-width:720px){.tgrid{grid-template-columns:1fr;}}
  .tcard2{background:var(--white);border-radius:20px;padding:30px 28px;position:relative;overflow:hidden;text-decoration:none;color:inherit;
    box-shadow:0 24px 60px -40px rgba(12,42,46,.4);transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s;display:block;}
  .tcard2:hover{transform:translateY(-8px);box-shadow:0 40px 80px -40px rgba(12,42,46,.45);}
  .tcard2::before{content:"";position:absolute;top:0;left:0;right:0;height:4px;background:linear-gradient(90deg,var(--teal),var(--coral));transform:scaleX(0);transform-origin:left;transition:transform .5s;}
  .tcard2:hover::before{transform:scaleX(1);}
  .tcard2 .tbadge{width:44px;height:44px;border-radius:13px;background:linear-gradient(140deg,var(--teal),var(--teal-deep));
    display:flex;align-items:center;justify-content:center;color:#fff;font-family:var(--mono);font-size:15px;font-weight:600;margin-bottom:18px;}
  .tcard2:nth-child(4n+2) .tbadge{background:linear-gradient(140deg,var(--coral-soft),var(--coral));}
  .tcard2:nth-child(4n+3) .tbadge{background:linear-gradient(140deg,#5ad1c4,var(--teal-deep));}
  .tcard2:nth-child(4n) .tbadge{background:linear-gradient(140deg,#ffb199,var(--coral));}
  .tcard2 .tname{font-family:var(--display);font-weight:700;font-size:21px;letter-spacing:-.01em;margin-bottom:8px;}
  .tcard2 .tdesc{font-family:var(--display);font-weight:300;font-size:15px;color:var(--ink-soft);line-height:1.6;margin-bottom:18px;}
  .tcard2 .tlaunch{font-family:var(--alt);font-weight:600;font-size:13.5px;color:var(--coral);display:inline-flex;align-items:center;gap:8px;transition:gap .25s;}
  .tcard2:hover .tlaunch{gap:14px;}
  .tcard2.soon{opacity:.6;pointer-events:none;}
  .tcard2.soon .tbadge{background:linear-gradient(140deg,#b9c9c8,#8ea6a4);}
  .tcard2.soon .tlaunch{color:var(--ink-faint);}

  /* ===== product cards inside overlay ===== */
  .prodgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:20px;}
  @media(max-width:720px){.prodgrid{grid-template-columns:1fr;}}
  .pcard3{background:var(--white);border-radius:20px;padding:32px 30px;position:relative;overflow:hidden;
    box-shadow:0 24px 60px -40px rgba(12,42,46,.4);transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s;display:flex;flex-direction:column;}
  .pcard3:hover{transform:translateY(-8px);box-shadow:0 40px 80px -40px rgba(12,42,46,.45);}
  .pcard3::before{content:"";position:absolute;top:0;left:0;right:0;height:4px;background:linear-gradient(90deg,var(--teal),var(--coral));transform:scaleX(0);transform-origin:left;transition:transform .5s;}
  .pcard3:hover::before{transform:scaleX(1);}
  .pcard3 .phead{display:flex;align-items:center;gap:16px;margin-bottom:20px;}
  .picon{width:66px;height:66px;border-radius:16px;object-fit:cover;flex-shrink:0;
    box-shadow:0 12px 26px -12px rgba(12,42,46,.55);border:1px solid var(--line);}
  .picon-qr{width:66px;height:66px;border-radius:16px;flex-shrink:0;display:flex;align-items:center;justify-content:center;
    background:linear-gradient(150deg,#7a2d24,#ff6a5a 90%);box-shadow:0 12px 26px -12px rgba(122,45,36,.6);}
  .pcard3 .ptag{font-family:var(--mono);font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--teal-deep);
    background:rgba(11,184,166,.1);padding:5px 12px;border-radius:100px;display:inline-block;margin-top:9px;}
  .pcard3 .ptag.coral{color:var(--coral);background:rgba(255,106,90,.1);}
  .pcard3 .pname3{font-family:var(--display);font-weight:700;font-size:22px;letter-spacing:-.015em;line-height:1.15;}
  .pcard3 .pdesc3{font-family:var(--display);font-weight:300;font-size:15px;color:var(--ink-soft);line-height:1.65;margin-bottom:24px;flex-grow:1;}
  .pcard3 .plinks3{display:flex;gap:18px;flex-wrap:wrap;}
  .pcard3 .plink3{font-family:var(--alt);font-weight:600;font-size:13.5px;color:var(--coral);display:inline-flex;align-items:center;gap:7px;text-decoration:none;transition:gap .25s;}
  .pcard3 .plink3:hover{gap:12px;}

  /* ===== experience timeline ===== */
  .timeline{border-top:1px solid var(--line);}
  .trow{display:grid;grid-template-columns:230px 1fr;gap:44px;padding:42px 8px;border-bottom:1px solid var(--line);
    position:relative;transition:background .3s,padding-left .3s;border-radius:14px;}
  .trow:hover{background:var(--white);padding-left:24px;box-shadow:0 20px 50px -38px rgba(12,42,46,.45);}
  @media(max-width:720px){.trow{grid-template-columns:1fr;gap:16px;}}
  .trow .tperiod{font-family:var(--mono);font-size:13px;color:var(--teal-deep);letter-spacing:.02em;}
  .trow .torg{font-family:var(--display);font-weight:700;font-size:23px;margin-top:10px;letter-spacing:-.015em;line-height:1.15;}
  .trow .tplace{font-family:var(--mono);font-size:12px;color:var(--ink-faint);margin-top:8px;}
  .trow .tbadge2{display:inline-block;font-family:var(--mono);font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;
    color:var(--coral);background:rgba(255,106,90,.1);padding:5px 12px;border-radius:100px;margin-bottom:14px;}
  .trow .trole{font-family:var(--display);font-weight:600;font-size:20px;margin-bottom:14px;letter-spacing:-.01em;}
  .trow .tdesc{font-family:var(--display);font-weight:300;font-size:15.5px;color:var(--ink-soft);line-height:1.72;}

  @media(prefers-reduced-motion:reduce){.reveal{opacity:1;transform:none;}}


  /* ===== BioOrbis highlight ===== */
  .nav .navlinks a.nav-new{position:relative;color:var(--teal-deep);font-weight:600;}
  .nav .navlinks a.nav-new::before{content:"";position:absolute;top:-3px;right:-10px;left:auto;width:6px;height:6px;border-radius:50%;background:var(--coral);box-shadow:0 0 0 0 rgba(255,106,90,.6);animation:boPing 2s infinite;}
  @keyframes boPing{0%{box-shadow:0 0 0 0 rgba(255,106,90,.55);}70%{box-shadow:0 0 0 9px rgba(255,106,90,0);}100%{box-shadow:0 0 0 0 rgba(255,106,90,0);}}

  .hero{padding-bottom:110px;}
  .bo-pill{align-self:flex-start;width:fit-content;max-width:100%;display:inline-flex;align-items:center;gap:12px;margin-bottom:22px;padding:8px 18px 8px 8px;border-radius:100px;
    background:#06262a;color:#dff7f3;text-decoration:none;font-family:var(--alt);font-size:14px;font-weight:500;
    box-shadow:0 12px 34px -14px rgba(6,38,42,.7);border:1px solid rgba(11,184,166,.35);transition:transform .3s, box-shadow .3s;cursor:none;}
  .bo-pill:hover{transform:translateY(-2px);box-shadow:0 18px 40px -14px rgba(6,122,115,.8);}
  .bo-pill .bo-new{font-family:var(--mono);font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;background:var(--coral);color:#fff;padding:5px 10px;border-radius:100px;}
  .bo-pill b{color:#5ff0dc;font-weight:600;}
  .bo-pill .arr{transition:transform .3s;}
  .bo-pill:hover .arr{transform:translateX(4px);}

  #bioorbis{padding-top:40px;}
  .bo-card{position:relative;overflow:hidden;border-radius:32px;display:grid;grid-template-columns:1.05fr .95fr;
    background:radial-gradient(120% 90% at 0% 0%,#0b3a3d 0%,#05191c 55%,#030f11 100%);color:#e6f6f4;
    box-shadow:0 40px 90px -40px rgba(3,15,17,.75);border:1px solid rgba(95,240,220,.12);}
  .bo-card::before{content:"";position:absolute;inset:0;pointer-events:none;
    background-image:linear-gradient(rgba(95,240,220,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(95,240,220,.05) 1px,transparent 1px);
    background-size:44px 44px;mask-image:radial-gradient(80% 80% at 30% 40%,#000 30%,transparent 80%);-webkit-mask-image:radial-gradient(80% 80% at 30% 40%,#000 30%,transparent 80%);}
  .bo-laser{position:absolute;width:420px;height:420px;border-radius:50%;pointer-events:none;left:var(--lx,70%);top:var(--ly,45%);transform:translate(-50%,-50%);
    background:radial-gradient(circle,rgba(95,240,220,.18) 0%,rgba(95,240,220,.06) 35%,transparent 65%);transition:left .25s ease-out, top .25s ease-out;}
  @media(max-width:900px){.bo-card{grid-template-columns:1fr;}}
  .bo-body{position:relative;z-index:2;padding:56px 52px;}
  @media(max-width:600px){.bo-body{padding:40px 26px;}}
  .bo-badges{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:26px;}
  .bo-badge{font-family:var(--mono);font-size:11px;letter-spacing:.12em;text-transform:uppercase;padding:7px 13px;border-radius:100px;
    border:1px solid rgba(95,240,220,.3);color:#8ff3e5;background:rgba(95,240,220,.06);}
  .bo-badge.hot{background:var(--coral);border-color:var(--coral);color:#fff;}
  .bo-name{font-family:var(--display);font-weight:800;font-size:clamp(44px,6vw,76px);letter-spacing:-.035em;line-height:.95;margin-bottom:14px;}
  .bo-name span{background:linear-gradient(100deg,#5ff0dc 0%,#0bb8a6 45%,#ff8c7e 100%);-webkit-background-clip:text;background-clip:text;color:transparent;}
  .bo-tag{font-family:var(--display);font-weight:300;font-size:clamp(20px,2.4vw,28px);color:#cfeeea;margin-bottom:22px;letter-spacing:-.01em;}
  .bo-tag b{font-weight:600;color:#fff;}
  .bo-desc{font-weight:300;font-size:16px;line-height:1.75;color:#a9cbc7;max-width:52ch;margin-bottom:30px;}
  .bo-services{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:34px;}
  @media(max-width:600px){.bo-services{grid-template-columns:1fr;}}
  .bo-svc{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:13px 16px;border-radius:14px;
    background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);font-family:var(--alt);font-size:14px;color:#e6f6f4;transition:border-color .3s, background .3s, transform .3s;}
  .bo-svc:hover{border-color:rgba(95,240,220,.45);background:rgba(95,240,220,.07);transform:translateY(-2px);}
  .bo-svc i{font-style:normal;font-family:var(--mono);font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:#7aa9a4;white-space:nowrap;}
  .bo-svc i.now{color:#5ff0dc;}
  .bo-svc i.now::before{content:"● ";}
  .bo-cta{display:flex;flex-wrap:wrap;gap:14px;align-items:center;}
  .bo-btn{font-family:var(--alt);font-weight:600;font-size:15px;padding:15px 28px;border-radius:100px;text-decoration:none;display:inline-flex;gap:10px;align-items:center;transition:transform .3s, box-shadow .3s, gap .3s;cursor:none;}
  .bo-btn.main{background:linear-gradient(100deg,#5ff0dc,#0bb8a6);color:#04181b;box-shadow:0 14px 36px -12px rgba(95,240,220,.55);}
  .bo-btn.main:hover{transform:translateY(-3px);gap:14px;}
  .bo-btn.ghost{color:#e6f6f4;border:1.5px solid rgba(255,255,255,.18);}
  .bo-btn.ghost:hover{border-color:#5ff0dc;color:#5ff0dc;transform:translateY(-3px);}
  .bo-note{margin-top:26px;font-family:var(--mono);font-size:10.5px;letter-spacing:.04em;color:#5d817d;}

  .bo-visual{position:relative;z-index:1;min-height:520px;display:flex;align-items:center;justify-content:center;}
  @media(max-width:900px){.bo-visual{min-height:440px;}}
  .bo-scope{position:relative;width:min(440px,86vw);aspect-ratio:1;border-radius:50%;
    background:radial-gradient(circle at 50% 50%,rgba(11,184,166,.18) 0%,rgba(6,38,42,.6) 55%,rgba(3,15,17,.95) 72%);
    box-shadow:inset 0 0 60px rgba(95,240,220,.15),0 0 0 1px rgba(95,240,220,.18),0 0 80px -10px rgba(11,184,166,.35);}
  .bo-scope-label{position:absolute;top:-34px;left:50%;transform:translateX(-50%);font-family:var(--mono);font-size:10.5px;letter-spacing:.18em;text-transform:uppercase;color:#6fa39d;white-space:nowrap;}
  .bo-scope-label b{color:var(--coral-soft);font-weight:500;}
  .bo-scope-label b::before{content:"● ";animation:boBlink 1.4s infinite;}
  @keyframes boBlink{50%{opacity:.25;}}
  .bo-ring{position:absolute;border-radius:50%;border:1px dashed rgba(95,240,220,.22);top:50%;left:50%;transform:translate(-50%,-50%);}
  .bo-ring.r1{width:46%;height:46%;}
  .bo-ring.r2{width:72%;height:72%;border-style:solid;border-color:rgba(95,240,220,.12);}
  .bo-ring.r3{width:96%;height:96%;}
  .bo-core{position:absolute;top:50%;left:50%;width:30%;height:30%;transform:translate(-50%,-50%);}
  .bo-core svg{width:100%;height:100%;animation:boSpin 26s linear infinite;}
  .bo-core-glow{position:absolute;top:50%;left:50%;width:34%;height:34%;transform:translate(-50%,-50%);border-radius:50%;
    background:radial-gradient(circle,rgba(95,240,220,.35),transparent 70%);animation:boBreath 4s ease-in-out infinite;}
  @keyframes boBreath{50%{transform:translate(-50%,-50%) scale(1.18);opacity:.6;}}
  @property --boRot{syntax:'<angle>';inherits:true;initial-value:0deg;}
  @keyframes boOrbit{to{--boRot:360deg;}}
  .bo-orbit{position:absolute;inset:0;--boRot:0deg;animation:boOrbit var(--t,40s) linear infinite;}
  .bo-orbit.rev{animation-direction:reverse;}
  .bo-sat{position:absolute;top:50%;left:50%;width:0;height:0;transform:rotate(calc(var(--a) + var(--boRot))) translateX(calc(var(--r) * var(--k,1))) rotate(calc(-1 * (var(--a) + var(--boRot))));}
  .bo-sat span{position:absolute;left:0;top:0;transform:translate(-50%,-50%);}
  .bo-orbit.dots{animation:boSpin var(--t,40s) linear infinite;}
  .bo-sat em{display:inline-block;font-style:normal;font-family:var(--alt);font-weight:600;font-size:12.5px;white-space:nowrap;padding:7px 12px;border-radius:100px;
    background:rgba(4,24,27,.85);border:1px solid rgba(95,240,220,.35);color:#dff7f3;box-shadow:0 6px 20px -8px rgba(0,0,0,.6);backdrop-filter:blur(4px);}
  .bo-sat em.c{border-color:rgba(255,140,126,.55);color:#ffd6d0;}
  .bo-dot{position:absolute;width:6px;height:6px;border-radius:50%;background:#5ff0dc;box-shadow:0 0 10px #5ff0dc;}
  @keyframes boSpin{to{transform:rotate(360deg);}}
  .bo-scope:hover .bo-orbit, .bo-scope:hover .bo-core svg{animation-play-state:paused;}
  .bo-stats{position:absolute;bottom:34px;left:0;right:0;display:flex;justify-content:center;gap:22px;flex-wrap:wrap;padding:0 16px;}
  .bo-stat{text-align:center;}
  @media(max-width:600px){
    .bo-visual{flex-direction:column;gap:26px;min-height:0;padding:56px 0 40px;}
    .bo-scope{width:300px;--k:.66;}
    .bo-sat em{font-size:11px;padding:6px 10px;}
    .bo-stats{position:static;gap:20px;}
  }
  .bo-stat b{display:block;font-family:var(--display);font-weight:700;font-size:20px;white-space:nowrap;color:#fff;letter-spacing:-.02em;}
  .bo-stat small{font-family:var(--mono);font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#6fa39d;}
  .trow.bo-row{position:relative;}
  .trow.bo-row::before{content:"";position:absolute;left:-22px;top:0;bottom:0;width:3px;border-radius:3px;background:linear-gradient(180deg,var(--coral),var(--teal));}
  @media(max-width:720px){.trow.bo-row::before{left:-14px;}}
  @media(max-width:520px){.bo-pill .bo-more{display:none;}}
  .trow.bo-row .torg a{color:inherit;text-decoration:none;border-bottom:1.5px solid var(--coral);}
  @media(prefers-reduced-motion:reduce){.bo-orbit,.bo-core svg,.bo-core-glow{animation:none;}}
`;

export const HOME_BODY = `
<div id="cursor"></div>
<canvas id="scene"></canvas>
<div id="scene-mask"></div>

<div class="nav" id="nav">
  <div class="logo"><span class="pulse"></span>Dr.&nbsp;Jyotsna&nbsp;Priyam</div>
  <div class="navlinks">
    <a href="#bioorbis" class="nav-new" data-cursor>BioOrbis</a>
    <a href="#pipeline" data-cursor>Pipeline</a>
    <a href="#products" data-cursor>Products</a>
    <a href="#research" data-cursor>Research</a>
    <a href="#experience" data-cursor>Experience</a>
    <a href="/blog" data-cursor>Blog</a>
    <a href="#contact" data-cursor>Contact</a>
  </div>
</div>

<div class="page">

  <!-- ===== HERO ===== -->
  <header class="hero wrap">
    <a class="bo-pill reveal in" href="#bioorbis" data-cursor><span class="bo-new">New</span><span>Founder, <b>BioOrbis</b><span class="bo-more"> — biology for frontier AI</span></span><span class="arr">→</span></a>
    <div class="hero-eyebrow reveal in"><span>IIT Mandi · ICGEB · AI-Driven Digital Health · Founder, Biomedical AI Platforms</span></div>
    <h1 class="mega">
      <span class="row"><span>I take ideas from</span></span>
      <span class="row"><span>the <b class="tealword">genome</b></span></span>
      <span class="row"><span>to a <b class="coralword">product</b>.</span></span>
    </h1>
    <p class="hero-sub reveal">Cancer-genomics researcher who builds the software too — peer-reviewed MYC &amp; renal-cancer science, citable bioinformatics tools, and clinical apps used by real patients.</p>
    <div class="hero-cta reveal d1">
      <a class="btn btn-primary" href="#products" data-cursor>See what I've built <span>↗</span></a>
      <a class="btn btn-ghost" href="#research" data-cursor>Read the research</a>
    </div>
    <div class="hero-scrollhint"><span class="ln"></span>scroll to explore</div>
  </header>

  <!-- ===== BIOORBIS (highlight) ===== -->
  <section id="bioorbis" class="wrap">
    <div class="sec-head">
      <div>
        <div class="sec-tag reveal">Now building</div>
        <h2 class="title reveal">Where biology meets<br><b class="tl">frontier AI.</b></h2>
      </div>
      <p class="sec-lead reveal d1">My newest venture — a biology-only data and evaluation partner for AI labs, built and reviewed by working biologists.</p>
    </div>

    <div class="bo-card reveal" id="boCard">
      <div class="bo-laser"></div>
      <div class="bo-body">
        <div class="bo-badges">
          <span class="bo-badge hot">Founder</span>
          <span class="bo-badge">2026 — Present</span>
          <span class="bo-badge">bioorbis.bio</span>
        </div>
        <div class="bo-name"><span>BioOrbis</span></div>
        <div class="bo-tag">Biology tasks that <b>frontier models still fail.</b></div>
        <p class="bo-desc">BioOrbis builds expert biology tasks, benchmarks and review for AI labs. Evaluation is the core. Training data, RL environments and expert review are built around it. Every deliverable is checked by a reviewer who did not make it.</p>
        <div class="bo-services">
          <div class="bo-svc" data-cursor>Evaluation tasks &amp; custom benchmarks <i class="now">Live</i></div>
          <div class="bo-svc" data-cursor>Expert review &amp; QA <i class="now">Live</i></div>
          <div class="bo-svc" data-cursor>Training data for fine-tuning &amp; RL <i>On request</i></div>
          <div class="bo-svc" data-cursor>Sandboxed RL environments <i>On request</i></div>
          <div class="bo-svc" data-cursor>Expert agent trajectories <i>On request</i></div>
          <div class="bo-svc" data-cursor>Biosafety evaluation <i>Pilot</i></div>
        </div>
        <div class="bo-cta">
          <a class="bo-btn main" href="https://bioorbis.bio" target="_blank" rel="noopener" data-cursor>Visit bioorbis.bio <span>↗</span></a>
          <a class="bo-btn ghost" href="mailto:hi@bioorbis.bio" data-cursor>hi@bioorbis.bio</a>
        </div>
        <div class="bo-note">Benchmark names belong to their authors. BioOrbis is not affiliated with them.</div>
      </div>

      <div class="bo-visual">
        <div class="bo-scope" data-cursor>
          <div class="bo-scope-label">63× oil · <b>live</b></div>
          <div class="bo-ring r1"></div><div class="bo-ring r2"></div><div class="bo-ring r3"></div>
          <div class="bo-core-glow"></div>
          <div class="bo-core">
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <defs><linearGradient id="boG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5ff0dc"/><stop offset="1" stop-color="#ff8c7e"/></linearGradient></defs>
              <circle cx="50" cy="50" r="44" fill="none" stroke="url(#boG)" stroke-width="1.2" opacity=".55"/>
              <path d="M30 18 C70 34, 30 66, 70 82" fill="none" stroke="#5ff0dc" stroke-width="3" stroke-linecap="round"/>
              <path d="M70 18 C30 34, 70 66, 30 82" fill="none" stroke="#ff8c7e" stroke-width="3" stroke-linecap="round"/>
              <g stroke="#cfeeea" stroke-width="1.6" opacity=".7" stroke-linecap="round">
                <line x1="38" y1="24" x2="62" y2="24"/><line x1="44" y1="36" x2="56" y2="36"/><line x1="42" y1="50" x2="58" y2="50"/>
                <line x1="44" y1="64" x2="56" y2="64"/><line x1="38" y1="76" x2="62" y2="76"/>
              </g>
            </svg>
          </div>
          <div class="bo-orbit" style="--t:38s">
            <div class="bo-sat" style="--a:-90deg;--r:118px"><span><em>SciCode</em></span></div>
            <div class="bo-sat" style="--a:30deg;--r:118px"><span><em class="c">LifeSciBench</em></span></div>
            <div class="bo-sat" style="--a:150deg;--r:118px"><span><em>LAB-Bench</em></span></div>
          </div>
          <div class="bo-orbit rev" style="--t:52s">
            <div class="bo-sat" style="--a:0deg;--r:196px"><span><em>Terminal-Bench</em></span></div>
            <div class="bo-sat" style="--a:120deg;--r:196px"><span><em class="c">BioMysteryBench</em></span></div>
            <div class="bo-sat" style="--a:240deg;--r:196px"><span><em>Genomics</em></span></div>
          </div>
          <div class="bo-orbit dots" style="--t:24s"><div class="bo-dot" style="top:14%;left:30%"></div><div class="bo-dot" style="top:80%;left:72%"></div></div>
        </div>
        <div class="bo-stats">
          <div class="bo-stat"><b>8</b><small>biology domains</small></div>
          <div class="bo-stat"><b>M.Tech→PhD→PostDoc</b><small>expert authors</small></div>
          <div class="bo-stat"><b>2×</b><small>eyes on every task</small></div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== PIPELINE ===== -->
  <section id="pipeline" class="wrap">
    <div class="sec-head">
      <div>
        <div class="sec-tag reveal">The through-line</div>
        <h2 class="title reveal">One pipeline,<br><b>start to finish.</b></h2>
      </div>
      <p class="sec-lead reveal d1">A question becomes a tool. A tool becomes a product. Most people stop at stage one — moving an idea the whole distance is the rare part.</p>
    </div>
    <div class="pipe">
      <div class="pcard clickable reveal" data-cursor role="button" tabindex="0" aria-label="Open full research and publications" onclick="openResearch()" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openResearch();}">
        <div class="pstage">STAGE 01</div>
        <h3>Research</h3>
        <div class="pcap">the why</div>
        <p>Computational gene-expression and network analysis of MYC across renal-cancer cohorts — uncovering diagnostic and prognostic biomarkers, peer-reviewed in Nature Portfolio and Springer journals.</p>
        <div class="pmore">View all publications <span>→</span></div>
        <div class="pnum">01</div>
      </div>
      <div class="pcard clickable reveal d1" data-cursor role="button" tabindex="0" aria-label="Open the NCBI tools suite" onclick="openTools()" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openTools();}">
        <div class="pstage">STAGE 02</div>
        <h3>Tools</h3>
        <div class="pcap">the how</div>
        <p>Jyotsna's NCBI Tools — a citable, browser-based bioinformatics suite: BLAST, sequence comparison, composition analysis and primer design, archived with a permanent DOI.</p>
        <div class="pmore">Explore the toolkit <span>→</span></div>
        <div class="pnum">02</div>
      </div>
      <div class="pcard clickable reveal d2" data-cursor role="button" tabindex="0" aria-label="Open live products and apps" onclick="openProducts()" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openProducts();}">
        <div class="pstage">STAGE 03</div>
        <h3>Products</h3>
        <div class="pcap">the what</div>
        <p>LiverTracker — an AI-powered clinical platform with automatic MELD &amp; Child-Pugh scoring and a shipped iOS app, used by patients and shared with their care teams.</p>
        <div class="pmore">See live products <span>→</span></div>
        <div class="pnum">03</div>
      </div>
    </div>
  </section>

  <!-- ===== PRODUCTS ===== -->
  <section id="products" class="wrap">
    <div class="sec-head">
      <div>
        <div class="sec-tag reveal">Built &amp; shipped</div>
        <h2 class="title reveal">Software that <b class="tl">left the lab.</b></h2>
      </div>
      <p class="sec-lead reveal d1">Not prototypes — live products with real users, permanent DOIs, and an App Store release.</p>
    </div>

    <div class="prod">
      <div class="pfeature reveal" data-cursor>
        <div class="pf-body">
          <span class="pf-badge">Clinical product · iOS app</span>
          <h3>LiverTracker</h3>
          <div class="pf-meta">livertracker.com · DOI 10.5281/zenodo.18934364</div>
          <p>Turns any lab report into MELD, MELD-Na, MELD 3.0 and Child-Pugh scores, tracks liver markers over years, and generates clean summaries for the care team. I was one of the minds behind it.</p>
          <a class="pf-link" href="https://livertracker.com" target="_blank" rel="noopener" data-cursor>Visit livertracker.com <span>→</span></a>
        </div>
        <div class="pf-visual coralgrad">
          <img class="pf-shot" src="https://s.wordpress.com/mshots/v1/https%3A%2F%2Flivertracker.com?w=1280&h=960" alt="Screenshot of the LiverTracker home page" loading="lazy">
        </div>
      </div>

      <div class="pfeature reveal d1" data-cursor>
        <div class="pf-body">
          <span class="pf-badge">Open bioinformatics · citable</span>
          <h3>Jyotsna's NCBI Tools</h3>
          <div class="pf-meta">ncbi.jyotsnapriyam.com · DOI 10.5281/zenodo.15069907</div>
          <p>A browser-native toolkit that talks directly to NCBI — no install, no command line. Built for researchers and students who need fast, reproducible sequence work.</p>
          <a class="pf-link" href="https://ncbi.jyotsnapriyam.com" target="_blank" rel="noopener" data-cursor>Open the toolkit <span>→</span></a>
          <div class="tools">
            <div class="tool" data-cursor><div class="ti">BL</div><div class="tn">BLAST</div><div class="td">blastn · blastp</div></div>
            <div class="tool" data-cursor><div class="ti">≠</div><div class="tn">Compare</div><div class="td">subs · indels</div></div>
            <div class="tool" data-cursor><div class="ti">GC</div><div class="tn">Composition</div><div class="td">GC% · bias</div></div>
            <div class="tool" data-cursor><div class="ti">→|</div><div class="tn">SNP primers</div><div class="td">Tm · design</div></div>
          </div>
        </div>
        <div class="pf-visual">
          <img class="pf-shot" src="https://s.wordpress.com/mshots/v1/https%3A%2F%2Fncbi.jyotsnapriyam.com?w=1280&h=960" alt="Screenshot of Jyotsna's NCBI Tools home page" loading="lazy">
        </div>
      </div>
    </div>
  </section>

  <!-- ===== RESEARCH ===== -->
  <section id="research" class="wrap">
    <div class="sec-head">
      <div>
        <div class="sec-tag reveal">Peer-reviewed</div>
        <h2 class="title reveal">The <b class="tl">questions</b><br>underneath.</h2>
      </div>
      <p class="sec-lead reveal d1">MYC, renal cancer, and the network logic of how a single oncogene reshapes a tumour as it progresses.</p>
    </div>

    <div class="pubs">
      <div class="pubrow reveal" data-cursor>
        <div class="py">2023</div>
        <div>
          <div class="pt">Computational gene expression and network analysis of MYC reveal insights into its diagnostic and prognostic role in subtypes of renal cancer</div>
          <div class="pj">Applied Biochemistry and Biotechnology · 195(7)</div>
        </div>
        <div class="pif">IF 3.09</div>
      </div>
      <div class="pubrow reveal" data-cursor>
        <div class="py">2023</div>
        <div>
          <div class="pt">Stage-specific coexpression network analysis of MYC in cohorts of renal cancer</div>
          <div class="pj">Scientific Reports · 13(1) · Nature Portfolio</div>
        </div>
        <div class="pif">IF 5.00</div>
      </div>
      <div class="pubrow reveal" data-cursor>
        <div class="py">2023</div>
        <div>
          <div class="pt">Therapeutic applications of carbon nanomaterials in renal cancer</div>
          <div class="pj">Biotechnology Letters · 45(11–12)</div>
        </div>
        <div class="pif">IF 2.72</div>
      </div>
      <div class="pubrow reveal" data-cursor>
        <div class="py">soon</div>
        <div>
          <div class="pt">Switch genes and network topology in renal cancer: deciphering driver roles from microarray datasets</div>
          <div class="pj">Manuscript · submitted</div>
        </div>
        <div class="pif">in review</div>
      </div>
    </div>

    <div class="counters">
      <div class="counter reveal"><div class="cn" data-count="3" data-suffix="+">0</div><div class="cl">peer-reviewed papers</div></div>
      <div class="counter reveal d1"><div class="cn" data-count="5">0</div><div class="cl">intl. conferences</div></div>
      <div class="counter reveal d2"><div class="cn" data-count="316">0</div><div class="cl">GATE All India Rank · 2015</div></div>
      <div class="counter reveal d3"><div class="cn" data-count="2" data-suffix="×">0</div><div class="cl">citable DOIs shipped</div></div>
    </div>
  </section>

  <!-- ===== EXPERIENCE ===== -->
  <section id="experience" class="wrap">
    <div class="sec-head">
      <div>
        <div class="sec-tag reveal">Experience</div>
        <h2 class="title reveal">Where the work<br><b class="tl">gets applied.</b></h2>
      </div>
      <p class="sec-lead reveal d1">AI/ML engineering and institutional research — putting computational biology and model evaluation into day-to-day practice.</p>
    </div>

    <div class="timeline">
      <div class="trow bo-row reveal" data-cursor>
        <div>
          <div class="tperiod">2026 — Present</div>
          <div class="torg"><a href="https://bioorbis.bio" target="_blank" rel="noopener">BioOrbis</a></div>
          <div class="tplace">New Delhi · Founder</div>
        </div>
        <div>
          <div class="tbadge2">Founder</div>
          <div class="trole">Biology data and evaluation for frontier AI.</div>
          <div class="tdesc">Founded a biology-only partner for AI labs. We build expert evaluation tasks and custom benchmarks, run independent review of existing benchmarks, and offer training data and RL environments on request. All work is made and checked by working biologists.</div>
        </div>
      </div>

      <div class="trow reveal" data-cursor>
        <div>
          <div class="tperiod">Mar 2025 — Present</div>
          <div class="torg">Turing.com</div>
          <div class="tplace">Remote · Full-time</div>
        </div>
        <div>
          <div class="tbadge2">Machine Learning Engineer</div>
          <div class="trole">Fine-tuning &amp; evaluating frontier AI models.</div>
          <div class="tdesc">Optimize and evaluate large language models for domain-specific tasks alongside global cross-functional teams. Ran adversarial testing to surface reasoning failures, benchmarked multi-model reasoning across Nova, Claude, DeepSeek and ChatGPT, and corrected bioinformatics AI outputs across genomics and transcriptomics — plus scientific-code evaluation and model-response assessment for Anthropic.</div>
        </div>
      </div>

      <div class="trow reveal d1" data-cursor>
        <div>
          <div class="tperiod">Oct 2024 — Dec 2024</div>
          <div class="torg">ICGEB</div>
          <div class="tplace">New Delhi · Special service agreement</div>
        </div>
        <div>
          <div class="tbadge2">Research Associate</div>
          <div class="trole">Genomics research at a leading life-sciences institute.</div>
          <div class="tdesc">Worked as a Research Associate under project DBT/21/001 at the International Centre for Genetic Engineering and Biotechnology, contributing to genomics and molecular biology research.</div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== CONTACT ===== -->
  <section id="contact" class="contact wrap">
    <div class="sec-tag reveal" style="justify-content:center;">Let's talk</div>
    <h2 class="reveal d1">Move an idea<br>the <b class="g">whole distance.</b></h2>
    <div class="clinks reveal d2">
      <a class="clink" href="mailto:priyam.jyotsna@gmail.com" data-cursor>Email</a>
      <a class="clink" href="https://www.linkedin.com/in/dr-jyotsna-priyam-87793b1b3/" target="_blank" rel="noopener" data-cursor>LinkedIn</a>
      <a class="clink" href="https://scholar.google.com/citations?user=kpizk-8AAAAJ" target="_blank" rel="noopener" data-cursor>Google Scholar</a>
      <a class="clink" href="https://github.com/priyamjyotsna" target="_blank" rel="noopener" data-cursor>GitHub</a>
      <a class="clink" href="https://orcid.org/0000-0001-8782-9783" target="_blank" rel="noopener" data-cursor>ORCID</a>
      <a class="clink" href="https://www.researchgate.net/profile/Jyotsna_Priyam" target="_blank" rel="noopener" data-cursor>ResearchGate</a>
    </div>
  </section>

  <footer class="wrap">
    <div class="foot">
      <span>© 2026 DR. JYOTSNA PRIYAM</span>
      <div class="foot-links">
        <a href="https://github.com/priyamjyotsna" target="_blank" rel="noopener" data-cursor>GitHub ↗</a>
        <a href="https://scholar.google.com/citations?user=kpizk-8AAAAJ" target="_blank" rel="noopener" data-cursor>Scholar ↗</a>
        <a href="https://orcid.org/0000-0001-8782-9783" target="_blank" rel="noopener" data-cursor>ORCID ↗</a>
      </div>
      <span>COMPUTATIONAL GENOMICS · BIO-SOFTWARE · jyotsnapriyam.com</span>
    </div>
  </footer>

</div>

<!-- ===== FULL RESEARCH PAGE (overlay) ===== -->
<div class="rfull" id="rfull" role="dialog" aria-modal="true" aria-label="Research and publications">
  <div class="rfull-inner">
    <div class="rfull-top">
      <div class="rlogo"><span class="pulse"></span>Dr. Jyotsna Priyam · Research</div>
      <button class="rclose" onclick="closeResearch()" aria-label="Close research page"><span>←</span> Back to portfolio</button>
    </div>

    <h1>The full <b class="tl">body of work.</b></h1>
    <p class="rlead">Peer-reviewed cancer-genomics research on MYC and renal cancer, an invited book chapter on functionalized biomaterials, and manuscripts currently under review — spanning computational genomics, digital health, and AI-driven biomedical tools.</p>

    <div class="rmeta">
      <span><b>3</b> peer-reviewed journal papers</span>
      <span><b>1</b> book chapter</span>
      <span><b>5</b> manuscripts under review</span>
      <span><b>IF</b> up to 4.997</span>
    </div>

    <div class="rgroup">
      <div class="rgroup-tag">Peer-reviewed journal papers <span class="cnt">· 3</span></div>

      <div class="ritem">
        <div class="ry">2023</div>
        <div>
          <div class="rt">Stage-specific coexpression network analysis of MYC in cohorts of renal cancer</div>
          <div class="rj">Priyam, J. &amp; Saxena, U. · <em>Scientific Reports</em>, 13(1) · Nature Portfolio · <a href="https://doi.org/10.1038/s41598-023-38681-x" target="_blank" rel="noopener">doi:10.1038/s41598-023-38681-x</a></div>
        </div>
        <div class="rif">IF 4.997</div>
      </div>

      <div class="ritem">
        <div class="ry">2023</div>
        <div>
          <div class="rt">Computational gene expression and network analysis of MYC reveal insights into its diagnostic and prognostic role in subtypes of renal cancer</div>
          <div class="rj">Priyam, J. &amp; Saxena, U. · <em>Applied Biochemistry and Biotechnology</em>, 195(7), pp. 4251–4276 · <a href="https://doi.org/10.1007/s12010-023-04357-5" target="_blank" rel="noopener">doi:10.1007/s12010-023-04357-5</a></div>
        </div>
        <div class="rif">IF 3.094</div>
      </div>

      <div class="ritem">
        <div class="ry">2023</div>
        <div>
          <div class="rt">Therapeutic applications of carbon nanomaterials in renal cancer</div>
          <div class="rj">Priyam, J. &amp; Saxena, U. · <em>Biotechnology Letters</em>, 45(11–12), pp. 1395–1416 · <a href="https://doi.org/10.1007/s10529-023-03429-0" target="_blank" rel="noopener">doi:10.1007/s10529-023-03429-0</a></div>
        </div>
        <div class="rif">IF 2.716</div>
      </div>
    </div>

    <div class="rgroup">
      <div class="rgroup-tag">Book chapter <span class="cnt">· 1</span></div>

      <div class="ritem">
        <div class="ry">2025</div>
        <div>
          <div class="rt">Treatment of Diabetic Patients with Functionalized Biomaterials</div>
          <div class="rj">Priyam, J. · in <em>Soft Materials-Based Biosensing Medical Applications</em>, First Edition, pp. 423–448 · Wiley · <a href="https://doi.org/10.1002/9781394214143.ch14" target="_blank" rel="noopener">doi:10.1002/9781394214143.ch14</a></div>
        </div>
        <div class="rif">Chapter 14</div>
      </div>
    </div>

    <div class="rgroup">
      <div class="rgroup-tag">Manuscripts under review <span class="cnt">· 5</span></div>

      <div class="ritem">
        <div class="ry">2025</div>
        <div>
          <div class="rt">Switch Genes and Network Topology in Renal Cancer: Deciphering Driver Roles from Microarray Datasets</div>
          <div class="rj">Priyam, J. &amp; Saxena, U. · Submitted</div>
        </div>
        <div class="rif rev">in review</div>
      </div>

      <div class="ritem">
        <div class="ry">2025</div>
        <div>
          <div class="rt">Unravelling distinct roles and therapeutic opportunities of MYC in renal cancer cohorts</div>
          <div class="rj">Priyam, J. &amp; Saxena, U. · Submitted</div>
        </div>
        <div class="rif rev">in review</div>
      </div>

      <div class="ritem">
        <div class="ry">2026</div>
        <div>
          <div class="rt">An AI-Driven Web Application for Personalized Nutritional Risk Assessment and Dietary Guidance</div>
          <div class="rj">Priyam, J. · Submitted</div>
        </div>
        <div class="rif rev">in review</div>
      </div>

      <div class="ritem">
        <div class="ry">2026</div>
        <div>
          <div class="rt">A Web-Based Bioinformatics Utility Suite for Automated NCBI Data Retrieval and Genomic Analysis</div>
          <div class="rj">Priyam, J. · Submitted</div>
        </div>
        <div class="rif rev">in review</div>
      </div>

      <div class="ritem">
        <div class="ry">2026</div>
        <div>
          <div class="rt">Clinical Risk Monitoring for Chronic Liver Disease Using a Web-Based Digital Health Platform</div>
          <div class="rj">Priyam, J. &amp; Tiwary, V. · Submitted</div>
        </div>
        <div class="rif rev">in review</div>
      </div>
    </div>

  </div>
</div>

<!-- ===== FULL TOOLS PAGE (overlay) ===== -->
<div class="rfull" id="tfull" role="dialog" aria-modal="true" aria-label="NCBI tools suite">
  <div class="rfull-inner">
    <div class="rfull-top">
      <div class="rlogo"><span class="pulse"></span>Dr. Jyotsna Priyam · Tools</div>
      <button class="rclose" onclick="closeTools()" aria-label="Close tools page"><span>←</span> Back to portfolio</button>
    </div>

    <h1>The <b class="tl">tools</b> I've built.</h1>
    <p class="rlead">Two live suites — a browser-native bioinformatics toolkit that talks directly to NCBI and Ensembl, and a set of clinical liver-health calculators from LiverTracker. Eleven tools in all, free to use.</p>

    <div class="rmeta">
      <span><b>11</b> live tools</span>
      <span><b>NCBI</b> DOI 10.5281/zenodo.15069907</span>
      <span><b>LiverTracker</b> DOI 10.5281/zenodo.18934364</span>
    </div>

    <div class="rgroup">
      <div class="rgroup-tag">NCBI · Bioinformatics suite <span class="cnt">· 8 tools</span></div>
    <div class="tgrid">
      <a class="tcard2" href="https://ncbi.jyotsnapriyam.com/blast-wrapper" target="_blank" rel="noopener">
        <div class="tbadge">BL</div>
        <div class="tname">BLAST Sequence Search</div>
        <div class="tdesc">Search nucleotide and protein databases using NCBI BLAST.</div>
        <div class="tlaunch">Launch tool <span>→</span></div>
      </a>
      <a class="tcard2" href="https://ncbi.jyotsnapriyam.com/sequence-comparison" target="_blank" rel="noopener">
        <div class="tbadge">≠</div>
        <div class="tname">Sequence Comparison</div>
        <div class="tdesc">Compare DNA/RNA sequences to identify mutations.</div>
        <div class="tlaunch">Launch tool <span>→</span></div>
      </a>
      <a class="tcard2" href="https://ncbi.jyotsnapriyam.com/dna-analysis" target="_blank" rel="noopener">
        <div class="tbadge">GC</div>
        <div class="tname">DNA Sequence Analysis</div>
        <div class="tdesc">Analyze nucleotide composition of DNA sequences from NCBI.</div>
        <div class="tlaunch">Launch tool <span>→</span></div>
      </a>
      <a class="tcard2" href="https://ncbi.jyotsnapriyam.com/variant-analysis" target="_blank" rel="noopener">
        <div class="tbadge">V</div>
        <div class="tname">Variant Analysis</div>
        <div class="tdesc">Analyze genetic variants using the Ensembl REST API.</div>
        <div class="tlaunch">Launch tool <span>→</span></div>
      </a>
      <a class="tcard2" href="https://ncbi.jyotsnapriyam.com/design-primers" target="_blank" rel="noopener">
        <div class="tbadge">→|</div>
        <div class="tname">SNP Primer Designer</div>
        <div class="tdesc">Design PCR primers for SNP genotyping with optimized parameters.</div>
        <div class="tlaunch">Launch tool <span>→</span></div>
      </a>
      <a class="tcard2" href="https://ncbi.jyotsnapriyam.com/nucleotide-download" target="_blank" rel="noopener">
        <div class="tbadge">↓</div>
        <div class="tname">Nucleotide Downloads</div>
        <div class="tdesc">Efficiently download and export nucleotide sequences from NCBI.</div>
        <div class="tlaunch">Launch tool <span>→</span></div>
      </a>
      <a class="tcard2" href="https://ncbi.jyotsnapriyam.com/sequence-fetch" target="_blank" rel="noopener">
        <div class="tbadge">⤓</div>
        <div class="tname">Sequence Fetch</div>
        <div class="tdesc">Fetch and analyze nucleotide sequences from the NCBI database.</div>
        <div class="tlaunch">Launch tool <span>→</span></div>
      </a>
      <a class="tcard2" href="https://ncbi.jyotsnapriyam.com/sequence-indexer" target="_blank" rel="noopener">
        <div class="tbadge">#</div>
        <div class="tname">Sequence Character Indexer</div>
        <div class="tdesc">Index and analyze character distribution in sequences.</div>
        <div class="tlaunch">Launch tool <span>→</span></div>
      </a>
      <div class="tcard2 soon">
        <div class="tbadge">+</div>
        <div class="tname">More coming soon</div>
        <div class="tdesc">A new bioinformatics tool is under active development.</div>
        <div class="tlaunch">Coming soon</div>
      </div>
    </div>
    </div>

    <div class="rgroup">
      <div class="rgroup-tag">LiverTracker · Clinical tools <span class="cnt">· 3 tools</span></div>
    <div class="tgrid">
      <a class="tcard2" href="https://livertracker.com/tools/meld-calculator" target="_blank" rel="noopener">
        <div class="tbadge">M</div>
        <div class="tname">MELD Score Calculator</div>
        <div class="tdesc">Instantly calculate MELD, MELD-Na and MELD 3.0 scores to assess liver disease severity and transplant priority.</div>
        <div class="tlaunch">Launch tool <span>→</span></div>
      </a>
      <a class="tcard2" href="https://livertracker.com/tools/fibroscan-interpreter" target="_blank" rel="noopener">
        <div class="tbadge">F</div>
        <div class="tname">FibroScan Interpreter</div>
        <div class="tdesc">Translate liver stiffness (kPa) into fibrosis stages F0–F4 and CAP scores into steatosis grades, in plain language.</div>
        <div class="tlaunch">Launch tool <span>→</span></div>
      </a>
      <a class="tcard2" href="https://livertracker.com/tools/liver-health-quiz" target="_blank" rel="noopener">
        <div class="tbadge">?</div>
        <div class="tname">Liver Health Quiz</div>
        <div class="tdesc">A 10-question, 2-minute awareness quiz on liver habits and monitoring, with a personalized score and actionable tips.</div>
        <div class="tlaunch">Launch tool <span>→</span></div>
      </a>
    </div>
    </div>

  </div>
</div>

<!-- ===== FULL PRODUCTS PAGE (overlay) ===== -->
<div class="rfull" id="pfull" role="dialog" aria-modal="true" aria-label="Live products and apps">
  <div class="rfull-inner">
    <div class="rfull-top">
      <div class="rlogo"><span class="pulse"></span>Dr. Jyotsna Priyam · Products</div>
      <button class="rclose" onclick="closeProducts()" aria-label="Close products page"><span>←</span> Back to portfolio</button>
    </div>

    <h1>Products that <b class="tl">left the lab.</b></h1>
    <p class="rlead">Live software with real users — shipped iOS apps on the App Store and web apps in production. Digital health, clinical decision support, and everyday safety tools built end to end.</p>

    <div class="rmeta">
      <span><b>4</b> live products</span>
      <span><b>3</b> on the App Store</span>
      <span><b>Built by</b> Dr. Jyotsna Priyam</span>
    </div>

    <div class="prodgrid">
      <div class="pcard3">
        <div class="phead">
          <img class="picon" src="https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/e6/a8/ed/e6a8ed0a-cf4e-cbc1-d160-d1242359bd21/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg" alt="LiverTracker app icon" loading="lazy" width="66" height="66">
          <div>
            <div class="pname3">LiverTracker</div>
            <div class="ptag">Digital health · Web + iOS</div>
          </div>
        </div>
        <div class="pdesc3">AI-powered liver health platform. Scans any lab report or PDF, auto-calculates MELD 3.0 and Child-Pugh scores, tracks markers and imaging over time, and generates clean, shareable summaries for the care team.</div>
        <div class="plinks3">
          <a class="plink3" href="https://livertracker.com" target="_blank" rel="noopener">Visit site <span>↗</span></a>
          <a class="plink3" href="https://apps.apple.com/in/app/livertracker/id6758428996" target="_blank" rel="noopener">App Store <span>↗</span></a>
        </div>
      </div>

      <div class="pcard3">
        <div class="phead">
          <img class="picon" src="https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c2/f5/04/c2f50466-47cb-b293-420e-8613a0a83bc5/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg" alt="MELD, Child-Pugh & Liver Tools app icon" loading="lazy" width="66" height="66">
          <div>
            <div class="pname3">MELD, Child-Pugh &amp; Liver Tools</div>
            <div class="ptag">Medical · iOS</div>
          </div>
        </div>
        <div class="pdesc3">Trusted liver-assessment calculators in one focused iOS app for clinicians, trainees and researchers — MELD family scores, Child-Pugh classes, a FibroScan interpreter and a liver enzyme checker, with an open-source clinical engine.</div>
        <div class="plinks3">
          <a class="plink3" href="https://apps.apple.com/in/app/meld-child-pugh-liver-tools/id6761626544" target="_blank" rel="noopener">App Store <span>↗</span></a>
        </div>
      </div>

      <div class="pcard3">
        <div class="phead">
          <img class="picon" src="https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/29/f1/97/29f1973b-1d76-6941-5925-6ae0b35a1500/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg" alt="Luna-Cycle app icon" loading="lazy" width="66" height="66">
          <div>
            <div class="pname3">Luna-Cycle</div>
            <div class="ptag">Women's health · iOS</div>
          </div>
        </div>
        <div class="pdesc3">Privacy-minded cycle tracking — period history, calendar and phase view, symptom logging and personalized insights. Forecasts learn from your own history first, not generic averages. A wellness tool, not a medical device.</div>
        <div class="plinks3">
          <a class="plink3" href="https://apps.apple.com/in/app/luna-cycle/id6761811069" target="_blank" rel="noopener">App Store <span>↗</span></a>
        </div>
      </div>

      <div class="pcard3">
        <div class="phead">
          <div class="picon-qr" aria-hidden="true">
            <svg width="38" height="38" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 3h7v7H3V3zm2 2v3h3V5H5zm9-2h7v7h-7V3zm2 2v3h3V5h-3zM3 14h7v7H3v-7zm2 2v3h3v-3H5zm11-2h2v2h-2v-2zm3 0h2v2h-2v-2zm-3 3h2v2h-2v-2zm0 3h2v2h-2v-2zm3-3h2v5h-2v-5z" fill="#ffffff"/>
            </svg>
          </div>
          <div>
            <div class="pname3">Scan Safe</div>
            <div class="ptag coral">Everyday safety · Web app</div>
          </div>
        </div>
        <div class="pdesc3">A web app that helps you stay safe from QR-code scams — check a code before you trust it, so a quick scan doesn't turn into a malicious link. Installable and usable straight from the browser.</div>
        <div class="plinks3">
          <a class="plink3" href="https://scan-safe-six.vercel.app/setup" target="_blank" rel="noopener">Open the app <span>↗</span></a>
        </div>
      </div>
    </div>

  </div>
</div>
`;

export const HOME_SCRIPT = `

/* =========================================================
   3D SCENE: rotating DNA double helix + particle field
   reacts to scroll (helix rises/spins) and cursor (parallax)
   ========================================================= */
(function(){
  try {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.getElementById('scene');
  const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
  renderer.setSize(innerWidth, innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, innerWidth/innerHeight, 0.1, 200);
  camera.position.set(0,0,34);

  // ---- color palette ----
  const TEAL = new THREE.Color('#0bb8a6');
  const TEALD= new THREE.Color('#067a73');
  const CORAL= new THREE.Color('#ff6a5a');

  // ---- DNA double helix ----
  const helix = new THREE.Group();
  scene.add(helix);

  const N = 46;            // base pairs
  const radius = 4.4;
  const vSpacing = 0.85;
  const turns = 3.4;
  const sphereGeo = new THREE.SphereGeometry(0.34, 18, 18);
  const matTeal = new THREE.MeshStandardMaterial({color:TEAL, roughness:.35, metalness:.1, emissive:TEALD, emissiveIntensity:.25});
  const matCoral= new THREE.MeshStandardMaterial({color:CORAL, roughness:.35, metalness:.1, emissive:CORAL, emissiveIntensity:.18});
  const rungMat = new THREE.MeshStandardMaterial({color:'#bcd5d4', roughness:.6, metalness:0, transparent:true, opacity:.55});

  const strandA=[], strandB=[];
  for(let i=0;i<N;i++){
    const a = (i/N)*Math.PI*2*turns;
    const y = (i - N/2)*vSpacing;
    const xA = Math.cos(a)*radius, zA = Math.sin(a)*radius;
    const xB = Math.cos(a+Math.PI)*radius, zB = Math.sin(a+Math.PI)*radius;

    const sA = new THREE.Mesh(sphereGeo, i%5===0?matCoral:matTeal);
    sA.position.set(xA,y,zA); helix.add(sA); strandA.push(sA);
    const sB = new THREE.Mesh(sphereGeo, i%5===0?matCoral:matTeal);
    sB.position.set(xB,y,zB); helix.add(sB); strandB.push(sB);

    // rung
    const dir = new THREE.Vector3(xB-xA, 0, zB-zA);
    const len = dir.length();
    const rg = new THREE.CylinderGeometry(0.05,0.05,len,6);
    const rung = new THREE.Mesh(rg, rungMat);
    rung.position.set((xA+xB)/2, y, (zA+zB)/2);
    rung.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), dir.clone().normalize());
    helix.add(rung);
  }

  // ---- ambient particle field ----
  const pCount = 520;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(pCount*3);
  const pSpeed = [];
  for(let i=0;i<pCount;i++){
    pPos[i*3]   = (Math.random()-0.5)*70;
    pPos[i*3+1] = (Math.random()-0.5)*70;
    pPos[i*3+2] = (Math.random()-0.5)*40 - 6;
    pSpeed.push(0.002+Math.random()*0.01);
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos,3));
  const pMat = new THREE.PointsMaterial({color:'#0bb8a6', size:0.12, transparent:true, opacity:.5});
  const points = new THREE.Points(pGeo, pMat);
  scene.add(points);

  // ---- lights ----
  scene.add(new THREE.AmbientLight(0xffffff, .75));
  const key = new THREE.DirectionalLight(0xffffff, 1.1); key.position.set(8,12,18); scene.add(key);
  const rim = new THREE.DirectionalLight(0xff8c7e, .6); rim.position.set(-12,-6,8); scene.add(rim);

  // ---- interaction state ----
  let targetRotY=0, curRotY=0;
  let mouseX=0, mouseY=0, tMouseX=0, tMouseY=0;
  let scrollY=0, tScroll=0;

  window.addEventListener('mousemove', e=>{
    tMouseX = (e.clientX/innerWidth - .5);
    tMouseY = (e.clientY/innerHeight - .5);
  });
  window.addEventListener('scroll', ()=>{ tScroll = window.scrollY; }, {passive:true});

  function resize(){
    renderer.setSize(innerWidth, innerHeight);
    camera.aspect = innerWidth/innerHeight; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);

  const clock = new THREE.Clock();
  function animate(){
    const t = clock.getElapsedTime();
    // smooth follow
    mouseX += (tMouseX-mouseX)*0.05;
    mouseY += (tMouseY-mouseY)*0.05;
    scrollY += (tScroll-scrollY)*0.06;

    const scrollNorm = scrollY / (document.body.scrollHeight - innerHeight || 1);

    // helix: continuous spin + scroll-driven spin + cursor parallax
    helix.rotation.y = t*0.25 + scrollNorm*Math.PI*2.2 + mouseX*0.6;
    helix.rotation.z = mouseY*0.25;
    // after the hero, the helix drifts to the far right and shrinks so it
    // reads as ambient motion behind the soft mask, never under the text
    const past = Math.min(scrollNorm/0.12, 1);          // 0 in hero -> 1 once scrolled
    helix.position.y = scrollNorm*16 - 1;               // rises as you scroll
    helix.position.x = 8 + past*9 + mouseX*2;           // hero:8  ->  far right:17
    const sc = (1 - past*0.34) * (1 - scrollNorm*0.12);
    helix.scale.setScalar(Math.max(sc,0.5));

    // gentle per-sphere shimmer
    for(let i=0;i<strandA.length;i++){
      const s = 1 + Math.sin(t*2 + i*0.4)*0.06;
      strandA[i].scale.setScalar(s);
      strandB[i].scale.setScalar(s);
    }

    // particle drift
    const arr = pGeo.attributes.position.array;
    for(let i=0;i<pCount;i++){
      arr[i*3+1] += pSpeed[i];
      if(arr[i*3+1] > 35) arr[i*3+1] = -35;
    }
    pGeo.attributes.position.needsUpdate = true;
    points.rotation.y = t*0.02 + mouseX*0.2;

    camera.position.x += ((mouseX*4) - camera.position.x)*0.04;
    camera.position.y += ((-mouseY*3) - camera.position.y)*0.04;
    camera.lookAt(0,0,0);

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  if(!reduce){ animate(); }
  else { renderer.render(scene,camera); }
  } catch(e) { console.warn("3D scene failed to init:", e); }
})();

/* =========================================================
   UI: custom cursor, nav scroll, reveals, counters, hero load
   ========================================================= */
(function(){
  // custom cursor
  const cur = document.getElementById('cursor');
  let cx=innerWidth/2, cy=innerHeight/2, tx=cx, ty=cy;
  window.addEventListener('mousemove', e=>{ tx=e.clientX; ty=e.clientY; });
  (function loop(){ cx+=(tx-cx)*0.2; cy+=(ty-cy)*0.2; cur.style.left=cx+'px'; cur.style.top=cy+'px'; requestAnimationFrame(loop); })();
  document.querySelectorAll('[data-cursor]').forEach(el=>{
    el.addEventListener('mouseenter',()=>cur.classList.add('big'));
    el.addEventListener('mouseleave',()=>cur.classList.remove('big'));
  });

  // nav scrolled state
  const nav = document.getElementById('nav');
  const mask = document.getElementById('scene-mask');
  window.addEventListener('scroll',()=>{
    nav.classList.toggle('scrolled', window.scrollY>40);
    mask.classList.toggle('on', window.scrollY > innerHeight*0.55);
  },{passive:true});

  // hero headline staggered load
  window.addEventListener('load',()=>{
    document.querySelectorAll('h1.mega .row span').forEach((s,i)=>{
      s.style.transform='translateY(110%)';
      s.style.transition='transform .9s cubic-bezier(.2,.8,.2,1)';
      s.style.transitionDelay=(0.15+i*0.12)+'s';
      requestAnimationFrame(()=>{ s.style.transform='translateY(0)'; });
    });
    document.querySelectorAll('.hero .reveal').forEach((el,i)=>{
      setTimeout(()=>el.classList.add('in'), 500+i*120);
    });
  });

  // scroll reveals
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
  },{threshold:0.18});
  document.querySelectorAll('.reveal:not(.hero .reveal)').forEach(el=>io.observe(el));

  // animated counters
  const cio = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if(!en.isIntersecting) return;
      const el = en.target; const target = +el.dataset.count; const suffix = el.dataset.suffix||'';
      const dur = 1400; const start = performance.now();
      function step(now){
        const p = Math.min((now-start)/dur,1);
        const eased = 1-Math.pow(1-p,3);
        el.textContent = Math.round(target*eased) + (p===1?suffix:'');
        if(p<1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      cio.unobserve(el);
    });
  },{threshold:0.6});
  document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el));
})();

/* =========================================================
   Full research overlay open / close
   ========================================================= */
function openResearch(){
  const r = document.getElementById('rfull');
  r.classList.add('open');
  r.scrollTop = 0;
  document.body.style.overflow = 'hidden';
}
function closeResearch(){
  document.getElementById('rfull').classList.remove('open');
  document.body.style.overflow = '';
}
function openTools(){
  const t = document.getElementById('tfull');
  t.classList.add('open');
  t.scrollTop = 0;
  document.body.style.overflow = 'hidden';
}
function closeTools(){
  document.getElementById('tfull').classList.remove('open');
  document.body.style.overflow = '';
}
function openProducts(){
  const p = document.getElementById('pfull');
  p.classList.add('open');
  p.scrollTop = 0;
  document.body.style.overflow = 'hidden';
}
function closeProducts(){
  document.getElementById('pfull').classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e=>{
  if(e.key === 'Escape'){ closeResearch(); closeTools(); closeProducts(); }
});


/* BioOrbis card: glow follows cursor */
(function(){
  const c=document.getElementById('boCard'); if(!c) return;
  c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();
    c.style.setProperty('--lx',((e.clientX-r.left)/r.width*100)+'%');
    c.style.setProperty('--ly',((e.clientY-r.top)/r.height*100)+'%');});
})();
`;
