import React, { useState, useEffect } from 'react';

export default function App() {
  const [lang, setLang] = useState('EN');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Noto+Sans+Myanmar:wght@400;500;600&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  const mm = lang === 'MM';

  const text = {
    subtitle: mm ? 'ကြော့ရှင်းမှု၏ အနုပညာ' : 'THE ART OF THOUGHTFUL ELEGANCE',
    about: mm ? 'NOVEMRA အကြောင်း' : 'THE STORY OF NOVEMRA',
    story: mm
      ? 'NOVEMRA သည် ကိုယ်ပိုင်အမှတ်သညာ၊ အနုပညာနှင့် ရည်ရွယ်ချက်ရှိရှိ ဖန်တီးထားသော ကြော့ရှင်းမှုတို့ကို ကိုယ်စားပြုသည်။ ရိုးရှင်းမှု၏ အလှတရားနှင့် အသေးစိတ်တိုင်း၏ အဓိပ္ပါယ်ကို အခြေခံကာ အချိန်ကာလကို ကျော်လွန်သော ဒီဇိုင်းနှင့် ခေတ်မီကိုယ်ပိုင်ဟန်တို့ကို ပေါင်းစပ်ထားသည်။'
      : 'NOVEMRA is more than a name. It is an expression of individuality, artistry, and thoughtful elegance. Inspired by the beauty of simplicity and the meaning behind every detail, we bring together timeless design and modern identity.',
    vision: mm ? 'ကျွန်တော်တို့၏ မျှော်မှန်းချက်' : 'OUR PHILOSOPHY',
    visionText: mm
      ? 'စစ်မှန်သော ကြော့ရှင်းမှုသည် ခေတ်ရေစီးကြောင်းတစ်ခုတည်းတွင် မတည်ရှိပါ။ ၎င်းသည် အတွေးအခေါ်၊ အသေးစိတ်အနုပညာနှင့် ကိုယ်ပိုင်အမှတ်သညာတို့တွင် တည်ရှိသည်။'
      : 'True elegance is not defined by trends or appearances. It lives in the thought, character, and meaning behind every detail.',
    coming: mm
      ? 'ပထမဆုံး Collection ကို မကြာမီ မိတ်ဆက်ပါမည်'
      : 'OUR FIRST COLLECTION IS COMING SOON',
    contact: mm
      ? 'ကျွန်တော်တို့၏ ခရီးစဉ်ကို လိုက်လံကြည့်ရှုပါ'
      : 'FOLLOW OUR JOURNEY',
  };

  const font = mm
    ? "'Noto Sans Myanmar', sans-serif"
    : "'Cormorant Garamond', serif";

  return (
    <div
      style={{
        background: '#062F28',
        color: '#E5E4E2',
        minHeight: '100vh',
        fontFamily: font,
      }}
    >
      <style>{`
        * { box-sizing:border-box; }
        html { scroll-behavior:smooth; }
        body { margin:0; }
        .nav { display:flex; justify-content:space-between; align-items:center; padding:24px 7%; border-bottom:1px solid #34564D; }
        .nav a { color:#D5D9D5; text-decoration:none; font-size:12px; letter-spacing:2px; margin-left:22px; }
        .hero { min-height:620px; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; padding:70px 20px; position:relative; overflow:hidden; }
        .orb { width:250px; height:250px; border-radius:50%; position:absolute; top:80px; background:radial-gradient(circle at 35% 30%, #8AAB9A 0%, #326D5A 20%, #104536 48%, #041D18 75%); box-shadow:0 0 90px #3C806044, inset -20px -25px 50px #001A15; opacity:.75; }
        .heroContent { position:relative; z-index:2; margin-top:150px; }
        .brand { font-size:clamp(48px, 10vw, 90px); letter-spacing:12px; font-weight:400; margin:10px 0 18px; }
        .slogan { font-size:clamp(16px, 3vw, 23px); letter-spacing:2px; }
        .eyebrow { font-family:Arial,sans-serif; font-size:10px; letter-spacing:4px; color:#B7C7BE; }
        .section { max-width:850px; margin:auto; padding:90px 9%; text-align:center; border-top:1px solid #34564D; }
        .section h2 { font-size:25px; font-weight:400; letter-spacing:4px; }
        .section p { font-size:17px; line-height:2.1; color:#D0D8D2; }
        .coming { text-align:center; padding:75px 20px; background:#041F1A; }
        .footer { padding:30px 15px; text-align:center; color:#AAB8B0; font:10px Arial,sans-serif; letter-spacing:2px; }
        button { cursor:pointer; }
        @media(max-width:600px) {
          .nav { padding:20px 5%; }
          .nav a { margin-left:10px; font-size:10px; }
          .orb { width:210px; height:210px; }
          .hero { min-height:560px; }
          .section { padding:65px 8%; }
        }
      
      
      
        .menuToggle {
          display: block;
        }
      
        .mobileMenu {
          display: flex;
          flex-direction: column;
          gap: 22px;
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: #062F28;
          padding: 30px;
          border-top: 1px solid #34564D;
          z-index: 20;
        }
      
        .mobileMenu a {
          color: #E5E4E2;
          text-decoration: none;
          letter-spacing: 3px;
     
.nav {
  position: relative;
}

.desktopLinks {
  display: flex;
  align-items: center;
  gap: 18px;
}

.desktopLinks button,
.mobileMenu button {
  background: transparent;
  color: #E5E4E2;
  border: 1px solid #AAB8B0;
  padding: 8px 12px;
}

.menuToggle {
  display: none;
  background: transparent;
  color: #E5E4E2;
  border: 1px solid #AAB8B0;
  padding: 8px 12px;
  font-size: 18px;
}

.mobileMenu {
  display: none;
}

@media(max-width:700px) {
  .desktopLinks {
    display: none;
  }

  .menuToggle {
    display: block;
  }

  .mobileMenu {
    display: flex;
    flex-direction: column;
    gap: 22px;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: #062F28;
    padding: 30px;
    border-top: 1px solid #34564D;
    z-index: 20;
  }

  .mobileMenu a {
    color: #E5E4E2;
    text-decoration: none;
    letter-spacing: 3px;
  }
}
   }
      }
      `}
      </style>
      
<header className="nav">
  <div style={{letterSpacing:"5px", fontSize:"20px"}}>
    NOVEMRA
  </div>

  <div className="desktopLinks">
    <a href="#home">HOME</a>
    <a href="#about">ABOUT</a>
    <a href="#philosophy">PHILOSOPHY</a>
    <a href="#coming">COMING SOON</a>
    <button onClick={() => setLang(mm ? "EN" : "MM")}>
      {mm ? "EN" : "MM"}
    </button>
  </div>

  <button
    className="menuToggle"
    onClick={() => setMenuOpen(!menuOpen)}
  >
    {menuOpen ? "" : ""}
  </button>

  {menuOpen && (
    <div className="mobileMenu">
      <a href="#home" onClick={() => setMenuOpen(false)}>
        {mm ? "ပင်မ" : "HOME"}
      </a>
      <a href="#about" onClick={() => setMenuOpen(false)}>
        {mm ? "အကြောင်း" : "ABOUT"}
      </a>
      <a href="#philosophy" onClick={() => setMenuOpen(false)}>
        {mm ? "ခံယူချက်" : "PHILOSOPHY"}
      </a>
      <a href="#coming" onClick={() => setMenuOpen(false)}>
        {mm ? "မကြာမီ" : "COMING SOON"}
      </a>
      <button onClick={() => {
        setLang(mm ? "EN" : "MM");
        setMenuOpen(false);
      }}>
        {mm ? "ENGLISH" : "မြန်မာ"}
      </button>
    </div>
  )}
</header>


      <main>
        <section className="hero" id="home">
          <div className="heroContent">
            <p className="eyebrow">{text.subtitle}</p>
            <h1 className="brand">NOVEMRA</h1>
            <p className="slogan">Elegance, Thoughtfully Composed.</p>
            <div
              style={{
                width: 48,
                height: 1,
                background: '#C0C0C0',
                margin: '35px auto',
              }}
            ></div>
            <p className="eyebrow">EST. WITH INTENTION</p>
          </div>
        </section>

        <section className="section" id="about">
          <p className="eyebrow">{text.about}</p>
          <h2>NOVEMRA</h2>
          <p>{text.story}</p>
        </section>

        <section className="section" id="philosophy">
          <p className="eyebrow">{text.vision}</p>
          <h2>Beyond The Ordinary</h2>
          <p>{text.visionText}</p>
        </section>

        <section className="coming" id="coming">
          <p className="eyebrow">{text.coming}</p>
          <h2
            style={{ fontWeight: 400, letterSpacing: '4px', fontSize: '25px' }}
          >
            COMING SOON
          </h2>
          <p style={{ fontSize: 13, letterSpacing: 2, color: '#AAB8B0' }}>
            A NEW EXPRESSION OF ELEGANCE
          </p>
        </section>
      </main>

      <footer className="footer">
        <p>{text.contact}</p>
        <p style={{ letterSpacing: 5, fontSize: 15 }}>NOVEMRA</p>
        <p> 2026 NOVEMRA. ALL RIGHTS RESERVED.</p>
      </footer>
    </div>
);
}
