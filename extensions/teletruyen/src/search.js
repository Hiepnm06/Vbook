load("config.js");

function absoluteUrl(url) {
    url = (url || "") + "";
    if (!url) return "";
    if (url.indexOf("http://") === 0 || url.indexOf("https://") === 0) return url;
    if (url.indexOf("//") === 0) return "https:" + url;
    return url.charAt(0) === "/" ? BASE_URL + url : BASE_URL + "/" + url;
}

function execute(key, page) {
    page = page ? String(page) : "1";
    var res = fetch(BASE_URL + "/tim-kiem-nang-cao", {
        queries: { keyword: key, page: page }
    });
    if (!res.ok) return Response.error("Search failed: " + res.status);

    var doc = res.html();
    var data = [];
    var seen = {};

    doc.select(".comic-list .comic-item").forEach(function (el) {
        var linkEl = el.select(".comic-title-link .keywords-scroller-container a[href]").first();
        if (!linkEl) return;

        var link = absoluteUrl(linkEl.attr("href"));
        if (!link || seen[link]) return;
        seen[link] = true;

        var imgEl = el.select(".comic-img img").first();
        var cover = imgEl ? absoluteUrl(imgEl.attr("data-src") || imgEl.attr("src")) : "";
        var name = (linkEl.text() + "").trim();
        if (!name) return;

        data.push({ name: name, link: link, cover: cover, description: "", host: BASE_URL });
    });

    var nextEl = doc.select(".pager li.next a[href]").first();
    var nextPage = nextEl ? String(parseInt(page, 10) + 1) : null;
    return Response.success(data, nextPage);
}