load("config.js");

function makeAbsoluteUrl(value) {
    var url = String(value || "");
    if (!url) return "";
    if (url.indexOf("http://") === 0 || url.indexOf("https://") === 0) return url;
    if (url.indexOf("//") === 0) return "https:" + url;
    if (url.charAt(0) !== "/") url = "/" + url;
    return BASE_URL + url;
}

function buildPageUrl(url, page) {
    if (url.indexOf("{{page}}") !== -1) return url.replace("{{page}}", page);
    if (page === "1") return url;

    var queryIndex = url.indexOf("?");
    var path = queryIndex === -1 ? url : url.substring(0, queryIndex);
    var query = queryIndex === -1 ? "" : url.substring(queryIndex);
    path = path.replace(/\/$/, "");
    path = path.replace(/\/page\/\d+$/, "");
    return path + "/page/" + page + "/" + query;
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

function execute(url, page) {
    if (!url) return Response.error("Missing list URL");
    page = String(page || "1");
    url = String(url);

    var pageUrl = buildPageUrl(url, page);
    var res = fetch(pageUrl);
    if (!res.ok) return Response.error("Cannot load: " + res.status);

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
        var item = {
            name: (linkEl.text() + "").trim(),
            link: link,
            cover: cover,
            host: BASE_URL
        };
        var statusEl = el.select(".mtr-card-status").first();
        if (statusEl) item.tag = (statusEl.text() + "").trim();
        data.push(item);
    });

    return Response.success(data, findNextPage(doc, page));
}