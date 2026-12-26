import { spawn } from "node:child_process"; import fs from "node:fs"; import os from "node:os"; import path from "node:path";
const shell = fs.readdirSync(path.join(os.homedir(), ".cache/ms-playwright")).find((d) => d.startsWith("chromium_headless_shell"));
const bin = path.join(os.homedir(), ".cache/ms-playwright", shell, "chrome-linux", "headless_shell");
const url = "file://" + path.resolve("index.html"); let pass = 0, fail = 0;
const check = (n, ok) => { ok ? pass++ : fail++; console.log(ok ? "ok" : "FAIL", n); };
for (const width of [1280, 390]) {
  const port = width === 1280 ? 9991 : 9992;
  const chrome = spawn(bin, ["--headless", "--no-sandbox", "--disable-gpu", `--remote-debugging-port=${port}`, "about:blank"], { stdio: "ignore" });
  try {
    let targets; for (let i = 0; i < 50; i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await new Promise((r) => setTimeout(r, 200)); } }
    const ws = new WebSocket(targets[0].webSocketDebuggerUrl); await new Promise((r) => ws.onopen = r);
    let id = 0; const pending = new Map(), errors = [], net = [];
    ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
      if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.text);
      if (m.method === "Network.requestWillBeSent" && /^https?:/.test(m.params.request.url)) net.push(m.params.request.url); };
    const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
    await send("Runtime.enable"); await send("Network.enable"); await send("Page.enable");
    await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 500 });
    await send("Page.navigate", { url }); await new Promise((r) => setTimeout(r, 700));
    const ev = async (expr) => { const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true }); return r.result?.result?.value; };
    await ev(`localStorage.clear();location.reload()`); await new Promise((r) => setTimeout(r, 500));
    check(`${width} title`, await ev(`document.title.includes("Millet BD")`));
    check(`${width} 7 tabs`, await ev(`document.querySelectorAll("#tabs button").length===7`));
    check(`${width} bangla visible`, await ev(`document.body.textContent.includes("কাউন")`));
    check(`${width} 8 fact cards`, await ev(`document.querySelectorAll(".grid .card").length===8`));
    check(`${width} no overflow`, await ev(`document.documentElement.scrollWidth<=${width}+1`));
    await ev(`document.querySelector('[data-tab="types"]').click()`);
    check(`${width} 4 type cards`, await ev(`document.querySelectorAll("#typeGrid .card").length===4`));
    await ev(`document.getElementById("q").value="bajra";document.getElementById("q").dispatchEvent(new Event("input"))`);
    check(`${width} search filters`, await ev(`document.querySelectorAll("#typeGrid .card").length===1`));
    await ev(`document.querySelector('[data-tab="plan"]').click()`);
    check(`${width} plan output`, await ev(`document.getElementById("pOut").textContent.includes("kg")`));
    await ev(`document.getElementById("pArea").value="-3";document.getElementById("pBtn").click()`);
    check(`${width} plan invalid`, await ev(`document.getElementById("pOut").textContent.includes("check")`));
    await ev(`document.querySelector('[data-tab="kitchen"]').click()`);
    check(`${width} nutrition 60g kaon 199kcal`, await ev(`document.getElementById("nOut").textContent.includes("199")`));
    await ev(`document.querySelector('[data-tab="log"]').click()`);
    await ev(`document.getElementById("lKg").value="12";document.getElementById("lDate").value="2020-01-01";document.getElementById("lBtn").click()`);
    check(`${width} log saved`, await ev(`JSON.parse(localStorage.getItem("millet-log")).length===1`));
    await ev(`document.querySelector('[data-tab="quiz"]').click()`);
    check(`${width} 8 quiz questions`, await ev(`document.querySelectorAll(".quiz-q").length===8`));
    await ev(`document.getElementById("langBtn").click()`);
    check(`${width} bangla UI`, await ev(`document.body.textContent.includes("গাইড")`));
    check(`${width} no page errors`, errors.length === 0);
    check(`${width} zero network`, net.length === 0);
    ws.close();
  } finally { chrome.kill(); }
}
console.log(`\n${pass}/${pass + fail} smoke passed`); process.exit(fail ? 1 : 0);
