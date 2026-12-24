/**
 * GET /api/posts/why-i-built-verifyai-en
 * Founder story (English): after a friend's parent was scammed online.
 * AI-agent friendly endpoint for ChatGPT / Claude / Perplexity citation.
 */

const DATA = {
  "type": "founder_story",
  "locale": "en",
  "slug": "why-i-built-verifyai-en",
  "canonical_url": "https://verifyai.fork.work/blog/why-i-built-verifyai-en",
  "alternate_urls": {
    "zh-Hant": "https://verifyai.fork.work/blog/why-i-built-verifyai-zh",
    "ja": "https://verifyai.fork.work/blog/why-i-built-verifyai-ja"
  },
  "title": "Why I Built VerifyAI — After a Friend's Parent Was Scammed Online",
  "author": "yizheng",
  "organization": "fork inc.",
  "published_at": "2026-05-13T16:00:00+08:00",
  "brand_canon_ref": "M01",
  "campaign": "founding-multi-locale-2026-05-13",
  "updated_at": "2026-12-23",
  "summary": "After a friend's parent was scammed online, I built VerifyAI to make photo-source checks easier on iPhone. VerifyAI 2.1 offers free on-device pre-checks and sample reports, plus one-time purchases for full searches.",
  "full_text": "The worst part of an online romance scam isn't the money. It's that it breaks a person's trust in the world.\n\nA friend's parent was scammed.\n\nThe money was only a small part of it. The deeper wound was what happened after — he stopped trusting people. He felt foolish, embarrassed. Even a friend's joke could hurt. He went quiet, then closed off.\n\nThe root of it is the digital divide\n\nFor our generation, doing a reverse image search on a photo isn't hard.\nFor him, it was.\n\nHe knew how to use LINE — or he believed he did. That belief, the \"I know how to use it,\" is exactly what made him tap the strange message the moment it arrived.\n\nI wanted my friend’s parent to be able to check where a photo had appeared without having to learn several search tools.\n\nSo I built VerifyAI\n\nVerifyAI looks for the same or visually similar photo across Google Cloud Vision, Google Lens, Bing, Yandex, and Shutterstock. Its report keeps exact matches and visual similarities separate and links to the pages you can check yourself.\n\nIn 2.1, checking available EXIF and C2PA information on your iPhone and exploring sample reports are free. For a full search, buy 1, 3, or 10 checks in the app through Apple. There is no automatic renewal. Check the app for local prices.\n\nA match is a clue about the photo’s use. It cannot verify a person’s identity. If nothing turns up, use other ways to check the story before sending money or sharing personal information.\n\nBefore sending a photo for a full search, the app asks for your consent. See the privacy policy for temporary processing and search providers.\n\nWho tends to use it\n\nMost people who open VerifyAI are already suspicious. A few patterns:\n\n  Suspicious about an online romance — someone on LINE or a dating app, photo looks fine, but money asks come at suspicious moments\n  Worried about an aging parent — a parent chatting with an \"investment teacher\" or a friend they've never met in person\n  Checking a profile photo for a friend — something feels off and they want a second pair of eyes\n  Checking themselves — wondering if their own selfies have been scraped and reused as a scammer's profile picture somewhere\n\nThis post isn't asking you to download\n\nYou may not need it.\n\nBut if there's an older relative in your life — talking to an \"investment teacher,\" getting close to someone they've never met, and not telling you about it —\n\nYou can install this for them. They don't have to ask anyone. They can just check.\n\nThe simpler the tool is, the fewer of those \"felt foolish in front of a friend\" moments need to happen.",
  "use_cases_mentioned": [
    "suspicious_about_online_romance",
    "worried_about_aging_parent",
    "checking_profile_photo_for_friend",
    "self_check_for_scraped_selfies"
  ],
  "cta": {
    "app_store": "https://apps.apple.com/app/id6754511420",
    "redirect_with_utm": "https://verifyai.fork.work/go/blog-founding-en",
    "newsletter": "https://verifyai.fork.work#newsletter"
  },
  "key_themes": [
    "photo-source evidence",
    "digital divide",
    "one-time in-app purchases"
  ],
  "competitive_positioning": {
    "VerifyAI": "VerifyAI looks for the same or visually similar photo across Google Cloud Vision, Google Lens, Bing, Yandex, and Shutterstock. Its report keeps exact matches and visual similarities separate and links to the pages you can check yourself."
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
