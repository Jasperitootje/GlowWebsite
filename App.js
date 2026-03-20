import { useState } from "react";

const G = { gold:"#F5C842", goldDark:"#C9A020", black:"#0A0A0A", dark:"#161616", muted:"#888" };

const PLANS = [
  {
    id:"starter", icon:"🌱", name:"Starter", price:"€199", per:"one-time",
    monthlyId:"starter-m", monthlyPrice:"€49", monthlyPer:"/month",
    featured:false, tagline:"Get online, fast.",
    desc:"Everything a small business needs to establish its first professional web presence.",
    features:[
      {label:"Up to 3 pages",note:"Home, Menu & Contact"},
      {label:"Mobile-friendly design",note:"Looks great on any device"},
      {label:"Contact form",note:"Customers reach you directly"},
      {label:"Online menu",note:"Display your products or dishes"},
      {label:"Google Maps integration",note:"Help customers find you"},
      {label:"Basic SEO setup",note:"Get found on Google"},
    ],
    monthly:{includes:["Website hosting","SSL security certificate","Uptime monitoring"]},
    notIncluded:["Reservation system","Advanced SEO","Custom animations","Social media integration","Priority support"],
  },
  {
    id:"professional", icon:"⚡", name:"Professional", price:"€500", per:"one-time",
    monthlyId:"professional-m", monthlyPrice:"€89", monthlyPer:"/month",
    featured:true, tagline:"Grow your business online.",
    desc:"A fully-featured website that converts visitors into customers — with reservations and advanced visibility.",
    features:[
      {label:"Up to 10 pages",note:"Full site with all sections"},
      {label:"Everything in Starter",note:"All Starter features included"},
      {label:"Online reservation system",note:"Customers book directly on your site"},
      {label:"Custom design & animations",note:"Distinctive look tailored to your brand"},
      {label:"Advanced SEO setup",note:"Keyword research, meta tags, sitemaps"},
      {label:"Google Analytics dashboard",note:"See who visits and how"},
    ],
    monthly:{includes:["Website hosting","SSL security certificate","Daily backups","Monthly content updates (up to 5)","Performance monitoring"]},
    notIncluded:["Social media integration"],
  },
  {
    id:"premium", icon:"✦", name:"Premium", price:"€999", per:"one-time",
    monthlyId:"premium-m", monthlyPrice:"€149", monthlyPer:"/month",
    featured:false, tagline:"The complete digital presence.",
    desc:"The highest level of web design and ongoing service — for businesses that want to lead their market.",
    features:[
      {label:"Unlimited pages",note:"As many as your business needs"},
      {label:"Everything in Professional",note:"All Professional features included"},
      {label:"Premium SEO & content strategy",note:"Ongoing keyword targeting & blog setup"},
      {label:"Social media integration",note:"Connect Instagram, Facebook & more"},
      {label:"Priority support",note:"Responses within 2 hours"},
      {label:"Quarterly design refresh",note:"Keep your site current each season"},
    ],
    monthly:{includes:["Website hosting","SSL & advanced security","Daily backups","Unlimited content updates","Social media integration & posting (4×/mo)","Monthly performance report","Priority support"]},
    notIncluded:[],
  },
];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:wght@300;400;500;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
body{background:#0A0A0A}
.r{font-family:'DM Sans',sans-serif;background:#0A0A0A;color:#fff;min-height:100vh;overflow-x:hidden}
.nav{position:sticky;top:0;z-index:100;display:flex;align-items:center;justify-content:space-between;padding:1rem 2.5rem;background:rgba(10,10,10,.93);backdrop-filter:blur(14px);border-bottom:1px solid rgba(245,200,66,.11)}
.nav-logo{font-family:'Playfair Display',serif;font-size:1.45rem;font-weight:900;color:#F5C842;cursor:pointer;letter-spacing:-.5px}
.nav-logo span{color:#fff}
.nav-ul{display:flex;gap:.35rem;list-style:none}
.nb{background:none;border:none;color:#888;font-family:'DM Sans',sans-serif;font-size:.86rem;font-weight:500;cursor:pointer;padding:.42rem .95rem;border-radius:100px;transition:all .2s}
.nb:hover,.nb.on{color:#F5C842;background:rgba(245,200,66,.08)}
.nb.cta{background:#F5C842!important;color:#0A0A0A!important;font-weight:700!important}
.nb.cta:hover{background:#C9A020!important}
.bp{background:#F5C842;color:#0A0A0A;font-family:'DM Sans',sans-serif;font-size:.9rem;font-weight:700;border:none;padding:.82rem 1.7rem;border-radius:100px;cursor:pointer;transition:all .22s}
.bp:hover{background:#C9A020;transform:translateY(-2px);box-shadow:0 8px 28px rgba(245,200,66,.22)}
.bo{background:transparent;color:#fff;font-family:'DM Sans',sans-serif;font-size:.9rem;font-weight:500;border:1px solid rgba(255,255,255,.2);padding:.82rem 1.7rem;border-radius:100px;cursor:pointer;transition:all .22s}
.bo:hover{border-color:#F5C842;color:#F5C842;transform:translateY(-2px)}
.hero{min-height:88vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:6rem 2rem 4rem;position:relative;overflow:hidden}
.hero-bg{position:absolute;inset:0;background:radial-gradient(ellipse 80% 60% at 50% 40%,rgba(245,200,66,.06),transparent 70%);pointer-events:none}
.badge{display:inline-flex;align-items:center;gap:.45rem;background:rgba(245,200,66,.1);border:1px solid rgba(245,200,66,.24);color:#F5C842;font-size:.72rem;font-weight:500;letter-spacing:.12em;text-transform:uppercase;padding:.4rem .95rem;border-radius:100px;margin-bottom:1.9rem}
.hero h1{font-family:'Playfair Display',serif;font-size:clamp(2.8rem,7vw,6.2rem);font-weight:900;line-height:.97;letter-spacing:-2px;margin-bottom:.95rem}
.hero h1 em{font-style:italic;color:#F5C842}
.slogan{font-size:1rem;font-weight:300;color:#888;letter-spacing:.04em;margin-bottom:2.8rem}
.slogan strong{color:#fff;font-weight:500}
.hbtns{display:flex;flex-wrap:wrap;gap:.8rem;justify-content:center;margin-top:2.2rem}
.about{padding:5.5rem 3rem;max-width:1140px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:4.5rem;align-items:center}
.lbl{font-size:.7rem;font-weight:700;letter-spacing:.15em;text-transform:uppercase;color:#F5C842;margin-bottom:1rem}
.about h2{font-family:'Playfair Display',serif;font-size:clamp(1.7rem,3.2vw,2.7rem);font-weight:700;line-height:1.15;margin-bottom:1.2rem}
.about p{color:#aaa;line-height:1.8;font-size:.95rem;margin-bottom:.9rem}
.stats{display:grid;grid-template-columns:1fr 1fr;gap:1.1rem;margin-top:1.6rem}
.stat{background:#161616;border:1px solid rgba(245,200,66,.1);border-radius:13px;padding:1.2rem}
.stat-n{font-family:'Playfair Display',serif;font-size:2.2rem;font-weight:900;color:#F5C842}
.stat-l{font-size:.8rem;color:#888;margin-top:.18rem}
.vis{background:#161616;border:1px solid rgba(245,200,66,.1);border-radius:20px;aspect-ratio:4/5;display:flex;align-items:center;justify-content:center;font-size:5.5rem;position:relative;overflow:hidden}
.vis-glow{position:absolute;width:220px;height:220px;background:radial-gradient(circle,rgba(245,200,66,.16),transparent 70%);border-radius:50%}
.div{height:1px;background:linear-gradient(to right,transparent,rgba(245,200,66,.18),transparent);max-width:720px;margin:0 auto}
.steps{padding:5.5rem 3rem;max-width:1020px;margin:0 auto;text-align:center}
.steps h2{font-family:'Playfair Display',serif;font-size:clamp(1.7rem,3.2vw,2.7rem);margin-bottom:.75rem}
.steps .sub{color:#888;margin-bottom:3.2rem}
.steps-g{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem;margin-bottom:2.8rem}
.step{background:#161616;border:1px solid rgba(255,255,255,.06);border-radius:16px;padding:2rem 1.6rem;text-align:left;transition:border-color .3s}
.step:hover{border-color:rgba(245,200,66,.26)}
.step-n{font-family:'Playfair Display',serif;font-size:2.6rem;font-weight:900;color:rgba(245,200,66,.16);line-height:1;margin-bottom:.8rem}
.step h3{font-size:1rem;font-weight:600;margin-bottom:.45rem}
.step p{font-size:.85rem;color:#888;line-height:1.68}
.ph{padding:4.5rem 3rem 3rem;text-align:center;position:relative;overflow:hidden}
.ph::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 60% 50% at 50% 0%,rgba(245,200,66,.055),transparent 70%)}
.ph .lbl{position:relative}
.ph h1{font-family:'Playfair Display',serif;font-size:clamp(2rem,4.2vw,3.8rem);font-weight:900;line-height:1.04;margin-bottom:.8rem;position:relative}
.ph p{color:#888;font-size:.97rem;max-width:480px;margin:0 auto;position:relative}
.billing-toggle{display:flex;align-items:center;gap:.7rem;justify-content:center;margin-top:1.4rem}
.billing-toggle span{font-size:.82rem;color:#666}
.billing-toggle span.on{color:#fff;font-weight:500}
.tog{width:44px;height:24px;background:#2a2a2a;border-radius:100px;position:relative;cursor:pointer;transition:background .2s;border:1px solid rgba(255,255,255,.08)}
.tog.act{background:#F5C842}
.tog-thumb{position:absolute;top:3px;left:3px;width:16px;height:16px;background:#fff;border-radius:50%;transition:left .2s}
.tog.act .tog-thumb{left:23px;background:#0A0A0A}
.offers-g{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem;max-width:1040px;margin:0 auto;padding:1.8rem 3rem 6rem}
.offer{background:#161616;border:1px solid rgba(255,255,255,.06);border-radius:17px;padding:2rem;transition:all .3s;position:relative;overflow:hidden;display:flex;flex-direction:column}
.offer.feat{border-color:#F5C842;background:linear-gradient(135deg,#1a1600,#161616)}
.offer.feat::after{content:'Most Popular';position:absolute;top:1rem;right:1rem;background:#F5C842;color:#0A0A0A;font-size:.66rem;font-weight:800;letter-spacing:.04em;padding:.24rem .7rem;border-radius:100px}
.offer:hover{transform:translateY(-3px);box-shadow:0 18px 50px rgba(0,0,0,.4)}
.o-icon{font-size:2rem;margin-bottom:1rem}
.offer h3{font-family:'Playfair Display',serif;font-size:1.22rem;font-weight:700;margin-bottom:.18rem}
.o-tag{font-size:.76rem;color:#888;margin-bottom:.85rem;font-style:italic}
.o-price{font-size:1.8rem;font-weight:700;color:#F5C842;line-height:1;margin-bottom:.18rem}
.o-price span{font-size:.8rem;color:#888;font-weight:400}
.o-note{font-size:.72rem;color:#555;margin-bottom:.9rem}
.o-desc{font-size:.82rem;color:#888;line-height:1.62;margin-bottom:1.1rem}
.o-features{list-style:none;display:flex;flex-direction:column;gap:.42rem;margin-bottom:1.4rem;flex:1}
.o-features li{font-size:.8rem;color:#ccc;display:flex;align-items:flex-start;gap:.48rem;line-height:1.42}
.o-features li .fi{color:#F5C842;font-size:.6rem;flex-shrink:0;margin-top:.22rem}
.o-features li .fn{font-weight:600}
.o-features li .fd{color:#555;font-size:.72rem;display:block;margin-top:.04rem}
.o-not{margin-bottom:1.1rem}
.o-not-t{font-size:.68rem;color:#444;text-transform:uppercase;letter-spacing:.08em;margin-bottom:.35rem}
.o-not li{font-size:.76rem;color:#3a3a3a;padding:.1rem 0}
.o-monthly{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);border-radius:9px;padding:.85rem .95rem;margin-bottom:1.1rem}
.o-monthly-t{font-size:.68rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#F5C842;margin-bottom:.45rem}
.o-monthly li{font-size:.74rem;color:#aaa;display:flex;align-items:center;gap:.38rem;margin-bottom:.22rem}
.o-monthly li::before{content:'✓';color:#F5C842;font-size:.62rem}
.rev-sum{max-width:820px;margin:0 auto;padding:0 3rem 2.2rem;display:flex;align-items:center;gap:1.6rem}
.rev-big{font-family:'Playfair Display',serif;font-size:4.2rem;font-weight:900;color:#F5C842;line-height:1}
.rev-stars{font-size:1.2rem;color:#F5C842}
.rev-cnt{color:#888;font-size:.8rem;margin-top:.22rem}
.revs{display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;max-width:820px;margin:0 auto;padding:0 3rem 6rem}
.rv{background:#161616;border:1px solid rgba(255,255,255,.06);border-radius:16px;padding:1.7rem;transition:border-color .3s}
.rv:hover{border-color:rgba(245,200,66,.18)}
.rv-s{color:#F5C842;letter-spacing:2px;margin-bottom:.75rem;font-size:.88rem}
.rv-t{font-size:.88rem;line-height:1.72;color:#ccc;margin-bottom:1.1rem}
.rv-a{display:flex;align-items:center;gap:.65rem}
.av{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#F5C842,#C9A020);display:flex;align-items:center;justify-content:center;font-weight:700;color:#0A0A0A;font-size:.88rem;flex-shrink:0}
.rv-n{font-weight:600;font-size:.84rem}
.rv-sub{font-size:.74rem;color:#888;margin-top:.06rem}
.pw{max-width:1040px;margin:0 auto;padding:0 3rem 6rem}
.pm{display:flex;align-items:center;justify-content:space-between;margin-bottom:1.2rem;flex-wrap:wrap;gap:.9rem}
.ptags{display:flex;gap:.4rem;flex-wrap:wrap}
.tg{background:rgba(245,200,66,.1);border:1px solid rgba(245,200,66,.24);color:#F5C842;font-size:.7rem;padding:.28rem .8rem;border-radius:100px}
.tgg{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);color:#ccc;font-size:.7rem;padding:.28rem .8rem;border-radius:100px}
.brow{background:#1e1e1e;border-radius:13px;overflow:hidden;border:1px solid rgba(255,255,255,.07);box-shadow:0 26px 65px rgba(0,0,0,.55)}
.bbar{background:#2a2a2a;padding:.6rem 1rem;display:flex;align-items:center;gap:.9rem;border-bottom:1px solid rgba(255,255,255,.05)}
.bdots{display:flex;gap:.35rem}
.bd{width:10px;height:10px;border-radius:50%}
.burl{flex:1;background:#1a1a1a;border-radius:5px;padding:.26rem .85rem;font-size:.7rem;color:#555;font-family:monospace}
.pnote{text-align:center;color:#888;font-size:.8rem;margin-top:1.2rem}
.lnkb{background:none;border:none;color:#F5C842;font-size:.8rem;cursor:pointer;text-decoration:underline;font-family:'DM Sans',sans-serif}
.cw{max-width:660px;margin:0 auto;padding:0 3rem 6rem}
.cc{display:grid;grid-template-columns:repeat(3,1fr);gap:.85rem;margin-bottom:2rem}
.cc-c{background:#161616;border:1px solid rgba(255,255,255,.06);border-radius:13px;padding:1.2rem;text-align:center}
.cc-i{font-size:1.6rem;margin-bottom:.38rem}
.cc-l{font-size:.7rem;color:#888;margin-bottom:.2rem}
.cc-v{font-size:.82rem;font-weight:500}
.form{background:#161616;border:1px solid rgba(255,255,255,.06);border-radius:20px;padding:2.6rem}
.fr{display:grid;grid-template-columns:1fr 1fr;gap:.85rem;margin-bottom:.85rem}
.fg{display:flex;flex-direction:column;gap:.4rem;margin-bottom:.85rem}
.fg label{font-size:.78rem;font-weight:500;color:#bbb;letter-spacing:.025em}
.fg input,.fg textarea,.fg select{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:8px;padding:.76rem .9rem;color:#fff;font-family:'DM Sans',sans-serif;font-size:.85rem;outline:none;transition:border-color .2s;resize:vertical}
.fg input:focus,.fg textarea:focus,.fg select:focus{border-color:#F5C842}
.fg select option{background:#111}
.pps{display:flex;gap:.5rem;flex-wrap:wrap}
.pp{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:9px;padding:.65rem .9rem;cursor:pointer;font-family:'DM Sans',sans-serif;color:#aaa;transition:all .18s;text-align:left;flex:1;min-width:105px}
.pp:hover{border-color:rgba(245,200,66,.36);color:#fff}
.pp.sel{border-color:#F5C842;background:rgba(245,200,66,.08);color:#F5C842}
.pp-n{font-weight:600;font-size:.82rem;display:block}
.pp-p{font-size:.68rem;color:#888;display:block;margin-top:.08rem}
.pp.sel .pp-p{color:#C9A020}
.fsub{width:100%;margin-top:.3rem;padding:.9rem}
.toast{position:fixed;bottom:1.6rem;right:1.6rem;background:#F5C842;color:#0A0A0A;font-weight:600;font-size:.86rem;padding:.85rem 1.5rem;border-radius:10px;z-index:999;transition:all .4s cubic-bezier(.34,1.56,.64,1);transform:translateY(100px);opacity:0}
.toast.show{transform:translateY(0);opacity:1}
.foot{border-top:1px solid rgba(255,255,255,.06);padding:2rem 3rem;display:flex;align-items:center;justify-content:space-between}
.foot-logo{font-family:'Playfair Display',serif;font-size:1.1rem;font-weight:900;color:#F5C842}
.foot-txt{font-size:.78rem;color:#888}

/* ── DE GROENE TAFEL demo site ── */
.gt{font-family:'Georgia',serif;background:#FAF8F3;color:#1a1a1a}
.gt *{box-sizing:border-box;margin:0;padding:0}
.gt-nav{background:#1B3A2D;padding:.85rem 2rem;display:flex;align-items:center;justify-content:space-between}
.gt-logo{font-size:1.05rem;font-weight:700;color:#FAF8F3;letter-spacing:.04em}
.gt-logo em{font-style:italic;color:#C8A96E}
.gt-nl{display:flex;gap:.2rem}
.gt-nb{background:none;border:none;color:rgba(250,248,243,.6);font-family:'Georgia',serif;font-size:.74rem;cursor:pointer;padding:.36rem .78rem;border-radius:3px;transition:all .18s}
.gt-nb:hover,.gt-nb.on{color:#FAF8F3;background:rgba(200,169,110,.18)}
.gt-nb.res{background:#C8A96E;color:#1B3A2D;font-weight:700}
.gt-nb.res:hover{background:#b5956a}
.gt-hero{background:linear-gradient(155deg,#1B3A2D 0%,#2a5040 52%,#FAF8F3 100%);padding:2.8rem 2rem 2.4rem;text-align:center}
.gt-ey{font-family:'Georgia',serif;font-size:.64rem;letter-spacing:.22em;text-transform:uppercase;color:#C8A96E;margin-bottom:.65rem}
.gt-ht{font-family:'Georgia',serif;font-size:2rem;font-weight:700;color:#FAF8F3;line-height:1.2;margin-bottom:.55rem}
.gt-ht em{font-style:italic;color:#C8A96E}
.gt-hs{font-family:'Georgia',serif;font-size:.8rem;color:rgba(250,248,243,.68);margin-bottom:1.3rem;line-height:1.55}
.gt-hb{display:flex;gap:.65rem;justify-content:center}
.gt-bg{background:#C8A96E;color:#1B3A2D;font-family:'Georgia',serif;font-size:.74rem;font-weight:700;padding:.5rem 1.15rem;border:none;border-radius:3px;cursor:pointer}
.gt-og{border:1px solid rgba(200,169,110,.45);color:#C8A96E;font-family:'Georgia',serif;font-size:.74rem;padding:.5rem 1.15rem;border-radius:3px;cursor:pointer;background:none}
.gt-ib{background:#fff;border-bottom:1px solid #e8e0d0;padding:.58rem 2rem;display:flex;gap:2rem;justify-content:center}
.gt-ch{display:flex;align-items:center;gap:.36rem;font-family:'Georgia',serif;font-size:.7rem;color:#666}
.gt-cd{width:5px;height:5px;background:#C8A96E;border-radius:50%;flex-shrink:0}
.gt-home-body{padding:1.6rem 2rem 1.8rem;background:#FAF8F3}
.gt-sh{text-align:center;margin-bottom:1.3rem}
.gt-sey{font-family:'Georgia',serif;font-size:.62rem;letter-spacing:.2em;text-transform:uppercase;color:#C8A96E;margin-bottom:.42rem}
.gt-st{font-family:'Georgia',serif;font-size:1.4rem;font-weight:700;color:#1B3A2D}
.gt-sr{width:38px;height:1px;background:#C8A96E;margin:.5rem auto 0}
.gt-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:.9rem}
.gt-card{background:#fff;border:1px solid #e8e0d0;border-radius:5px;padding:1.1rem;text-align:center}
.gt-ci{font-size:1.5rem;margin-bottom:.45rem}
.gt-ct{font-family:'Georgia',serif;font-size:.82rem;font-weight:700;color:#1B3A2D;margin-bottom:.35rem}
.gt-cd2{font-family:'Georgia',serif;font-size:.7rem;color:#888;line-height:1.52;font-style:italic}
.gt-mp{background:#FAF8F3;padding:1.6rem 2rem 1.8rem}
.gt-tabs{display:flex;justify-content:center;gap:.28rem;margin-bottom:1.3rem}
.gt-tab{background:none;border:1px solid #ddd;font-family:'Georgia',serif;font-size:.72rem;padding:.36rem .85rem;border-radius:3px;cursor:pointer;color:#888;transition:all .18s}
.gt-tab.on{border-color:#1B3A2D;background:#1B3A2D;color:#FAF8F3}
.gt-dishes{display:grid;grid-template-columns:1fr 1fr;gap:0}
.gt-dish{padding:1rem 0;border-bottom:1px solid #ece6da;display:flex;align-items:flex-start;justify-content:space-between;gap:.9rem}
.gt-dish:nth-last-child(-n+2){border-bottom:none}
.gt-dn{font-family:'Georgia',serif;font-size:.86rem;font-weight:700;color:#1a1a1a;margin-bottom:.15rem}
.gt-dd{font-family:'Georgia',serif;font-size:.7rem;color:#888;line-height:1.42;font-style:italic}
.gt-da{font-family:'Georgia',serif;font-size:.6rem;color:#bbb;margin-top:.15rem}
.gt-dp{font-family:'Georgia',serif;font-size:.88rem;font-weight:700;color:#C8A96E;white-space:nowrap;flex-shrink:0;padding-right:1rem}
.gt-wine{padding:.68rem 0;border-bottom:1px solid #ece6da;display:flex;justify-content:space-between;align-items:center}
.gt-wine:last-child{border-bottom:none}
.gt-wn{font-family:'Georgia',serif;font-size:.82rem;font-weight:700;color:#1a1a1a}
.gt-wr{font-family:'Georgia',serif;font-size:.68rem;color:#888;font-style:italic}
.gt-wp{font-family:'Georgia',serif;font-size:.82rem;color:#C8A96E;font-weight:700}
.gt-mn{font-family:'Georgia',serif;font-size:.68rem;color:#aaa;text-align:center;font-style:italic;margin-top:1rem}
.gt-rp{background:#FAF8F3;padding:1.6rem 2rem 1.8rem}
.gt-rg{display:grid;grid-template-columns:1fr 1fr;gap:1.3rem;align-items:start}
.gt-fc{background:#fff;border:1px solid #e8e0d0;border-radius:5px;padding:1.3rem}
.gt-ft{font-family:'Georgia',serif;font-size:.96rem;font-weight:700;color:#1B3A2D;margin-bottom:.18rem}
.gt-fs{font-family:'Georgia',serif;font-size:.7rem;color:#888;margin-bottom:1rem;font-style:italic}
.gt-fl{font-family:'Georgia',serif;font-size:.68rem;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:#1B3A2D;display:block;margin-bottom:.3rem}
.gt-fi{width:100%;background:#FAF8F3;border:1px solid #ddd;border-radius:3px;padding:.5rem .7rem;font-family:'Georgia',serif;font-size:.8rem;color:#1a1a1a;outline:none;transition:border-color .18s}
.gt-fi:focus{border-color:#C8A96E}
.gt-frow{display:grid;grid-template-columns:1fr 1fr;gap:.55rem;margin-bottom:.75rem}
.gt-fg{margin-bottom:.75rem}
.gt-sub{width:100%;background:#1B3A2D;color:#FAF8F3;font-family:'Georgia',serif;font-size:.8rem;font-weight:700;border:none;padding:.68rem;border-radius:3px;cursor:pointer;margin-top:.35rem;letter-spacing:.04em}
.gt-conf{background:#f0f7f3;border:1px solid #c8e6d5;border-radius:5px;padding:1.2rem;text-align:center}
.gt-conf-i{font-size:1.7rem;margin-bottom:.45rem}
.gt-conf-t{font-family:'Georgia',serif;font-size:.92rem;font-weight:700;color:#1B3A2D;margin-bottom:.28rem}
.gt-conf-s{font-family:'Georgia',serif;font-size:.73rem;color:#666;line-height:1.55}
.gt-ic{background:#fff;border:1px solid #e8e0d0;border-radius:5px;padding:1.3rem}
.gt-ict{font-family:'Georgia',serif;font-size:.68rem;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:#C8A96E;margin-bottom:.9rem}
.gt-ir{display:flex;justify-content:space-between;padding:.5rem 0;border-bottom:1px solid #f0e8da;font-family:'Georgia',serif;font-size:.76rem}
.gt-ir:last-child{border-bottom:none}
.gt-id{color:#1a1a1a;font-weight:600}
.gt-ih{color:#1B3A2D;font-weight:500}
.gt-icl{color:#bbb}
.gt-mb{background:#f0f7f3;border-radius:4px;padding:.85rem;text-align:center;margin-top:.9rem}
.gt-mbt{font-family:'Georgia',serif;font-size:.78rem;font-weight:700;color:#1B3A2D;margin-bottom:.18rem}
.gt-mba{font-family:'Georgia',serif;font-size:.7rem;color:#666}
.gt-note{font-family:'Georgia',serif;font-size:.68rem;color:#aaa;text-align:center;font-style:italic;margin-top:.7rem}
.gt-foot{background:#1B3A2D;padding:.85rem 2rem;display:flex;justify-content:space-between;align-items:center}
.gt-fn{font-family:'Georgia',serif;font-size:.82rem;font-weight:700;color:#FAF8F3}
.gt-fc2{font-family:'Georgia',serif;font-size:.66rem;color:rgba(250,248,243,.38)}
`;

const MENU = {
  starters:[
    {n:"Amuse-bouche",d:"Chef's daily selection of two small bites",p:"—",a:""},
    {n:"Brandade de Morue",d:"Salted cod mousse, grilled crostini, parsley oil",p:"€12,50",a:"fish, gluten"},
    {n:"Vitello Tonnato",d:"Thinly sliced veal, tuna cream, fried capers",p:"€14,00",a:"fish, egg"},
    {n:"Burrata & Heirloom Tomato",d:"Stracciatella, aged balsamic, fresh basil",p:"€13,50",a:"dairy (v)"},
  ],
  mains:[
    {n:"Catch of the Day",d:"Ask your server — pan-fried, seasonal vegetables, beurre blanc",p:"€24,50",a:"fish, dairy"},
    {n:"Côte de Boeuf (2p.)",d:"300g dry-aged beef, hand-cut frites, béarnaise sauce",p:"€52,00",a:"egg, dairy"},
    {n:"Risotto ai Funghi",d:"Arborio, porcini & chestnut mushrooms, aged Parmesan",p:"€19,50",a:"dairy (v)"},
    {n:"Duck Confit",d:"Slow-cooked leg, white bean cassoulet, gremolata",p:"€27,00",a:""},
  ],
  desserts:[
    {n:"Tarte Tatin",d:"Caramelised apple, crème fraîche, vanilla ice cream",p:"€9,00",a:"gluten, dairy, egg"},
    {n:"Chocolate Fondant",d:"70% Valrhona, salted caramel, almond crumble",p:"€10,50",a:"gluten, dairy, nuts"},
    {n:"Cheese Selection",d:"Three cheeses, quince paste, walnut bread",p:"€14,00",a:"dairy, gluten, nuts"},
    {n:"Sorbet du Jour",d:"Ask your server for today's flavours",p:"€7,50",a:"(ve)"},
  ],
  wine:[
    {n:"Chablis 1er Cru 'Montée de Tonnerre'",r:"Burgundy, FR",p:"€58"},
    {n:"Barolo Serralunga d'Alba",r:"Piedmont, IT",p:"€72"},
    {n:"Sancerre Rouge",r:"Loire Valley, FR",p:"€49"},
    {n:"Grüner Veltliner Smaragd",r:"Wachau, AT",p:"€44"},
  ],
};

function DemoSite() {
  const [dp, setDp] = useState("home");
  const [mt, setMt] = useState("starters");
  const [done, setDone] = useState(false);
  const [rd, setRd] = useState({date:"",time:"19:00",guests:"2",name:"",email:"",note:""});

  const goRes = () => { setDp("res"); setDone(false); };
  const submit = () => { if (rd.name && rd.date) setDone(true); };

  return (
    <div className="gt">
      <div className="gt-nav">
        <div className="gt-logo">De Groene <em>Tafel</em></div>
        <div className="gt-nl">
          <button className={`gt-nb${dp==="home"?" on":""}`} onClick={()=>setDp("home")}>Home</button>
          <button className={`gt-nb${dp==="menu"?" on":""}`} onClick={()=>setDp("menu")}>Menu</button>
          <button className="gt-nb res" onClick={goRes}>Reserve a Table</button>
        </div>
      </div>

      {dp==="home" && <>
        <div className="gt-hero">
          <div className="gt-ey">Amsterdam · Fine Dining</div>
          <div className="gt-ht">Where <em>Simplicity</em><br/>Becomes Excellence</div>
          <div className="gt-hs">Seasonal French-Dutch cuisine in the heart of the Jordaan.<br/>Tuesday through Sunday, from noon.</div>
          <div className="gt-hb">
            <button className="gt-bg" onClick={goRes}>Reserve a Table</button>
            <button className="gt-og" onClick={()=>setDp("menu")}>View Menu</button>
          </div>
        </div>
        <div className="gt-ib">
          {["Tue–Sun 12:00–22:00","Jordaan, Amsterdam","+31 20 123 45 67","Reservations recommended"].map(t=>(
            <div className="gt-ch" key={t}><div className="gt-cd"/><span>{t}</span></div>
          ))}
        </div>
        <div className="gt-home-body">
          <div className="gt-sh">
            <div className="gt-sey">Our Philosophy</div>
            <div className="gt-st">Seasonal. Local. Refined.</div>
            <div className="gt-sr"/>
          </div>
          <div className="gt-cards">
            {[{i:"🌿",t:"Farm to Table",d:"We source from 12 Dutch and Belgian farms. Every ingredient is chosen for the season."},
              {i:"🍷",t:"Natural Wines",d:"Our cellar features over 80 labels — mostly biodynamic, always food-friendly."},
              {i:"🕯️",t:"Intimate Setting",d:"32 covers. A room designed for conversation, not noise. Reservations recommended."}
            ].map(c=>(
              <div className="gt-card" key={c.t}>
                <div className="gt-ci">{c.i}</div>
                <div className="gt-ct">{c.t}</div>
                <div className="gt-cd2">{c.d}</div>
              </div>
            ))}
          </div>
        </div>
      </>}

      {dp==="menu" && <div className="gt-mp">
        <div className="gt-sh" style={{marginBottom:"1.1rem"}}>
          <div className="gt-sey">À La Carte</div>
          <div className="gt-st">Our Menu</div>
          <div className="gt-sr"/>
          <p style={{fontFamily:"'Georgia',serif",fontSize:".68rem",color:"#888",marginTop:".6rem",fontStyle:"italic"}}>Menu changes seasonally · All prices include VAT · Allergens listed below each dish</p>
        </div>
        <div className="gt-tabs">
          {[["starters","Starters"],["mains","Mains"],["desserts","Desserts"],["wine","Wine"]].map(([id,l])=>(
            <button key={id} className={`gt-tab${mt===id?" on":""}`} onClick={()=>setMt(id)}>{l}</button>
          ))}
        </div>
        {mt!=="wine" ? (
          <div className="gt-dishes">
            {MENU[mt].map(d=>(
              <div className="gt-dish" key={d.n}>
                <div>
                  <div className="gt-dn">{d.n}</div>
                  <div className="gt-dd">{d.d}</div>
                  {d.a && <div className="gt-da">{d.a}</div>}
                </div>
                <div className="gt-dp">{d.p}</div>
              </div>
            ))}
          </div>
        ) : (
          <div>
            <div style={{fontFamily:"'Georgia',serif",fontSize:".68rem",color:"#aaa",fontStyle:"italic",marginBottom:".9rem",textAlign:"center"}}>Selection by the bottle · ask for the full wine list</div>
            {MENU.wine.map(w=>(
              <div className="gt-wine" key={w.n}>
                <div><div className="gt-wn">{w.n}</div><div className="gt-wr">{w.r}</div></div>
                <div className="gt-wp">{w.p}</div>
              </div>
            ))}
          </div>
        )}
        <div className="gt-mn">(v) vegetarian · (ve) vegan · Please inform us of any allergies when booking</div>
      </div>}

      {dp==="res" && <div className="gt-rp">
        <div className="gt-sh" style={{marginBottom:"1.2rem"}}>
          <div className="gt-sey">Book Your Evening</div>
          <div className="gt-st">Reserve a Table</div>
          <div className="gt-sr"/>
        </div>
        <div className="gt-rg">
          <div className="gt-fc">
            {!done ? <>
              <div className="gt-ft">Make a Reservation</div>
              <div className="gt-fs">We confirm by email within one hour.</div>
              <div className="gt-frow">
                <div className="gt-fg">
                  <label className="gt-fl">Date</label>
                  <input className="gt-fi" type="date" value={rd.date} onChange={e=>setRd(r=>({...r,date:e.target.value}))}/>
                </div>
                <div className="gt-fg">
                  <label className="gt-fl">Time</label>
                  <select className="gt-fi" value={rd.time} onChange={e=>setRd(r=>({...r,time:e.target.value}))}>
                    {["12:00","12:30","13:00","13:30","18:00","18:30","19:00","19:30","20:00","20:30","21:00"].map(t=><option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div className="gt-fg">
                <label className="gt-fl">Guests</label>
                <select className="gt-fi" value={rd.guests} onChange={e=>setRd(r=>({...r,guests:e.target.value}))}>
                  {["1","2","3","4","5","6","7","8"].map(n=><option key={n}>{n} {n==="1"?"guest":"guests"}</option>)}
                </select>
              </div>
              <div className="gt-fg">
                <label className="gt-fl">Full Name</label>
                <input className="gt-fi" type="text" placeholder="Your name" value={rd.name} onChange={e=>setRd(r=>({...r,name:e.target.value}))}/>
              </div>
              <div className="gt-fg">
                <label className="gt-fl">Email Address</label>
                <input className="gt-fi" type="email" placeholder="your@email.com" value={rd.email} onChange={e=>setRd(r=>({...r,email:e.target.value}))}/>
              </div>
              <div className="gt-fg">
                <label className="gt-fl">Special Requests <span style={{fontWeight:400,textTransform:"none",letterSpacing:0,color:"#bbb"}}>(optional)</span></label>
                <input className="gt-fi" type="text" placeholder="Allergies, occasions, seating preference…" value={rd.note} onChange={e=>setRd(r=>({...r,note:e.target.value}))}/>
              </div>
              <button className="gt-sub" onClick={submit}>Confirm Reservation →</button>
              <div style={{fontFamily:"'Georgia',serif",fontSize:".66rem",color:"#bbb",textAlign:"center",marginTop:".55rem",fontStyle:"italic"}}>No payment required · Free cancellation up to 24h before</div>
            </> : <div className="gt-conf">
              <div className="gt-conf-i">✉️</div>
              <div className="gt-conf-t">Reservation Confirmed</div>
              <div className="gt-conf-s">
                Thank you, <strong>{rd.name}</strong>. We have reserved a table for <strong>{rd.guests} {rd.guests==="1"?"guest":"guests"}</strong> on <strong>{rd.date}</strong> at <strong>{rd.time}</strong>.<br/><br/>
                A confirmation has been sent to <strong>{rd.email||"your email address"}</strong>. We look forward to welcoming you.
              </div>
              <button style={{marginTop:".9rem",background:"none",border:"1px solid #c8e6d5",borderRadius:"3px",padding:".42rem .9rem",fontFamily:"'Georgia',serif",fontSize:".74rem",color:"#1B3A2D",cursor:"pointer"}} onClick={()=>{setDone(false);setRd({date:"",time:"19:00",guests:"2",name:"",email:"",note:""});}}>
                Make another reservation
              </button>
            </div>}
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:"1rem"}}>
            <div className="gt-ic">
              <div className="gt-ict">Opening Hours</div>
              {[["Monday","Closed"],["Tuesday – Thursday","12:00 – 21:30"],["Friday – Saturday","12:00 – 22:30"],["Sunday","12:00 – 20:30"]].map(([d,h])=>(
                <div className="gt-ir" key={d}><span className="gt-id">{d}</span><span className={h==="Closed"?"gt-icl":"gt-ih"}>{h}</span></div>
              ))}
            </div>
            <div className="gt-ic">
              <div className="gt-ict">Find Us</div>
              <div className="gt-mb"><div className="gt-mbt">📍 De Groene Tafel</div><div className="gt-mba">Westerstraat 44, Amsterdam</div></div>
              <div style={{display:"flex",flexDirection:"column",gap:".35rem",marginTop:".8rem"}}>
                <div style={{fontFamily:"'Georgia',serif",fontSize:".74rem",color:"#666"}}>📞 +31 20 123 45 67</div>
                <div style={{fontFamily:"'Georgia',serif",fontSize:".74rem",color:"#666"}}>✉ info@degroeentafel.nl</div>
              </div>
            </div>
            <div className="gt-ic">
              <div className="gt-ict">Good to Know</div>
              {["Reservations strongly recommended on weekends","Dietary requirements accommodated with advance notice","Private dining available for groups of 8–14","Free parking on Westerstraat after 19:00"].map(n=>(
                <div key={n} style={{fontFamily:"'Georgia',serif",fontSize:".71rem",color:"#666",padding:".36rem 0",borderBottom:"1px solid #f0e8da",lineHeight:1.45}}>{n}</div>
              ))}
            </div>
          </div>
        </div>
      </div>}

      <div className="gt-foot">
        <div className="gt-fn">De Groene Tafel</div>
        <div className="gt-fc2">© 2026 · Westerstraat 44, Amsterdam</div>
      </div>
    </div>
  );
}

function NavBar({ page, goTo }) {
  return (
    <nav className="nav">
      <div className="nav-logo" onClick={()=>goTo("home","")}>Glow<span>Website</span></div>
      <ul className="nav-ul">
        {[["home","Home"],["offers","What We Offer"],["reviews","Reviews"],["portfolio","Portfolio"]].map(([id,l])=>(
          <li key={id}><button className={`nb${page===id?" on":""}`} onClick={()=>goTo(id,"")}>{l}</button></li>
        ))}
        <li><button className={`nb cta${page==="contact"?" on":""}`} onClick={()=>goTo("contact","")}>Contact Us</button></li>
      </ul>
    </nav>
  );
}
function Footer(){return(<div className="foot"><div className="foot-logo">GlowWebsite</div><div className="foot-txt">© 2026 GlowWebsite · Your Business in the Spotlight</div></div>);}

function HomePage({goTo}){return(<div>
  <section className="hero"><div className="hero-bg"/>
    <h1>Your Business<br/>in the <em>Spotlight</em></h1>
    <div className="hbtns"><button className="bp" onClick={()=>goTo("offers","")}>What We Offer</button><button className="bo" onClick={()=>goTo("portfolio","")}>See Our Work</button></div>
  </section>
  <section className="about">
    <div>
      <p className="lbl">✦ Who We Are</p>
      <h2>We put small businesses on the digital map</h2>
      <p>GlowWebsite was founded with one belief: every local business deserves a stunning online presence — not just the big corporations. We build fast, beautiful, and effective websites tailored to restaurants, boutiques, salons, and all kinds of small businesses.</p>
      <p>From your first conversation with us to the moment your website goes live, we handle everything. No technical headaches, no confusing jargon — just results that bring customers to your door.</p>
      <div className="stats">
        <div className="stat"><div className="stat-n">72h</div><div className="stat-l">Average delivery</div></div>
        <div className="stat"><div className="stat-n">24/7</div><div className="stat-l">Support included</div></div>
      </div>
    </div>
    <div className="vis"><div className="vis-glow"/><span style={{position:"relative",zIndex:1}}>✦</span></div>
  </section>
  <div className="div"/>
  <section className="steps">
    <p className="lbl">✦ How It Works</p><h2>From idea to online in 3 steps</h2><p className="sub">Getting your business online has never been this simple.</p>
    <div className="steps-g">
      {[{n:"01",t:"Tell us about your business",p:"Fill out our quick contact form or send us an email. We'll learn what makes your business unique and what you want to achieve online."},
        {n:"02",t:"We design & build for you",p:"Our team creates a custom design that fits your brand. You'll see a preview before anything goes live — your feedback shapes everything."},
        {n:"03",t:"Go live & grow",p:"We launch your site and hand over the keys. Need updates later? We're always just a message away with our ongoing support plans."}
      ].map(s=>(<div className="step" key={s.n}><div className="step-n">{s.n}</div><h3>{s.t}</h3><p>{s.p}</p></div>))}
    </div>
    <button className="bp" onClick={()=>goTo("contact","")}>Start Today — It's Free to Ask</button>
  </section>
  <Footer/>
</div>);}

function OffersPage({goTo}){
  const [monthly,setMonthly]=useState(false);
  return(<div>
    <div className="ph">
      <p className="lbl">✦ Packages</p>
      <h1>What We <em style={{fontStyle:"italic",color:G.gold}}>Offer</em></h1>
      <p>Clear pricing, clear differences. Every plan is built around what your business actually needs.</p>
      <div className="billing-toggle">
        <span className={!monthly?"on":""}>One-time</span>
        <div className={`tog${monthly?" act":""}`} onClick={()=>setMonthly(m=>!m)}><div className="tog-thumb"/></div>
        <span className={monthly?"on":""}>Monthly subscription</span>
        {monthly&&<span style={{background:"rgba(245,200,66,.1)",border:"1px solid rgba(245,200,66,.22)",color:G.gold,fontSize:".67rem",padding:".18rem .58rem",borderRadius:"100px"}}>Hosting + care included</span>}
      </div>
    </div>
    <div className="offers-g">
      {PLANS.map(p=>(
        <div className={`offer${p.featured?" feat":""}`} key={p.id}>
          <div className="o-icon">{p.icon}</div>
          <h3>{p.name}</h3>
          <p className="o-tag">{p.tagline}</p>
          {monthly?(<><div className="o-price">{p.monthlyPrice}<span>{p.monthlyPer}</span></div><p className="o-note">+ one-time setup ({p.price})</p></>):(<><div className="o-price">{p.price}<span> {p.per}</span></div><p className="o-note">Optional care plan: {p.monthlyPrice}/mo</p></>)}
          <p className="o-desc">{p.desc}</p>
          <ul className="o-features">{p.features.map(f=>(<li key={f.label}><span className="fi">✦</span><span><span className="fn">{f.label}</span><span className="fd">{f.note}</span></span></li>))}</ul>
          {monthly&&(<div className="o-monthly"><div className="o-monthly-t">Care Plan Includes</div><ul style={{listStyle:"none"}}>{p.monthly.includes.map(i=>(<li key={i}>{i}</li>))}</ul></div>)}
          {!monthly&&p.notIncluded.length>0&&(<div className="o-not"><div className="o-not-t">Not included</div><ul style={{listStyle:"none"}}>{p.notIncluded.map(n=>(<li key={n} style={{fontSize:".76rem",color:"#3a3a3a",padding:".1rem 0"}}>— {n}</li>))}</ul></div>)}
          <button className={p.featured?"bp":"bo"} onClick={()=>goTo("contact",monthly?p.monthlyId:p.id)}>Get Started</button>
        </div>
      ))}
    </div>
    <Footer/>
  </div>);
}

function ReviewsPage(){
  const reviews=[
    {s:"★★★★★",t:"I had been putting off getting a website for two years because it always seemed complicated and expensive. GlowWebsite sorted everything out in less than a week. We've seen a noticeable increase in reservations since going online, especially from people who found us through Google.",i:"T",n:"Thomas van der Berg",sub:"Restaurant owner, Rotterdam"},
    {s:"★★★★★",t:"The design they came up with was nothing like the template sites I'd been looking at. It actually looks like us. Since launching I've had more new clients booking online rather than having to call, which has made things a lot easier to manage.",i:"A",n:"Annika Smits",sub:"Salon owner, Amsterdam"},
    {s:"★★★★★",t:"I was sceptical at first, but the team was patient with my questions and never made me feel like I was being difficult. The site went live on time and exactly as discussed. Very happy.",i:"R",n:"Remi Dubois",sub:"Bakery owner, Utrecht"},
    {s:"★★★★☆",t:"Good value for what you get. We went with the Professional package and the reservation system alone has paid for itself. One round of revisions took slightly longer than expected, but the final result was great.",i:"L",n:"Laura Jansen",sub:"Restaurant owner, Den Haag"},
  ];
  return(<div>
    <div className="ph"><p className="lbl">✦ Client Reviews</p><h1>What Our <em style={{fontStyle:"italic",color:G.gold}}>Clients</em> Say</h1><p>Honest feedback from business owners we've worked with.</p></div>
    <div className="rev-sum"><div className="rev-big">4.9</div><div><div className="rev-stars">★★★★★</div><div className="rev-cnt">Based on 47 reviews</div></div></div>
    <div className="revs">{reviews.map(r=>(<div className="rv" key={r.n}><div className="rv-s">{r.s}</div><p className="rv-t">"{r.t}"</p><div className="rv-a"><div className="av">{r.i}</div><div><div className="rv-n">{r.n}</div><div className="rv-sub">{r.sub}</div></div></div></div>))}</div>
    <Footer/>
  </div>);
}

function PortfolioPage({goTo}){return(<div>
  <div className="ph"><p className="lbl">✦ Our Work</p><h1>Our <em style={{fontStyle:"italic",color:G.gold}}>Portfolio</em></h1><p>A fully working example — click Menu and Reserve a Table to see it in action.</p></div>
  <div className="pw">
    <div className="pm">
      <div>
        <div style={{fontSize:".7rem",fontWeight:700,letterSpacing:".12em",textTransform:"uppercase",color:G.gold,marginBottom:".3rem"}}>✦ Example Project — Restaurant</div>
        <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.6rem",fontWeight:700}}>De Groene Tafel — Concept Website</h2>
        <p style={{color:G.muted,fontSize:".82rem",marginTop:".22rem"}}>A fictional restaurant created to demonstrate our design and features</p>
      </div>
      <div className="ptags"><span className="tg">Restaurant</span><span className="tgg">Digital Menu</span><span className="tgg">Online Reservations</span><span className="tgg">Concept</span></div>
    </div>
    <div className="brow">
      <div className="bbar"><div className="bdots"><div className="bd" style={{background:"#ff5f57"}}/><div className="bd" style={{background:"#ffbd2e"}}/><div className="bd" style={{background:"#28c840"}}/></div><div className="burl">www.degroeentafel.nl</div></div>
      <DemoSite/>
    </div>
    <p className="pnote">This is a concept we designed to demonstrate what's possible. Your website will be built entirely around your brand. <button className="lnkb" onClick={()=>goTo("contact","")}>Contact us to get started →</button></p>
  </div>
  <Footer/>
</div>);}

function ContactPage({showToast,selectedPlan,setSelectedPlan}){
  const opts=[
    ...PLANS.map(p=>({id:p.id,icon:p.icon,name:p.name,price:`${p.price} ${p.per}`})),
    ...PLANS.map(p=>({id:p.monthlyId,icon:p.icon,name:`${p.name} (monthly)`,price:`${p.monthlyPrice}${p.monthlyPer}`})),
    {id:"unsure",icon:"🤔",name:"Not sure yet",price:"We'll help you choose"},
  ];
  return(<div>
    <div className="ph"><p className="lbl">✦ Get In Touch</p><h1>Let's <em style={{fontStyle:"italic",color:G.gold}}>Talk</em></h1><p>Tell us about your business and we'll come back to you within 24 hours — completely free.</p></div>
    <div className="cw">
      <div className="cc">{[{icon:"📧",lbl:"Email us",val:"hello@glowwebsite.nl"},{icon:"📞",lbl:"Call us",val:"+31 6 38 06 79 08"},{icon:"📍",lbl:"Based in",val:"Rotterdam, NL"}].map(c=>(<div className="cc-c" key={c.lbl}><div className="cc-i">{c.icon}</div><div className="cc-l">{c.lbl}</div><div className="cc-v">{c.val}</div></div>))}</div>
      <div className="form">
        <div className="fr"><div className="fg"><label>First name</label><input type="text" placeholder="Jan"/></div><div className="fg"><label>Last name</label><input type="text" placeholder="de Vries"/></div></div>
        <div className="fg"><label>Business name</label><input type="text" placeholder="Your Restaurant or Shop"/></div>
        <div className="fg"><label>Email address</label><input type="email" placeholder="you@yourbusiness.nl"/></div>
        <div className="fg"><label>Type of business</label><select defaultValue=""><option value="" disabled>Select your industry…</option>{["Restaurant / Café","Salon / Spa","Bakery / Food shop","Retail / Boutique","Wellness / Fitness","Other"].map(o=><option key={o}>{o}</option>)}</select></div>
        <div className="fg">
          <label>Which package interests you?</label>
          <div className="pps">{opts.map(p=>(<button key={p.id} className={`pp${selectedPlan===p.id?" sel":""}`} onClick={()=>setSelectedPlan(selectedPlan===p.id?"":p.id)}><span className="pp-n">{p.icon} {p.name}</span><span className="pp-p">{p.price}</span></button>))}</div>
        </div>
        <div className="fg"><label>Tell us about your business & goals</label><textarea rows={5} placeholder="What does your business do? What would you love your website to achieve?"/></div>
        <button className="bp fsub" onClick={showToast}>Send Message ✦</button>
      </div>
    </div>
    <Footer/>
  </div>);
}

export default function GlowWebsite(){
  const [page,setPage]=useState("home");
  const [plan,setPlan]=useState("");
  const [toast,setToast]=useState(false);
  const showToast=()=>{setToast(true);setTimeout(()=>setToast(false),3500);};
  const goTo=(p,pl)=>{setPage(p);if(pl!==undefined)setPlan(pl);window.scrollTo({top:0});};
  return(<><style>{CSS}</style><div className="r">
    <NavBar page={page} goTo={goTo}/>
    {page==="home"&&<HomePage goTo={goTo}/>}
    {page==="offers"&&<OffersPage goTo={goTo}/>}
    {page==="reviews"&&<ReviewsPage/>}
    {page==="portfolio"&&<PortfolioPage goTo={goTo}/>}
    {page==="contact"&&<ContactPage showToast={showToast} selectedPlan={plan} setSelectedPlan={setPlan}/>}
    <div className={`toast${toast?" show":""}`}>✦ Message sent! We'll be in touch soon.</div>
  </div></>);
}