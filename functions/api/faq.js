/** GET /api/faq — VerifyAI 2.1 product information. */

const DATA = {
  "faqs": [
    {
      "q": "VerifyAI 做什麼？",
      "a": "用 iPhone 查照片在公開網頁或商用圖庫的出現紀錄。報告區分相同照片與視覺相似結果。"
    },
    {
      "q": "有哪些免費功能？",
      "a": "本機預檢可免費查看可取得的 EXIF 與 C2PA 資訊，範例報告也免費。完整多來源搜圖需使用 Apple 一次性內購的點數。"
    },
    {
      "q": "完整搜尋要訂閱嗎？",
      "a": "可在 App 一次購買 1、3 或 10 次，不會自動續訂。價格以 App Store 地區價格為準。"
    },
    {
      "q": "搜尋會使用哪些來源？",
      "a": "Google Cloud Vision、Google Lens、Bing、Yandex 和 Shutterstock。"
    },
    {
      "q": "會上傳我的照片嗎？",
      "a": "本機預檢只在 iPhone 上執行。完整搜圖會先徵求同意，再將圖片或短效連結提供給搜尋服務。暫存與資料處理方式請見官網隱私權政策。"
    },
    {
      "q": "找不到結果代表安全嗎？",
      "a": "查無結果可能是圖片未被索引、曾被修改或來源非公開。請用其他方式核對，搜尋結果無法證明身分或安全。"
    },
    {
      "q": "系統故障時會退點嗎？",
      "a": "若所有搜尋來源因技術故障而失敗，系統會返還分析點數。Apple 另行處理款項退款申請。"
    },
    {
      "q": "需要建立帳號嗎？",
      "a": "使用 VerifyAI 不需要建立帳號。若換機或重裝後餘額不符，請聯絡客服。"
    }
  ]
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
