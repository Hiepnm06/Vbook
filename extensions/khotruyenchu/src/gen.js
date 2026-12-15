load("config.js");

function execute(url, page) {
    page = page ? String(page) : "1";

    var fetchUrl = url;
    if (page !== "1") {
        if (fetchUrl.charAt(fetchUrl.length - 1) === "/") {
            fetchUrl = fetchUrl.slice(0, -1);
        }
        fetchUrl += "/page/" + page + "/";
    }

    var response = fetch(fetchUrl);
    if (!response.ok) return Response.error("HTTP " + response.status);

    var doc = response.html();
    var novelList = parseNovelList(doc);
    var next = "";
    var nextEl = doc.select("a.next.page-numbers").first();
    if (nextEl) next = String(parseInt(page, 10) + 1);

    return Response.success(novelList, next);
}

function parseNovelList(doc) {
    var covers = {};
    var coverLinks = doc.select("a[href*='/truyen/']:has(img)");

    for (var i = 0; i < coverLinks.size(); i++) {
        var coverLink = coverLinks.get(i);
        var href = (coverLink.attr("href") || "") + "";
        if (!href || covers[href]) continue;

        var image = coverLink.select("img").first();
        if (!image) continue;

        var cover = (image.attr("data-src") || image.attr("data-lazy-src") || image.attr("src") || "") + "";
        if (cover) covers[href] = cover;
    }

    var items = doc.select("h3 a[href*='/truyen/']");
    var novelList = [];
    var seen = {};

    for (var j = 0; j < items.size(); j++) {
        var item = items.get(j);
        var name = (item.text() + "").trim();
        var link = (item.attr("href") || "") + "";
        if (!name || !link || seen[link]) continue;

        seen[link] = true;
        novelList.push({
            name: name,
            link: link,
            cover: covers[link] || "",
            host: BASE_URL
        });
    }

    return novelList;
}
