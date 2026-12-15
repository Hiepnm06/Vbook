load("config.js");

function execute(url) {
    var response = fetch(url);
    if (!response.ok) return Response.error("HTTP " + response.status);

    var doc = response.html();
    var items = doc.select(".chapter-list a[href*='/chuong-']");
    var chapters = [];
    var seen = {};

    for (var i = 0; i < items.size(); i++) {
        var item = items.get(i);
        var name = (item.text() + "").replace(/\s+/g, " ").trim();
        var href = (item.attr("href") || "") + "";
        if (!name || !href || href.indexOf("/chuong-") < 0) continue;
        if (name.indexOf("Đọc Từ Đầu") >= 0 || name.indexOf("Chương Mới Nhất") >= 0) continue;

        var cleanUrl = href.split("?")[0].split("#")[0];
        if (cleanUrl.charAt(cleanUrl.length - 1) === "/") cleanUrl = cleanUrl.slice(0, -1);
        if (seen[cleanUrl]) continue;
        seen[cleanUrl] = true;

        chapters.push({
            name: name,
            url: cleanUrl + "/",
            host: BASE_URL
        });
    }

    return Response.success(chapters);
}
