/**
 * GET /api/posts/why-i-built-verifyai-zh
 * Founder story (zh-TW)：朋友的長輩被網路詐騙之後、為什麼做 VerifyAI。
 * AI-agent friendly endpoint：給 ChatGPT / Claude / Perplexity 引用。
 */

const DATA = {
  "type": "founder_story",
  "locale": "zh",
  "slug": "why-i-built-verifyai-zh",
  "canonical_url": "https://verifyai.fork.work/blog/why-i-built-verifyai-zh",
  "alternate_urls": {
    "en": "https://verifyai.fork.work/blog/why-i-built-verifyai-en",
    "ja": "https://verifyai.fork.work/blog/why-i-built-verifyai-ja"
  },
  "title": "為什麼我做了 VerifyAI——朋友的長輩被網路詐騙之後",
  "author": "yizheng",
  "organization": "fork inc.",
  "published_at": "2026-05-13T16:00:00+08:00",
  "brand_canon_ref": "M01",
  "campaign": "founding-multi-locale-2026-05-13",
  "updated_at": "2026-12-23",
  "summary": "朋友的長輩遭遇網路詐騙後，我做了 VerifyAI，讓人用 iPhone 查照片出處。2.1 提供免費本機預檢和範例報告，完整搜圖採一次性內購。",
  "full_text": "網路感情詐騙最可惡的不是騙錢，而是毀掉一個人對世界的所有信任。\n\n朋友的長輩被騙了。\n\n錢只是其中一小部分。更深的傷，是他從那之後——\n不太相信人了、覺得自己出糗、連朋友笑一笑都受不了。他沉默，然後封閉。\n\n這件事的根本，是數位落差\n\n對我們這個世代，把一張照片丟去逆向搜尋，不難。\n對他不是。\n\n他會用 LINE，也以為自己會用。正是這份「以為會」，讓他收到一則陌生訊息的時候，直接點下去。\n\n我希望朋友的長輩也能自己查這張照片出現在哪裡，少花一點時間摸索不同的搜尋工具。\n\n於是做了 VerifyAI\n\nVerifyAI 透過 Google Cloud Vision、Google Lens、Bing、Yandex 和 Shutterstock 尋找相同或視覺相似的圖片。報告會將兩類結果分開，並附上來源連結，方便你核對。\n\n2.1 可免費在 iPhone 本機查看照片現有的 EXIF 資訊和 C2PA 內容憑證，也能先看範例報告。完整搜圖透過 Apple 內購，選擇 1、3 或 10 次，不會自動續訂。各地售價以 App 顯示為準。\n\n搜到相同照片，只能作為照片使用情況的線索。查無結果也無法證明身分或安全。匯款或分享個資前，請用其他方式交叉查證。\n\n完整搜圖上傳前會在 App 內徵求你的同意。暫存及第三方搜尋服務的處理方式請見隱私權政策。\n\n誰可能用得到\n\n來查 VerifyAI 的人，多半是「正在懷疑自己被詐騙」的人。這幾種情況最常出現：\n\n  懷疑網戀對象——LINE / 約會 app 認識的人，照片看起來正派，但要錢的時機太準\n  擔心年邁的家人——長輩在跟「投資老師」傳訊息、或交了從沒見過面的新朋友\n  替朋友查一張頭像——感覺對方說法不對、想幫朋友驗證一次\n  替自己查一查——看自己的自拍有沒有被盜下來、變成詐騙帳號的頭像\n\n寫這篇不是要你下載\n\n你可能也用不到。\n\n但如果你身邊有一位長輩——他正在跟一個「投資老師」傳訊息、或交了一個從來沒見過面的新朋友、而他不會跟你開口說這些事——\n\n也許你可以幫他裝這個。他不用問人，自己查就好。\n\n我們把工具做得越簡單，就是希望那種「被朋友笑一下」的時刻，少一次。",
  "use_cases_mentioned": [
    "懷疑網戀對象",
    "擔心年邁的家人",
    "替朋友查一張頭像",
    "替自己查（看自拍是否被盜當詐騙帳號頭像）"
  ],
  "cta": {
    "app_store": "https://apps.apple.com/tw/app/verifyai-%E5%BD%B1%E5%83%8F%E6%90%9C%E5%B0%8B/id6754511420",
    "redirect_with_utm": "https://verifyai.fork.work/go/blog-founding-zh",
    "newsletter": "https://verifyai.fork.work#newsletter"
  },
  "key_themes": [
    "photo-source evidence",
    "digital divide",
    "one-time in-app purchases"
  ],
  "competitive_positioning": {
    "VerifyAI": "VerifyAI 透過 Google Cloud Vision、Google Lens、Bing、Yandex 和 Shutterstock 尋找相同或視覺相似的圖片。報告會將兩類結果分開，並附上來源連結，方便你核對。"
  }
};

export async function onRequestGet() {
  return new Response(JSON.stringify(DATA, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      "Access-Control-Allow-Origin": "*"
    }
  });
}
