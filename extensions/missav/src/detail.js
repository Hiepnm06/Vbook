load("config.js");

function execute(url) {
    var res = fetch(url);
    if (!res.ok) return Response.error("Không tải được video: " + res.status);

    var doc = res.html();
    var titleEl = doc.select("h1").first();
    var title = titleEl ? (titleEl.text() || "") + "" : "";
    var imageEl = doc.select("meta[property=og:image]").first();
    var descriptionEl = doc.select("meta[name=description]").first();
    var cover = imageEl ? ((imageEl.attr("content") || "") + "") : "";
    var description = descriptionEl ? ((descriptionEl.attr("content") || "") + "") : "";

    var authorNames = [];
    var authorSeen = {};
    var genres = [];
    var genreSeen = {};

    doc.select("a[href]").forEach(function (el) {
        var label = ((el.text() || "") + "").trim();
        var link = (el.attr("href") || "") + "";
        if (!label) return;

        if (link.indexOf(BASE_URL + "/actresses/") === 0 &&
            link.indexOf("/actresses/ranking") < 0 && !authorSeen[link]) {
            authorSeen[link] = true;
            authorNames.push(label);
        }
        if (link.indexOf(BASE_URL + "/genres/") === 0 &&
            !genreSeen[link] && label.indexOf(":đếm video") < 0) {
            genreSeen[link] = true;
            genres.push({ title: label, input: link, script: "gen.js" });
        }
    });

    if (!title) return Response.error("Không tìm thấy tiêu đề video");

    return Response.success({
        name: title,
        cover: cover,
        host: SITE_ORIGIN,
        author: authorNames.join(", "),
        description: description,
        ongoing: false,
        genres: genres
    });
}
