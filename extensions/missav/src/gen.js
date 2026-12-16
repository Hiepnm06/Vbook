load("config.js");

function absoluteUrl(url) {
    if (!url) return "";
    if (url.indexOf("http://") === 0 || url.indexOf("https://") === 0) return url;
    if (url.indexOf("//") === 0) return "https:" + url;
    if (url.indexOf("/") === 0) return SITE_ORIGIN + url;
    return BASE_URL + "/" + url;
}

function execute(url, page) {
    page = page ? String(page) : "1";
    url = url || BASE_URL + "/new?page={{page}}";
    var pageUrl = url.replace("{{page}}", page);
    if (pageUrl.indexOf("{{page}}") >= 0) pageUrl = pageUrl.replace("{{page}}", page);
    if (/[?&]page=\d+/.test(pageUrl)) {
        pageUrl = pageUrl.replace(/([?&]page=)\d+/, "$1" + page);
    } else {
        pageUrl += (pageUrl.indexOf("?") >= 0 ? "&" : "?") + "page=" + page;
    }

    var res = fetch(pageUrl);
    if (!res.ok) return Response.error("Không tải được danh sách: " + res.status);

    var doc = res.html();
    var data = [];
    var seen = {};

    doc.select("a[href]").forEach(function (el) {
        var img = el.select("img").first();
        if (!img) return;

        var link = absoluteUrl((el.attr("href") || "") + "");
        var cover = absoluteUrl(((img.attr("data-src") || img.attr("src") || "") + "").trim());
        var name = ((img.attr("alt") || "") + "").trim();
        if (!name) name = ((el.text() || "") + "").trim();

        if (!link || !cover || cover.indexOf("/cover-") < 0 || !name) return;
        if (link.indexOf(BASE_URL + "/") !== 0 || seen[link]) return;

        seen[link] = true;
        data.push({ name: name, link: link, cover: cover, host: SITE_ORIGIN });
    });

    var current = parseInt(page, 10);
    if (isNaN(current)) current = 1;
    var next = null;

    doc.select("a[href]").forEach(function (el) {
        var href = (el.attr("href") || "") + "";
        var match = href.match(/[?&]page=(\d+)/);
        if (!match) return;
        var number = parseInt(match[1], 10);
        if (number > current && (next === null || number < parseInt(next, 10))) next = String(number);
    });

    return Response.success(data, next);
}
