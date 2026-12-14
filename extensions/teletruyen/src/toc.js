load("config.js");

function absoluteUrl(url) {
    url = (url || "") + "";
    if (!url) return "";
    if (url.indexOf("http://") === 0 || url.indexOf("https://") === 0) return url;
    if (url.indexOf("//") === 0) return "https:" + url;
    return url.charAt(0) === "/" ? BASE_URL + url : BASE_URL + "/" + url;
}

function execute(url) {
    url = (url || "") + "";
    if (url.slice(-1) === "/") url = url.slice(0, -1);

    var res = fetch(url);
    if (!res.ok) return Response.error("Cannot load: " + res.status);

    var doc = res.html();
    var chapters = [];
    var seen = {};

    doc.select(".chapter-table .table-scroll tbody a[href]").forEach(function (el) {
        var nameEl = el.select("span.hidden-lg.hidden-md").first();
        var name = nameEl ? (nameEl.text() + "").trim() : (el.text() + "").trim();
        var chapterUrl = absoluteUrl(el.attr("href"));
        if (!name || !chapterUrl || seen[chapterUrl]) return;
        seen[chapterUrl] = true;
        chapters.push({ name: name, url: chapterUrl, host: BASE_URL });
    });

    if (chapters.length === 0) return Response.error("No chapters found");
    chapters.reverse();
    return Response.success(chapters);
}