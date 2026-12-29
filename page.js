"use client";
import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

// Public values, safe in browser code. Row level security protects the data.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://tibwujdbarfykbwnynuk.supabase.co";
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_TjQGSri8Mo_oYWREob06ww_A8zKAH2_";
const db = url && key ? createClient(url, key) : null;

const T = {
  en: {
    head: "Designing, printing and events",
    sub: "Your idea, with the touch of our art.",
    wa: "Message us on WhatsApp",
    services: "Services", work: "Our work", contact: "Send an enquiry",
    list: [
      ["Designing", "Logos, visiting cards, pamphlets, brochures, wedding and invitation cards."],
      ["Printing", "Flex, pamphlet and vinyl printing."],
      ["Events", "Talk to us about design and print for your event."],
    ],
    about: "Contact us", how: "How it works", all: "All", cats: ["Services", "Branding", "Festivals"], call: "Call now",
    steps: [["Tell us", "Share your idea on WhatsApp, a call or the form."], ["We design", "We prepare the design and you suggest changes."], ["We deliver", "We print the approved design."]],
    name: "Name", phone: "Phone", service: "Service", message: "What do you need?",
    send: "Send enquiry", sending: "Sending…",
    ok: "Enquiry sent. We will contact you.",
    fail: "The enquiry was not sent. Please call or WhatsApp 8308956644.",
  },
  mr: {
    head: "डिझाईन, प्रिंटींग आणि इव्हेंट्स",
    sub: "तुमच्या कल्पनेला आमच्या कलेचा स्पर्श",
    wa: "व्हॉट्सॲपवर संदेश पाठवा",
    services: "आमच्या सेवा", work: "आमचे काम", contact: "चौकशी पाठवा",
    list: [
      ["डिझाईन", "लोगो, व्हिजीटींग कार्ड, पॅम्प्लेट, ब्रोशर, लग्न पत्रिका आणि निमंत्रण पत्रिका."],
      ["प्रिंटींग", "फ्लेक्स, पॅम्प्लेट आणि व्हिनायल प्रिंटींग."],
      ["इव्हेंट्स", "तुमच्या कार्यक्रमाच्या डिझाईन आणि प्रिंटींगसाठी संपर्क साधा."],
    ],
    about: "संपर्क", how: "कामाची पद्धत", all: "सर्व", cats: ["सेवा", "ब्रँडिंग", "सण"], call: "कॉल करा",
    steps: [["कल्पना सांगा", "व्हॉट्सॲप, कॉल किंवा फॉर्मद्वारे तुमची कल्पना सांगा."], ["डिझाईन", "आम्ही डिझाईन तयार करतो आणि तुम्ही बदल सुचवता."], ["वितरण", "मंजूर डिझाईनची आम्ही प्रिंटींग करून देतो."]],
    name: "नाव", phone: "फोन नंबर", service: "सेवा", message: "तुम्हाला काय हवे आहे?",
    send: "चौकशी पाठवा", sending: "पाठवत आहे…",
    ok: "चौकशी पाठवली. आम्ही तुमच्याशी संपर्क करू.",
    fail: "चौकशी पाठवता आली नाही. कृपया 8308956644 वर कॉल किंवा व्हॉट्सॲप करा.",
  },
};

// [image, category index]
const work = [["marathi-services", 0], ["digital-marketing", 0], ["graphic-design", 0], ["visiting-card", 1],
  ["brand-banner", 1], ["social-badge", 1], ["independence-day", 2], ["makar-sankranti", 2]];

export default function Home() {
  const [lang, setLang] = useState("en");
  const [state, setState] = useState("");
  const [cat, setCat] = useState(-1);
  const t = T[lang];
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  async function send(e) {
    e.preventDefault();
    const form = e.target;
    const { website, ...row } = Object.fromEntries(new FormData(form));
    if (website) return; // spam trap
    if (!db) return setState("fail");
    setState("sending");
    try {
      const { error } = await db.from("enquiries").insert(row);
      if (error) return setState("fail");
      form.reset();
      setState("ok");
    } catch { setState("fail"); }
  }

  return (
    <>
      <header>
        <a className="brand" href="#top"><img src="/images/bob-logo-square.jpg" alt="" />BOB MEDIA</a>
        <nav>
          <a href="#services">{t.services}</a>
          <a href="#work">{t.work}</a>
          <a href="#contact">{t.about}</a>
          <button onClick={() => setLang(lang === "en" ? "mr" : "en")}>
            {lang === "en" ? "मराठी" : "English"}
          </button>
        </nav>
      </header>
      <main>
        <section className="hero" id="top">
          <div>
            <h1>{t.head}</h1>
            <p>{t.sub}</p>
            <div className="actions">
              <a className="btn" href="https://wa.me/918308956644">{t.wa}</a>
              <a className="btn ghost" href="tel:+918308956644">{t.call}</a>
            </div>
          </div>
          <div className="logo3d" role="img" aria-label="BOB MEDIA logo">
            <div className="coin">
              {Array.from({ length: 21 }, (_, i) => <span key={i} style={{ transform: `translateZ(${i - 10}px)` }} />)}
              <img src="/images/bob-logo-square.jpg" alt="" />
              <img className="back" src="/images/bob-logo-square.jpg" alt="" />
            </div>
          </div>
        </section>
        <section id="services">
          <h2>{t.services}</h2>
          <div className="slices">
            {t.list.map(([a, b]) => <div key={a}><h3>{a}</h3><p>{b}</p></div>)}
          </div>
        </section>
        <section id="work">
          <h2>{t.work}</h2>
          <div className="filters">
            {[t.all, ...t.cats].map((c, i) => (
              <button key={c} aria-pressed={cat === i - 1} onClick={() => setCat(i - 1)}>{c}</button>
            ))}
          </div>
          <div className="work">
            {work.filter(([, c]) => cat < 0 || c === cat).map(([n]) => (
              <a key={n} href={`/images/bob-${n}.jpg`} target="_blank">
                <img src={`/images/bob-${n}.jpg`} alt={n.replaceAll("-", " ")} />
              </a>
            ))}
          </div>
        </section>
        <section className="how">
          <h2>{t.how}</h2>
          <ol>{t.steps.map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ol>
        </section>
        <section id="contact">
          <h2>{t.contact}</h2>
          <form onSubmit={send}>
            <label>{t.name}<input name="name" required maxLength={100} /></label>
            <label>{t.phone}<input name="phone" type="tel" required maxLength={20} /></label>
            <label>{t.service}
              <select name="service">{T.en.list.map(([a], i) => <option key={a} value={a}>{t.list[i][0]}</option>)}</select>
            </label>
            <label>{t.message}<textarea name="message" rows={4} maxLength={2000} /></label>
            <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button className="btn" disabled={state === "sending"}>{state === "sending" ? t.sending : t.send}</button>
            <p role="status">{state === "ok" ? t.ok : state === "fail" ? t.fail : ""}</p>
          </form>
        </section>
      </main>
      <footer>
        <p>Shubham Marne, <a href="tel:+918308956644">+91 83089 56644</a></p>
        <p><a href="mailto:bobmedia6644@gmail.com">bobmedia6644@gmail.com</a>, Instagram: <a href="https://instagram.com/bob_marne_6644">bob_marne_6644</a></p>
        <p>373, Shaniwar Peth, “Dhanlaxmi”, A Wing, S.No. 7, Opp. Kanya Shala, Pune 411 030</p>
      </footer>
      <a className="float btn" href="https://wa.me/918308956644">WhatsApp</a>
    </>
  );
}
