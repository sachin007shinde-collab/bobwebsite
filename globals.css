@import url("https://fonts.googleapis.com/css2?family=Mukta:wght@400;600;800&display=swap");
:root { --navy:#1b3440; --deep:#132731; --panel:#22404e; --yellow:#f9c400; --white:#fff; --soft:#c3d2d9; }
* { box-sizing:border-box; margin:0; }
html { scroll-behavior:smooth; scroll-padding-top:5rem; }
body { background:var(--navy); color:var(--white); font:1.05rem/1.65 Mukta, system-ui, sans-serif; }
a { color:inherit; }
img { display:block; max-width:100%; }
header, section, footer { padding:1rem max(1.25rem, calc(50% - 560px)); }
section { padding-block:5rem; }
header { position:sticky; top:0; z-index:5; background:var(--deep); border-bottom:3px solid var(--yellow); }
header, nav { display:flex; gap:1.5rem; align-items:center; justify-content:space-between; flex-wrap:wrap; }
.brand { display:flex; align-items:center; gap:.6rem; color:var(--yellow); font-weight:800; font-size:1.3rem; text-decoration:none; }
.brand img { width:2.8rem; border-radius:50%; }
nav a { text-decoration:none; }
nav a:hover { color:var(--yellow); }
button { font:inherit; cursor:pointer; background:none; color:inherit; border:1px solid var(--yellow); border-radius:99px; padding:.25rem 1.1rem; }
.btn { display:inline-block; background:var(--yellow); color:var(--deep); font-weight:600; text-decoration:none; padding:.75rem 1.6rem; border:2px solid var(--yellow); border-radius:99px; }
.btn.ghost { background:none; color:var(--yellow); }
.hero { display:grid; grid-template-columns:1.3fr 1fr; gap:3rem; align-items:center; min-height:80vh; background:radial-gradient(circle at 80% 40%, var(--panel), var(--navy) 60%); }
.hero h1 { font-size:clamp(2.4rem, 6vw, 4.4rem); line-height:1.15; font-weight:800; }
.hero p { margin:1.25rem 0 2rem; font-size:1.35rem; color:var(--soft); }
.hero img { border-radius:50%; aspect-ratio:1; object-fit:cover; border:6px solid var(--yellow); box-shadow:0 30px 60px #0007; }
.actions, .filters { display:flex; gap:.75rem; flex-wrap:wrap; }
h2 { font-size:2.2rem; margin-bottom:2rem; }
h2::after { content:""; display:block; width:4rem; height:5px; background:var(--yellow); }
h3 { font-size:1.4rem; }
#services, .how, footer { background:var(--deep); }
.slices, .how ol { display:grid; grid-template-columns:repeat(3,1fr); gap:1.25rem; }
.slices div, .how li { background:var(--panel); padding:2rem; border-radius:1rem; border-top:5px solid var(--yellow); transition:transform .2s; }
.slices div:hover { transform:translateY(-6px); }
.slices h3 { color:var(--yellow); }
.how ol { list-style:none; padding:0; counter-reset:s; }
.how li::before { counter-increment:s; content:counter(s); display:grid; place-items:center; width:2.8rem; height:2.8rem; border-radius:50%; background:var(--yellow); color:var(--deep); font-weight:800; margin-bottom:1rem; }
.filters { margin-bottom:2rem; }
button[aria-pressed="true"] { background:var(--yellow); color:var(--deep); }
.work { display:grid; grid-template-columns:repeat(auto-fill, minmax(16rem,1fr)); gap:1.25rem; }
.work a { display:block; aspect-ratio:1; background:var(--deep); border-radius:1rem; overflow:hidden; border:2px solid transparent; }
.work a:hover { border-color:var(--yellow); }
.work img { width:100%; height:100%; object-fit:contain; transition:transform .3s; }
.work a:hover img { transform:scale(1.04); }
form { display:grid; grid-template-columns:1fr 1fr; gap:1rem; max-width:46rem; background:var(--panel); padding:2rem; border-radius:1rem; }
label { display:grid; gap:.25rem; }
label:has(textarea), form > .btn, form > p { grid-column:1 / -1; }
input, select, textarea { font:inherit; width:100%; padding:.65rem .8rem; border:0; border-radius:.5rem; background:var(--white); color:var(--deep); }
:focus-visible { outline:3px solid var(--white); outline-offset:2px; }
.trap { position:absolute; left:-9999px; }
footer { padding-block:2.5rem 5rem; color:var(--soft); }
.float { position:fixed; right:1rem; bottom:1rem; z-index:6; box-shadow:0 6px 20px #0008; }
@media (max-width:700px) {
  header { position:static; }
  .hero, .slices, .how ol, form { grid-template-columns:1fr; }
}
@media (prefers-reduced-motion:reduce) { * { transition:none !important; scroll-behavior:auto !important; } }
