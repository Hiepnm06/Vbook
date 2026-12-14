load("config.js");

function absoluteUrl(url) {
    url = (url || "") + "";
    if (!url) return "";
    if (url.indexOf("http://") === 0 || url.indexOf("https://") === 0) return url;
    if (url.indexOf("//") === 0) return "https:" + url;
    return url.charAt(0) === "/" ? BASE_URL + url : BASE_URL + "/" + url;
}

function execute(url, page) {
    page = page ? String(page) : "1";
    var pageUrl = (url || "") + "";
    if (pageUrl.indexOf("{{page}}") >= 0) {
        pageUrl = pageUrl.replace("{{page}}", page);
    } else if (/[?&]page=\d+/.test(pageUrl)) {
        pageUrl = pageUrl.replace(/([?&]page=)\d+/, "$1" + page);
    } else {
        pageUrl += (pageUrl.indexOf("?") >= 0 ? "&" : "?") + "page=" + page;
    }

    var res = fetch(pageUrl);
    if (!res.ok) return Response.error("Cannot load: " + res.status);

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

        data.push({
            name: name,
            link: link,
            cover: cover,
            description: "",
            host: BASE_URL
        });
    });

    var nextPage = null;
    doc.select("a[href]").forEach(function (el) {
        var label = ((el.text() || "") + "").trim().toLowerCase();
        if (label.indexOf("sau") !== 0 && label.indexOf("next") !== 0) return;

        var href = (el.attr("href") || "") + "";
        var pageMatch = href.match(/[?&]page=(\d+)/);
        nextPage = pageMatch ? String(pageMatch[1]) : String(parseInt(page, 10) + 1);
    });
    return Response.success(data, nextPage);
}
