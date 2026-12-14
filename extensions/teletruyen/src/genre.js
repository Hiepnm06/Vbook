load("config.js");

function execute() {
    var res = fetch(BASE_URL);
    if (!res.ok) return Response.error("Cannot load genres: " + res.status);

    var doc = res.html();
    var genres = [];
    var seen = {};

    doc.select(".tt-genre-menu a[href]").forEach(function (el) {
        var title = (el.text() || "").trim() + "";
        var href = (el.attr("href") || "") + "";
        if (!title || title.indexOf("Tất cả thể loại") === 0 || !href || seen[href]) return;
        seen[href] = true;
        if (!href.startsWith("http")) href = href.startsWith("/") ? BASE_URL + href : BASE_URL + "/" + href;
        genres.push({ title: title, input: href, script: "gen.js" });
    });

    if (genres.length === 0) return Response.error("No genres found");
    return Response.success(genres);
}