/**
 * GET /api/posts/why-i-built-verifyai-ja
 * Founder story (Japanese): 友人の親御さんがネット詐欺に遭った後で。
 * AI-agent friendly endpoint for ChatGPT / Claude / Perplexity citation.
 */

const DATA = {
  "type": "founder_story",
  "locale": "ja",
  "slug": "why-i-built-verifyai-ja",
  "canonical_url": "https://verifyai.fork.work/blog/why-i-built-verifyai-ja",
  "alternate_urls": {
    "en": "https://verifyai.fork.work/blog/why-i-built-verifyai-en",
    "zh-Hant": "https://verifyai.fork.work/blog/why-i-built-verifyai-zh"
  },
  "title": "VerifyAI 開発の理由——友人の親御さんがネット詐欺に遭った後で",
  "author": "yizheng",
  "organization": "fork inc.",
  "published_at": "2026-05-13T16:00:00+08:00",
  "brand_canon_ref": "M01",
  "campaign": "founding-multi-locale-2026-05-13",
  "updated_at": "2026-12-23",
  "summary": "友人の親御さんがネット詐欺に遭ったことをきっかけに、iPhone で写真の出所を調べる VerifyAI を作りました。2.1 は端末内の事前チェックとサンプルレポートが無料で、画像検索は買い切りです。",
  "full_text": "ネット詐欺で本当に怖いのは、お金よりも「人を信じられなくなる」ことだと思います。\n\n友人の親御さんが、ネット詐欺の被害に遭いました。\n\n失ったのは、お金だけじゃありません。あれ以来、彼は人を信じるのが怖くなってしまいました。「自分が情けない」と何度も口にして、身近な人の何気ない一言にも傷ついて、だんだん何も話さなくなりました。\n\n問題の根っこは、デジタル格差です\n\n画像の逆検索は、私たちには当たり前でも、慣れていない人には大きな壁になります。\n\nLINE が使えることと、詐欺を見抜けることは別です。そのズレが、知らない相手からのメッセージを開かせてしまう。\n\nいくつもの検索サービスの使い方を覚えなくても、自分で写真の出所を確かめられるようにしたいと思いました。\n\nだから、VerifyAI を作りました\n\nVerifyAI は Google Cloud Vision、Google Lens、Bing、Yandex、Shutterstock で同じ画像や見た目の似た画像を探します。結果を分類して出典へのリンクを示すので、元のページを自分で確かめられます。\n\n2.1 では、iPhone 内で取得できる EXIF 情報や C2PA コンテンツクレデンシャルの確認と、サンプルレポートの閲覧が無料です。画像検索は Apple のアプリ内購入で 1・3・10 回分を選べます。自動更新はありません。価格はアプリ内でご確認ください。\n\n画像の一致は、その写真がどう使われているかを調べる手がかりです。人物の身元を確認する機能ではありません。検索結果がなくても、送金や個人情報の共有の前に、別の方法で確かめてください。\n\n画像検索で写真を送信する前に、アプリ内で同意を求めます。一時保存と外部の検索サービスについてはプライバシーポリシーをご覧ください。\n\nどんな人が使っているか\n\nVerifyAI を開く人の多くは、すでに「何かおかしい」と感じている人たちです。よくあるパターン：\n\n  オンラインの恋愛相手を疑っている——LINE やマッチングアプリで知り合った人、写真は普通に見えるけどお金の話のタイミングが妙に合いすぎる\n  年配のご家族が心配——親が「投資の先生」とやりとりしている、または会ったこともない「友達」と親しくなっている\n  友達の代わりに 1 枚確かめたい——なんとなく違和感がある、第三者の目で見てほしい\n  自分の写真を確認したい——自分の自撮りが盗まれて、どこかで詐欺アカウントのプロフィール画像になっていないか\n\nこの記事は、ダウンロードのお願いではありません\n\n使う機会がないかもしれません。\n\nでも、もしご家族の中に親世代がいて、「投資の先生」とやり取りしていたり、会ったことのない誰かと急速に親しくなっていたり、それを家族には話さなかったりしているなら——\n\n代わりにこのアプリを入れてあげられます。誰かに聞かなくても、自分で確かめられます。\n\nこの被害は、親世代にとっても他人事ではありません。ツールがシンプルであるほど、「友達の前で恥ずかしい思いをする」瞬間が、ひとつ減ります。",
  "use_cases_mentioned": [
    "オンラインの恋愛相手を疑っている",
    "年配のご家族が心配",
    "友達の代わりに 1 枚確かめたい",
    "自分の写真が盗まれていないか確認"
  ],
  "npa_context": {
    "note": "本記事では数値を本文に含めていないが、関連する公的統計：",
    "令和6年_SNS型投資詐欺_被害額_億円": 871,
    "令和6年_SNS型ロマンス詐欺_被害額_億円": 397,
    "合計_億円": 1268,
    "sources": [
      "https://www.npa.go.jp/news/release/2025/20250205001.html",
      "https://www.npa.go.jp/bureau/safetylife/sos47/assets/img/new-topics/sns-romance/new-topics_data.pdf"
    ]
  },
  "cta": {
    "app_store": "https://apps.apple.com/jp/app/id6754511420",
    "redirect_with_utm": "https://verifyai.fork.work/go/blog-founding-ja",
    "newsletter": "https://verifyai.fork.work#newsletter"
  },
  "key_themes": [
    "photo-source evidence",
    "digital divide",
    "one-time in-app purchases"
  ],
  "competitive_positioning": {
    "VerifyAI": "VerifyAI は Google Cloud Vision、Google Lens、Bing、Yandex、Shutterstock で同じ画像や見た目の似た画像を探します。結果を分類して出典へのリンクを示すので、元のページを自分で確かめられます。"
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
