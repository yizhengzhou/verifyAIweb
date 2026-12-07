/**
 * GET /api/pricing
 * VerifyAI v2.1.0 pricing: zero subscriptions, one-time consumable credits + free on-device EXIF/C2PA pre-check.
 */

const DATA = {
  model: "one_time_consumables",
  subscriptions: false,
  free_on_device_precheck: {
    name: "On-Device Pre-Check (EXIF + C2PA)",
    cost_usd: 0,
    note: "Runs locally on iPhone before purchase: EXIF camera/editor traces, screenshot detection, and C2PA Content Credentials."
  },
  full_multi_source_analysis: {
    engines: 5,
    sources: [
      "Google Cloud Vision Web Detection",
      "Google Lens (with automatic backup failover)",
      "Bing Reverse Image Search",
      "Yandex Images",
      "Shutterstock Commercial Stock Check",
      "SightEngine AI-Generated Indicator + C2PA"
    ],
    duration_per_search_seconds: "5-12",
    refund_policy: "Automatic credit refund if all core search engines fail due to upstream outage."
  },
  iap_skus: [
    {
      sku: "single_pro_analysis",
      type: "consumable",
      credits: 1,
      retail_price_usd: 1.99,
      note: "1 full multi-source analysis"
    },
    {
      sku: "credits_3_value",
      type: "consumable",
      credits: 3,
      retail_price_usd: 4.99,
      note: "3 full multi-source analyses"
    },
    {
      sku: "credits_10_peace",
      type: "consumable",
      credits: 10,
      retail_price_usd: 12.99,
      note: "10 full multi-source analyses"
    }
  ],
  currency: "USD",
  platform: "iOS App Store"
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
