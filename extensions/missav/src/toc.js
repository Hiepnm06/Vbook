load("config.js");

function execute(url) {
    var res = fetch(url);
    if (!res.ok) return Response.error("Không tải được trang video: " + res.status);

    var doc = res.html();
    var titleEl = doc.select("h1").first();
    var title = titleEl ? (titleEl.text() || "") + "" : "";
    if (!title) return Response.error("Không tìm thấy video");

    return Response.success([{ name: title, url: url, host: SITE_ORIGIN }]);
}
