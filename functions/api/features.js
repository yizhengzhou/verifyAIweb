/** GET /api/features — VerifyAI 2.1 product information. */

const DATA = {
  "what_it_does": "在公開網頁及商用圖庫尋找相同或視覺相似的照片，附上可核對的來源連結。",
  "input_requirements": [
    "在 iPhone 上從照片、相機或分享選單選取一張圖片。"
  ],
  "search_engines": [
    {
      "id": "google_global",
      "name": "Google Cloud Vision",
      "tier": "paid"
    },
    {
      "id": "google_lens",
      "name": "Google Lens",
      "tier": "paid"
    },
    {
      "id": "bing",
      "name": "Bing Reverse Image Search",
      "tier": "paid"
    },
    {
      "id": "yandex",
      "name": "Yandex Images",
      "tier": "paid"
    },
    {
      "id": "stock_libs",
      "name": "Shutterstock",
      "tier": "paid"
    }
  ],
  "scenarios": [
    {
      "id": "dating",
      "title_zh": "約會 / 交友對象人像驗證",
      "description": "查看對方傳來的照片是否也出現在其他公開頁面。"
    },
    {
      "id": "social",
      "title_zh": "社群假帳號偵測",
      "description": "找出頭像被重複使用的線索。"
    },
    {
      "id": "self_check",
      "title_zh": "替自己查盜用",
      "description": "查自己的照片是否出現在其他公開頁面。"
    },
    {
      "id": "elderly_protection",
      "title_zh": "家屬代查保護長輩",
      "description": "陪親友核對陌生人傳來的圖片出處。"
    }
  ],
  "output": {
    "format": "report",
    "contents": [
      "來源連結、完全相符或視覺相似的結果、商用圖庫線索"
    ]
  },
  "search_duration_seconds": null,
  "limits": [
    "搜尋結果依公開索引而定。視覺相似與查無結果均無法證明身分或安全。",
    "一次搜尋一張照片。"
  ],
  "privacy": {
    "photo_storage": "完整搜圖使用短效圖片中繼。詳見官網隱私權政策。",
    "model_training": "VerifyAI 不使用您的照片訓練模型。",
    "third_party_share": "經使用者同意後，搜尋服務可收到所選圖片或短效連結。",
    "account_required": false
  },
  "on_device_precheck": "免費查看可取得的 EXIF 資訊及 C2PA 內容憑證。"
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
