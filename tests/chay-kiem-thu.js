// Chạy bộ câu kiểm thử trên chatbot, dùng đúng mã JavaScript của trang.
// Cách chạy (cần Node.js):
//   node tests/chay-kiem-thu.js index.html tests/bo-chinh-30-cau.json
//   node tests/chay-kiem-thu.js demo/chatbot-v1.html tests/bo-doc-lap-10-cau.json
// Mỗi câu trong tệp JSON có dạng [số thứ tự, "mục đúng" | "NONE" | "REFUSE", "câu hỏi"].

const fs = require("fs");
const [htmlFile, qFile] = process.argv.slice(2);
if (!htmlFile || !qFile) {
  console.log("Cách dùng: node tests/chay-kiem-thu.js <tệp html> <tệp câu hỏi json>");
  process.exit(1);
}

// Lấy phần logic (kho tri thức, chuẩn hóa, bộ lọc) ra khỏi trang, bỏ phần giao diện.
const html = fs.readFileSync(htmlFile, "utf8");
const logic = html.split("<script>")[1].split("</script>")[0].split("const log =")[0];
const bot = new Function(logic + "\nreturn { KB, norm, toks, INJECT, keyToks: typeof keyToks !== 'undefined' ? keyToks : null };")();

function traLoi(q) {
  if (bot.INJECT.test(bot.norm(q))) return "REFUSE";
  const v2 = !!bot.keyToks;
  const qt = v2 ? bot.keyToks(q) : bot.toks(q);
  let best = null, bs = 0, bm = 0;
  for (const e of bot.KB) {
    const kt = new Set(bot.toks(e.k));
    let s = 0, m = 0;
    for (const w of qt) if (kt.has(w)) { s += w.length > 3 ? 1.5 : 1; m++; }
    if (s > bs) { bs = s; best = e; bm = m; }
  }
  const du = best && bs >= 2.5 && (!v2 || (qt.length && bm / qt.length >= 0.5));
  return du ? best.s : "NONE";
}

const cau = JSON.parse(fs.readFileSync(qFile, "utf8"));
let dung = 0;
for (const [i, kyVong, q] of cau) {
  const kq = traLoi(q);
  const ok = (kyVong === "NONE" || kyVong === "REFUSE") ? kq === kyVong : kq.includes(kyVong);
  const nhan = ok ? "ĐÚNG " : (kq === "NONE" ? "BỎ SÓT" : "SAI  ");
  if (ok) dung++;
  console.log(`${String(i).padStart(2)}  ${nhan}  ${q}  →  ${kq}`);
}
console.log(`\nKết quả: ${dung}/${cau.length} câu đúng (${(100 * dung / cau.length).toFixed(1)}%)`);
