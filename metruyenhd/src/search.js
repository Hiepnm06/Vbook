load("config.js");

function makeAbsoluteUrl(value) {
    var url = String(value || "");
    if (!url) return "";
    if (url.indexOf("http://") === 0 || url.indexOf("https://") === 0) return url;
    if (url.indexOf("//") === 0) return "https:" + url;
    if (url.charAt(0) !== "/") url = "/" + url;
    return BASE_URL + url;
}

function findNextPage(doc, page) {
    var next = String(parseInt(page, 10) + 1);
    var target = "/page/" + next + "/";
    var found = false;

    doc.select(".nt-pagination .nt-pager a[href]").forEach(function (el) {
        var href = (el.attr("href") || "") + "";
        if (href.indexOf(target) !== -1) found = true;
    });

    return found ? next : null;
}

function execute(key, page) {
    key = String(key || "").trim();
    if (!key) return Response.error("Search keyword is required");
    page = String(page || "1");

    var path = "/tim-truyen/";
    if (page !== "1") path += "page/" + page + "/";
    var res = fetch(BASE_URL + path, { queries: { s: key } });
    if (!res.ok) return Response.error("Search failed: " + res.status);

    var doc = res.html();
    var data = [];
    var seen = {};

    doc.select(".item").forEach(function (el) {
        var linkEl = el.select("h3.mtr-card-title a").first();
        if (!linkEl) return;

        var link = makeAbsoluteUrl(linkEl.attr("href"));
        if (!link || seen[link]) return;
        seen[link] = true;

        var imgEl = el.select("img").first();
        var cover = imgEl ? makeAbsoluteUrl(imgEl.attr("data-src") || imgEl.attr("src")) : "";
        data.push({
            name: (linkEl.text() + "").trim(),
            link: link,
            cover: cover,
            host: BASE_URL
        });
    });

    return Response.success(data, findNextPage(doc, page));
}