const STOPWORDS = new Set([
  "ada", "adalah", "agar", "akan", "aku", "anda", "antara", "apa", "apakah",
  "atau", "bagaimana", "bagi", "bagian", "bahwa", "banyak", "baru", "beberapa",
  "belum", "benar", "berapa", "bisa", "boleh", "buat", "bukan", "cara", "dalam",
  "dan", "dapat", "dari", "dengan", "di", "dia", "dimana", "ini", "itu", "jadi",
  "jika", "juga", "kalau", "kami", "kamu", "kapan", "karena", "ke", "kenapa",
  "kepada", "kita", "lagi", "lebih", "maka", "mana", "masih", "mau", "melalui",
  "mengapa", "menjadi", "menurut", "mereka", "nya", "oleh", "pada", "para",
  "perlu", "saat", "saja", "sama", "sampai", "saya", "sebagai", "sebelum",
  "sebuah", "secara", "sedang", "sehingga", "sejak", "sekarang", "selama",
  "seluruh", "semua", "sendiri", "seperti", "serta", "setelah", "setiap",
  "siapa", "sudah", "tanpa", "tapi", "telah", "tentang", "terhadap", "tersebut",
  "tetapi", "tidak", "untuk", "yang"
]);

export function preprocess(text) {
  if (!text) return new Set();
  const cleaned = text
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return new Set();
  return new Set(cleaned.split(" ").filter((t) => t && !STOPWORDS.has(t)));
}

export function parseKeywords(keywordsStr) {
  if (!keywordsStr) return new Set();
  return new Set(
    keywordsStr
      .toLowerCase()
      .split(/[,\s]+/)
      .map((s) => s.trim())
      .filter(Boolean)
  );
}

export function matchQuestion(
  question,
  entries,
  threshold = 0.5,
  fallbackMessage = "Maaf, informasi yang kamu tanyakan belum tersedia. Silakan hubungi bagian akademik."
) {
  const tq = preprocess(question);
  if (tq.size === 0) {
    return { answer: fallbackMessage, category: null, score: 0, fallback: true, entry_id: null };
  }

  let bestEntry = null;
  let bestScore = 0;
  let bestOverlap = 0;

  for (const entry of entries) {
    if (entry.status !== "active") continue;
    const ki = parseKeywords(entry.keywords);
    if (ki.size === 0) continue;
    let overlap = 0;
    for (const tok of tq) {
      if (ki.has(tok)) overlap += 1;
    }
    const score = overlap / ki.size;
    if (score > bestScore || (score === bestScore && overlap > bestOverlap)) {
      bestScore = score;
      bestOverlap = overlap;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore >= threshold) {
    return {
      answer: bestEntry.answer,
      category: bestEntry.category_name,
      score: Number(bestScore.toFixed(4)),
      fallback: false,
      entry_id: bestEntry.id,
    };
  }

  return {
    answer: fallbackMessage,
    category: null,
    score: bestEntry ? Number(bestScore.toFixed(4)) : 0,
    fallback: true,
    entry_id: null,
  };
}

