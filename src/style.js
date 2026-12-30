// Served at /app.css. US-newspaper look: a red top rule (CNN), serif story
// headlines in a title face (NYT), bold sans decks and dense lists (BBC/CNN),
// numbered "Most Read" rail. Collapses to one column on mobile.
export const CSS = `
:root{
  --ink:#111;--sub:#555;--gray:#777;--line:#e0e0e0;--line2:#efefef;
  --red:#cc0000;--bg:#fff;--chip:#f3f3f3;--up:#cc0000;--down:#2b61c4;
  --sans:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,'Noto Sans KR','Segoe UI',sans-serif;
  --serif:'Playfair Display',Georgia,'Times New Roman','Noto Serif KR',serif;
}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
h1,h2,h3,h4{word-break:keep-all;overflow-wrap:anywhere}
body{background:var(--bg);color:var(--ink);font-family:var(--sans);
  font-size:16px;line-height:1.5;-webkit-font-smoothing:antialiased;border-top:4px solid var(--red)}
a{color:inherit;text-decoration:none}
img{display:block;max-width:100%}
.wrap{max-width:1100px;margin:0 auto;padding:0 18px}

/* top utility bar */
.util{border-bottom:1px solid var(--line);font-size:12px;color:var(--sub)}
.util .wrap{display:flex;align-items:center;justify-content:space-between;height:36px}
.util .date{text-transform:uppercase;letter-spacing:.4px;font-weight:600;color:var(--gray)}
.util .right{display:flex;align-items:center;gap:14px}
.lang a{color:var(--gray);padding:0 1px;font-weight:600}
.lang a.on{color:var(--ink)}
.lang .sep{color:#d5d5d5;margin:0 5px}
.util .write{background:var(--red);color:#fff;font-weight:800;text-transform:uppercase;letter-spacing:.4px;padding:6px 13px;border-radius:2px;font-size:12px}

/* masthead */
.mast{text-align:center;padding:22px 0 14px}
.mast a{display:inline-block}
.brand{font-family:var(--serif);font-weight:900;font-size:58px;letter-spacing:-1.5px;line-height:.95;color:var(--ink)}
.slogan{margin-top:9px;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:var(--gray);font-weight:700}

/* section nav */
.gnb{border-top:3px solid var(--ink);border-bottom:1px solid var(--ink)}
.gnb .wrap{display:flex;gap:2px;overflow-x:auto;scrollbar-width:none}
.gnb .wrap::-webkit-scrollbar{display:none}
.gnb a{white-space:nowrap;padding:12px 15px;font-size:14px;font-weight:800;text-transform:uppercase;letter-spacing:.3px;color:#222;border-bottom:3px solid transparent}
.gnb a:hover{color:var(--red)}
.gnb a.on{color:var(--red);border-bottom-color:var(--red)}

/* toolbar: sort + region */
.toolbar{display:flex;align-items:center;justify-content:space-between;margin:18px 0 6px;gap:12px;flex-wrap:wrap}
.toolbar .seg{display:flex;border:1px solid var(--line);border-radius:3px;overflow:hidden}
.toolbar .seg a{padding:6px 14px;font-size:12.5px;font-weight:600;color:var(--sub)}
.toolbar .seg a.on{background:var(--ink);color:#fff}
.toolbar .here{font-size:12px;color:var(--gray);text-transform:uppercase;letter-spacing:.5px;font-weight:700}

/* main layout */
.layout{display:grid;grid-template-columns:1fr 320px;gap:36px;margin:14px 0 40px}
.col-main{min-width:0}
hr.rule{border:0;border-top:1px solid var(--line);margin:22px 0}

/* lead / hero */
.lead{display:grid;grid-template-columns:1.3fr 1fr;gap:26px;align-items:start}
.lead img{width:100%;aspect-ratio:16/9;object-fit:cover;background:#f0f0f0;margin-bottom:12px}
.cat,.lead .cat{color:var(--red);font-weight:800;font-size:12px;text-transform:uppercase;letter-spacing:.6px}
.lead h2{font-family:var(--serif);font-weight:800;font-size:34px;line-height:1.14;margin:7px 0 11px;letter-spacing:-0.5px}
.lead p{color:var(--sub);font-size:15.5px;line-height:1.6;margin:0;overflow-wrap:anywhere;word-break:break-word}
.lead .meta{margin-top:12px;font-size:12px;color:var(--gray);display:flex;gap:8px;flex-wrap:wrap}
.lead .meta b{color:var(--up);font-weight:800}

/* secondary headlines next to the hero */
.subs{display:flex;flex-direction:column;border-top:2px solid var(--ink)}
.subs a{padding:12px 0;border-bottom:1px solid var(--line2)}
.subs .cat{font-size:11px}
.subs h3{font-weight:800;font-size:16px;line-height:1.3;margin:4px 0 0}
.subs a:hover h3{color:var(--red)}

/* story list (text left, thumbnail right) */
.cards{display:flex;flex-direction:column}
.card{display:flex;gap:18px;align-items:flex-start;padding:18px 0;border-top:1px solid var(--line)}
.card .body{flex:1;min-width:0}
.card h3{font-family:var(--serif);font-weight:700;font-size:21px;line-height:1.24;margin:5px 0 7px;letter-spacing:-0.3px}
.card a:hover h3{color:var(--red)}
.card p{color:var(--sub);font-size:14px;line-height:1.55;margin:0;overflow-wrap:anywhere;word-break:break-word;
  display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.card .meta{margin-top:9px;font-size:11.5px;color:var(--gray);display:flex;gap:8px;flex-wrap:wrap}
.card .meta b{color:var(--up);font-weight:800}
.card .thumb{flex:0 0 180px}
.card .thumb img{width:180px;height:120px;object-fit:cover;background:#f0f0f0}

/* Most Read rail */
aside .box{border-top:3px solid var(--red);padding-top:12px}
aside .rank-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
aside .rank-head b{font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:.8px}
aside .tabs{display:flex;gap:4px}
aside .tabs a{font-size:11px;color:var(--gray);padding:3px 8px;border-radius:999px;font-weight:700}
aside .tabs a.on{background:var(--ink);color:#fff}
ol.rank{list-style:none;margin:0;padding:0}
ol.rank li{display:flex;gap:14px;align-items:flex-start;padding:12px 0;border-top:1px solid var(--line2)}
ol.rank li:first-child{border-top:0}
ol.rank .n{flex:0 0 24px;font-family:var(--serif);font-weight:900;font-size:24px;color:#c9c9c9;line-height:1}
ol.rank li.top .n{color:var(--red)}
ol.rank h4{font-weight:700;font-size:14.5px;line-height:1.34;margin:0}
ol.rank a:hover h4{color:var(--red)}
ol.rank .mini{margin-top:4px;font-size:11px;color:var(--gray);display:flex;gap:10px}
/* gray stat icons (heart = votes, bubble = comments) */
.st{display:inline-flex;align-items:center;gap:3px;white-space:nowrap}
.ic{display:inline-block;flex:0 0 auto;opacity:.85}
.meta .st b{color:#555;font-weight:700}

.empty{padding:70px 10px;text-align:center;color:var(--gray)}
.backToList{display:inline-block;margin-top:26px;color:var(--red);font-weight:800;font-size:13px;text-transform:uppercase;letter-spacing:.4px}
.backToList:hover{text-decoration:underline}

/* article page */
.article{max-width:760px;margin:26px auto 48px}
.article .cat{font-size:13px}
.article h1{font-family:var(--serif);font-weight:900;font-size:40px;line-height:1.12;margin:10px 0 14px;letter-spacing:-0.8px}
.article .subhead{color:var(--sub);font-size:20px;line-height:1.5;margin:0 0 16px;font-weight:400;overflow-wrap:anywhere;word-break:break-word}
.article .byline{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;
  padding:12px 0;border-top:1px solid var(--ink);border-bottom:1px solid var(--line);font-size:13px;color:var(--sub)}
.article .byline span{overflow-wrap:anywhere;word-break:break-word}
.article .byline .rep{color:var(--ink);font-weight:800;text-transform:uppercase;letter-spacing:.3px}
.article figure{margin:22px 0}
.article figure img{width:100%;aspect-ratio:16/9;object-fit:cover}
.article figcaption{font-size:12.5px;color:var(--gray);padding:7px 2px;line-height:1.4}
.article .content p{font-size:18px;line-height:1.85;margin:0 0 20px;overflow-wrap:anywhere;word-break:break-word}
.disclaimer{background:#fff6f6;border:1px solid #f1c7c7;color:#9a2222;border-left:4px solid var(--red);
  padding:12px 14px;font-size:13px;line-height:1.55;border-radius:3px;margin:22px 0}

/* share buttons */
.sharebar{display:flex;align-items:center;gap:8px;margin:16px 0;flex-wrap:wrap}
.sharebar .slabel{font-size:12px;color:var(--gray);font-weight:800;text-transform:uppercase;letter-spacing:.5px;margin-right:2px}
.sbtn{display:inline-flex;align-items:center;gap:7px;padding:8px 15px;border:1px solid var(--line);
  border-radius:999px;background:#fff;color:#333;font-size:13px;font-weight:700;font-family:var(--sans);cursor:pointer;line-height:1}
.sbtn svg{flex:0 0 auto}
.sbtn:hover{border-color:var(--ink);color:var(--ink)}
.sbtn.x:hover{background:#000;border-color:#000;color:#fff}
.sbtn.copy.ok{border-color:#1a8f3c;color:#1a8f3c}

/* vote bar */
.votebar{display:flex;gap:12px;justify-content:center;margin:30px 0}
.votebar button{flex:1;max-width:220px;cursor:pointer;border:1px solid var(--line);background:#fff;
  padding:16px;border-radius:5px;font-family:var(--sans);font-size:14px;font-weight:800;text-transform:uppercase;letter-spacing:.4px;color:#333;transition:.12s}
.votebar button .c{display:block;font-size:24px;margin-top:4px;letter-spacing:0}
.votebar button.up:hover,.votebar button.up.on{border-color:var(--up);color:var(--up)}
.votebar button.down:hover,.votebar button.down.on{border-color:var(--down);color:var(--down)}

/* comments */
.comments{margin:36px 0}
.comments h3{font-size:16px;text-transform:uppercase;letter-spacing:.5px;border-bottom:2px solid var(--ink);padding-bottom:8px;margin:0 0 12px}
.comments h3 b{color:var(--red)}
.cform{display:grid;grid-template-columns:140px 1fr auto;gap:8px;margin-bottom:18px}
.cform input,.cform textarea,.form input,.form textarea,.form select{
  font-family:var(--sans);font-size:14px;border:1px solid var(--line);border-radius:4px;padding:10px 12px;width:100%}
.cform textarea{resize:vertical;min-height:42px}
.cform button,.form button{cursor:pointer;background:var(--ink);color:#fff;border:0;border-radius:4px;font-weight:800;font-family:var(--sans)}
.cform button{padding:0 18px;text-transform:uppercase;letter-spacing:.3px}
.clist{list-style:none;margin:0;padding:0}
.clist li{padding:13px 0;border-top:1px solid var(--line2)}
.clist .who{font-weight:800;font-size:13.5px}
.clist .when{color:var(--gray);font-size:11.5px;margin-left:8px}
.clist .txt{margin-top:5px;font-size:14.5px;line-height:1.5;white-space:pre-wrap;word-break:break-word}

/* write form */
.form{max-width:720px;margin:26px auto 50px}
.form h1{font-family:var(--serif);font-size:32px;font-weight:900;margin:0 0 4px}
.form .lead-note{color:var(--gray);font-size:13px;margin:0 0 20px}
.form label{display:block;font-weight:800;font-size:12px;text-transform:uppercase;letter-spacing:.4px;margin:16px 0 6px}
.form textarea{min-height:230px;resize:vertical;line-height:1.7}
.form .row{display:flex;gap:12px}
.form .row>div{flex:1}
.form .bar{display:flex;align-items:center;justify-content:space-between;margin-top:22px;gap:12px;flex-wrap:wrap}
.form .count{font-size:13px;color:var(--gray)}
.form .count.ok{color:#1a8f3c;font-weight:700}
.form .count.bad{color:var(--red)}
.form button[type=submit]{padding:13px 26px;font-size:14px;text-transform:uppercase;letter-spacing:.4px}
.form button[disabled]{opacity:.4;cursor:not-allowed}
.form .err{color:var(--red);font-size:13px;margin-top:10px;min-height:16px}
/* AI polish toolbar: outline pill so it never competes with the submit button */
.form .aibar{display:flex;align-items:center;gap:10px;margin-top:10px}
.form button.ai{background:#fff;color:#333;border:1px solid var(--line);border-radius:999px;padding:8px 14px;font-size:12.5px;font-weight:700;display:inline-flex;align-items:center;gap:6px;letter-spacing:0;text-transform:none}
.form button.ai:hover{border-color:#999;background:#fafafa}
.form button.ai svg{color:#8a8a8a}
.form button.ai.ghost{color:var(--gray);border-style:dashed}
.form .ai-busy{display:none;align-items:center}
.form .ai-busy .spin{width:14px;height:14px}

/* image uploader */
.uploader{border:2px dashed var(--line);border-radius:8px;background:#fafafa;cursor:default;
  min-height:132px;display:flex;align-items:center;justify-content:center;text-align:center;padding:16px;transition:.12s}
.uploader [hidden]{display:none}
.uploader.over{border-color:var(--red);background:#fff5f5}
.dz-idle{display:flex;flex-direction:column;align-items:center;gap:6px;color:var(--gray);cursor:pointer;width:100%}
.dz-idle svg{color:var(--red);opacity:.75}
.dz-idle b{font-size:14px;color:#333}
.dz-idle span{font-size:12px;color:var(--gray)}
.dz-prev{position:relative;width:100%;display:flex;justify-content:center}
.dz-prev img{max-height:260px;max-width:100%;border-radius:4px;object-fit:contain}
.dz-prev #dzremove{position:absolute;top:8px;right:8px;background:rgba(0,0,0,.6);color:#fff;border:0;
  border-radius:999px;padding:5px 13px;font-size:12px;font-weight:700;cursor:pointer}
.dz-busy{display:flex;align-items:center;gap:9px;color:var(--sub);font-size:13px}
.spin{width:16px;height:16px;border:2px solid var(--line);border-top-color:var(--red);border-radius:50%;
  animation:kspin .7s linear infinite;display:inline-block}
@keyframes kspin{to{transform:rotate(360deg)}}

footer{border-top:3px solid var(--ink);padding:26px 0 46px;color:var(--gray);font-size:12px;line-height:1.7}
footer b{font-family:var(--serif);color:var(--ink);font-size:18px;font-weight:900;letter-spacing:-.5px}

/* ---- responsive ---- */
@media(max-width:980px){
  .layout{grid-template-columns:1fr;gap:10px}
  aside .box{margin-top:26px}
}
@media(max-width:680px){
  .util .date{display:none}
  .brand{font-size:42px}
  .lead{grid-template-columns:1fr;gap:14px}
  .lead h2{font-size:27px}
  .subs{margin-top:16px}
  .card{gap:12px}
  .card .thumb{flex:0 0 118px}
  .card .thumb img{width:118px;height:80px}
  .card h3{font-size:18px}
  .article{margin-top:16px}
  .article h1{font-size:29px}
  .article .subhead{font-size:17px}
  .article .content p{font-size:17px;line-height:1.8}
  .votebar{gap:8px}.votebar button{padding:13px}
  .cform{grid-template-columns:1fr 1fr;grid-auto-flow:row}
  .cform textarea{grid-column:1/-1}
  .cform button{grid-column:1/-1;padding:11px}
  .form .row{flex-direction:column;gap:0}
}
`;
