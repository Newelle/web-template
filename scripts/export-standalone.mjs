import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const asset = (name) =>
  `data:image/png;base64,${fs.readFileSync(path.join(root, "public", "assets", name)).toString("base64")}`;

const html = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>哈佛研究女性逆龄海报模板</title>
  <style>
    *{box-sizing:border-box}
    html,body{margin:0;min-height:100%}
    body{min-width:320px;min-height:100vh;background:#ececec;color:#000;font-family:Arial,"Microsoft YaHei","PingFang SC",sans-serif;-webkit-font-smoothing:antialiased}
    .page-shell{display:grid;min-height:100vh;place-items:start center}
    .poster{width:min(100%,1242px);overflow:hidden;background:#fff}
    .hero{padding-top:clamp(52px,8.45vw,105px)}
    .harvard-lockup{display:block;width:40.3%;height:auto;margin-left:2.4%;object-fit:contain}
    .headline{margin:20px 2.5% 38px;font-family:"Microsoft YaHei","PingFang SC",Arial,sans-serif;font-size:clamp(62px,11.1vw,138px);font-weight:900;letter-spacing:-.07em;line-height:.9;white-space:nowrap}
    .highlight{display:flex;width:93.6%;min-height:clamp(130px,20.7vw,257px);align-items:center;padding:0 2.6%;background:#ffe32e}
    .highlight strong{font-family:"Microsoft YaHei","PingFang SC",Arial,sans-serif;font-size:clamp(78px,14.1vw,175px);font-weight:900;letter-spacing:-.08em;line-height:.86;white-space:nowrap}
    .subheads{padding:7px 0 27px}
    .subheads p{margin:0;white-space:nowrap}
    .english-title{font-size:clamp(20px,3.25vw,40px);line-height:1.35}
    .chinese-title{padding-left:.7%;font-family:"Microsoft YaHei","PingFang SC",Arial,sans-serif;font-size:clamp(18px,2.75vw,34px);line-height:1.55}
    .english-caption{padding-left:.7%;font-size:clamp(14px,2.2vw,28px);line-height:1.55}
    .paper{margin:0;background:#f4f6f8}
    .paper img{display:block;width:100%;height:auto}
    [contenteditable="true"]:focus{outline:2px dashed #a51c30;outline-offset:2px}
    @media(max-width:600px){.headline{margin-top:10px;margin-bottom:10px}.subheads{padding-top:3px;padding-bottom:8px}}
  </style>
</head>
<body>
  <main class="page-shell">
    <article class="poster" aria-label="哈佛女性逆龄研究海报">
      <header class="hero">
        <img class="harvard-lockup" src="${asset("harvard-lockup.png")}" alt="Harvard University">
        <h1 class="headline" contenteditable="true">哈佛研究： 女性</h1>
        <div class="highlight"><strong contenteditable="true">8周年轻5岁！</strong></div>
        <div class="subheads">
          <p class="english-title" contenteditable="true">Harvard Study: Women Are 8 Weeks Younger Than 5 Weeks!</p>
          <p class="chinese-title" contenteditable="true">哈佛逆龄行为清单8个小事8周年轻5岁</p>
          <p class="english-caption" contenteditable="true">Harvard Anti-Aging Behavior Checklist 8 Little Things 8 Weeks Young 5 Years Old</p>
        </div>
      </header>
      <figure class="paper">
        <img src="${asset("research-paper.png")}" alt="女性生物年龄逆转研究论文截图">
      </figure>
    </article>
  </main>
</body>
</html>
`;

const output = path.join(root, "哈佛研究女性逆龄海报-独立模板.html");
fs.writeFileSync(output, html, "utf8");
console.log(output);
