load("config.js");

function makeAbsoluteUrl(value) {
    var url = String(value || "");
    if (!url) return "";
    if (url.indexOf("http://") === 0 || url.indexOf("https://") === 0) return url;
    if (url.indexOf("//") === 0) return "https:" + url;
    if (url.charAt(0) !== "/") url = "/" + url;
    return BASE_URL + url;
}

function execute(url) {
    var res = fetch(url);
    if (!res.ok) return Response.error("Cannot load: " + res.status);

    var doc = res.html();
    var chapters = [];
    var seen = {};

    doc.select(".chapter-box .chapter-table tbody tr a").forEach(function (el) {
        var name = (el.text() + "").trim();
        var chapterUrl = makeAbsoluteUrl(el.attr("href"));
        if (!name || !chapterUrl || seen[chapterUrl]) return;
        seen[chapterUrl] = true;
        chapters.push({ name: name, url: chapterUrl, host: BASE_URL });
    });

    if (chapters.length === 0) return Response.error("No chapters found");
    chapters.reverse();
    return Response.success(chapters);
}