export async function onRequestPost({ request, env }) {
  if (!env.URL) {
    return Response.json(
      { error: "Cloudflare環境変数URLが設定されていません" },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json(
      { error: "リクエスト形式が正しくありません" },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  if (
    payload?.action !== "register" ||
    typeof payload.id !== "string" ||
    typeof payload.password !== "string"
  ) {
    return Response.json(
      { error: "登録データが正しくありません" },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const upstream = await fetch(env.URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  return new Response(upstream.body, {
    status: upstream.status,
    headers: {
      "Cache-Control": "no-store",
      "Content-Type":
        upstream.headers.get("Content-Type") ?? "text/plain; charset=utf-8",
    },
  });
}
