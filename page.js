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
    name: "नाव", phone: "फोन नंबर", service: "सेवा", message: "तुम्हाला काय हवे आहे?",
    send: "चौकशी पाठवा", sending: "पाठवत आहे…",
    ok: "चौकशी पाठवली. आम्ही तुमच्याशी संपर्क करू.",
    fail: "चौकशी पाठवता आली नाही. कृपया 8308956644 वर कॉल किंवा व्हॉट्सॲप करा.",
  },
};

const work = ["marathi-services", "digital-marketing", "graphic-design", "visiting-card",
  "independence-day", "social-badge", "makar-sankranti", "brand-banner"];

export default function Home() {
  const [lang, setLang] = useState("en");
  const [state, setState] = useState("");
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
        <b>BOB MEDIA</b>
        <nav>
          <a href="#services">{t.services}</a>
          <a href="#work">{t.work}</a>
          <button onClick={() => setLang(lang === "en" ? "mr" : "en")}>
            {lang === "en" ? "मराठी" : "English"}
          </button>
        </nav>
      </header>
      <main>
        <section className="hero">
          <div>
            <h1>{t.head}</h1>
            <p>{t.sub}</p>
            <a className="btn" href="https://wa.me/918308956644">{t.wa}</a>
          </div>
          <img src="/images/bob-logo-square.jpg" alt="BOB MEDIA logo" />
        </section>
        <section id="services">
          <h2>{t.services}</h2>
          <div className="slices">
            {t.list.map(([a, b]) => <div key={a}><h3>{a}</h3><p>{b}</p></div>)}
          </div>
        </section>
        <section id="work">
          <h2>{t.work}</h2>
          <div className="work">
            {work.map((n) => (
              <a key={n} href={`/images/bob-${n}.jpg`} target="_blank">
                <img src={`/images/bob-${n}.jpg`} alt={n.replaceAll("-", " ")} loading="lazy" />
              </a>
            ))}
          </div>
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
    </>
  );
}
