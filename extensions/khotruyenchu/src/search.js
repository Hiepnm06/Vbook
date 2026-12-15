load("config.js");

function execute(key, page) {
    var response = fetch(BASE_URL + "/", {
        method: "GET",
        queries: { s: key }
    });
    if (!response.ok) return Response.error("HTTP " + response.status);

    var doc = response.html();
    var items = doc.select("a[href*='/truyen/']");
    var results = [];
    var seen = {};

    for (var i = 0; i < items.size(); i++) {
        var item = items.get(i);
        var href = (item.attr("href") || "") + "";
        var text = (item.text() + "").replace(/\s+/g, " ").trim();
        var name = text.split("✍️")[0].split("📚")[0].trim();
        if (!href || !name || seen[href]) continue;
        seen[href] = true;
        results.push({ name: name, link: href, cover: "", host: BASE_URL });
    }

    return Response.success(results);
}
