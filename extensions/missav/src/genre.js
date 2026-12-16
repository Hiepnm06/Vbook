load("config.js");

function execute() {
    var res = fetch(BASE_URL + "/genres");
    if (!res.ok) return Response.error("Không tải được danh mục: " + res.status);

    var doc = res.html();
    var genres = [];
    var seen = {};

    doc.select("a[href]").forEach(function (el) {
        var title = (el.text() || "").trim() + "";
        var link = (el.attr("href") || "") + "";

        if (!title || title.indexOf(":đếm video") >= 0) return;
        if (link.indexOf(BASE_URL + "/genres/") !== 0 || seen[link]) return;

        seen[link] = true;
        genres.push({ title: title, input: link, script: "gen.js" });
    });

    if (genres.length === 0) return Response.error("Không tìm thấy thể loại");
    return Response.success(genres);
}
