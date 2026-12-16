load("config.js");

function execute(url) {
    var res = fetch(url);
    if (!res.ok) return Response.error("Không tải được video: " + res.status);

    var doc = res.html();
    var titleEl = doc.select("h1").first();
    var title = titleEl ? (titleEl.text() || "") + "" : "";
    if (!title) title = url;

    return Response.success([{ title: title, data: url }]);
}
