// POST /api/scammer-mind
// Paused while the e-book is revised. Does not store the address or send email.
// Revert the commit that added this handler to restore the signup flow.

export async function onRequestPost() {
  return new Response(
    JSON.stringify({ success: false, message: "這份內容正在更新，暫停提供。你的電子郵件沒有被保存。" }),
    {
      status: 503,
      headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
    },
  );
}
