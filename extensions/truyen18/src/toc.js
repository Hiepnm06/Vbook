// toc.js (comic) — Danh sach chuong
// Thay __REPLACE_WITH_CSS_SELECTOR__ bang selector link chuong da inspect.
var CHAPTER_LINK_SELECTOR = "__REPLACE_WITH_CSS_SELECTOR__";

function execute(url) {
    url = url.replace(/^(?:https?:\\/\\/)?(?:www\\.)?([^\\/]+)/, BASE_URL);
    if (url.slice(-1) === "/") url = url.slice(0, -1);
    if (CHAPTER_LINK_SELECTOR === "__REPLACE_WITH_CSS_SELECTOR__") {
        return Response.error("Set CHAPTER_LINK_SELECTOR in toc.js");
    }

    var res = fetch(url);
    if (!res.ok) return Response.error("Cannot load: " + res.status);
    var doc = res.html();
    var chapters = [];
    var seen = {};

    doc.select(CHAPTER_LINK_SELECTOR).forEach(function (el) {
        var name = el.text().trim() + "";
        var chapterUrl = (el.attr("href") || "") + "";
        if (!name || !chapterUrl || seen[chapterUrl]) return;
        seen[chapterUrl] = true;
        if (!chapterUrl.startsWith("http")) chapterUrl = chapterUrl.startsWith("/") ? BASE_URL + chapterUrl : BASE_URL + "/" + chapterUrl;
        chapters.push({ name: name, url: chapterUrl, host: BASE_URL });
    });

    if (chapters.length === 0) return Response.error("No chapters found");
    return Response.success(chapters);
}
