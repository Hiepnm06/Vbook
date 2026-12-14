// genre.js — The loai
// Source URL duoi day la trang danh sach da duoc cung cap; thay selector sau khi inspect.
var GENRE_SOURCE_URL = BASE_URL + "/";
var GENRE_LINK_SELECTOR = "__REPLACE_WITH_CSS_SELECTOR__";

function execute() {
    if (GENRE_LINK_SELECTOR === "__REPLACE_WITH_CSS_SELECTOR__") {
        return Response.error("Set GENRE_LINK_SELECTOR in genre.js");
    }
    var res = fetch(GENRE_SOURCE_URL);
    if (!res.ok) return Response.error("Cannot load genres: " + res.status);
    var doc = res.html();
    var genres = [];
    var seen = {};

    doc.select(GENRE_LINK_SELECTOR).forEach(function (el) {
        var title = el.text().trim() + "";
        var href = (el.attr("href") || "") + "";
        if (!title || !href || seen[href]) return;
        seen[href] = true;
        if (!href.startsWith("http")) href = href.startsWith("/") ? BASE_URL + href : BASE_URL + "/" + href;
        genres.push({ title: title, input: href, script: "gen.js" });
    });

    return Response.success(genres);
}
