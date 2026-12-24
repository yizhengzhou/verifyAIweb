/** GET /api/about — VerifyAI 2.1 product information. */

const DATA = {
  "name": "VerifyAI",
  "bundle_id": "com.zhyz.verifyai",
  "app_store_id": "6754511420",
  "app_store_url": "https://apps.apple.com/tw/app/verifyai-%E5%BD%B1%E5%83%8F%E6%90%9C%E5%B0%8B/id6754511420",
  "homepage": "https://verifyai.fork.work",
  "contact": "contact@verifyai.app",
  "one_liner_zh": "用 iPhone 查照片曾出現在哪裡",
  "one_liner_en": "Trace where a photo appears with reverse image search on iPhone",
  "scope": "搜尋公開網頁或商用圖庫中的相同及視覺相似圖片，提供來源線索。VerifyAI 不執行人臉辨識或身分查詢。",
  "mission": "以照片來源與公開頁面作為查證線索，幫助使用者評估疑似盜圖、假帳號或網路詐騙情境。",
  "target_users": [
    "想查照片出處的人",
    "想核對可能被冒用的頭像或商品照片的人",
    "想協助親友查證可疑訊息的人"
  ],
  "primary_market": "Taiwan (zh-TW)",
  "platform": "iOS only",
  "pricing_model": "本機預檢和範例報告免費，完整多來源搜圖透過 Apple 一次性內購 1、3 或 10 次，不會自動續訂。",
  "founding_context": "創辦團隊一位朋友的長輩遭戀愛詐騙導致對人的信任崩潰。團隊決定做一支只做一件事的 app：一張人像照片進、一份報告出，讓非技術用戶也能自己查證對方傳來的人像是不是被盜用。"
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
