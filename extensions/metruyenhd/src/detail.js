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
    var nameEl = doc.select(".comic-detail-title").first();
    if (!nameEl) return Response.error("Title not found");
    var name = (nameEl.text() + "").trim();

    var coverEl = doc.select(".comic-detail-row img").first();
    var cover = coverEl ? makeAbsoluteUrl(coverEl.attr("data-src") || coverEl.attr("src")) : "";

    var author = "";
    var status = "";
    doc.select(".meta-list .meta-row").forEach(function (row) {
        var label = (row.select("dt").text() + "").trim();
        var value = (row.select("dd").text() + "").trim();
        if (label.indexOf("Tác giả") !== -1) author = value;
        if (label.indexOf("Tình trạng") !== -1) status = value;
    });
    if (!status) return Response.error("Story status not found");

    var descEl = doc.select(".comic-section-head + div").first();
    var description = "";
    if (descEl) {
        descEl.select(".kk-star-ratings").remove();
        description = (descEl.html() + "").trim();
    }

    var genres = [];
    doc.select(".meta-list .meta-row a.chip").forEach(function (el) {
        var title = (el.text() + "").trim();
        var input = makeAbsoluteUrl(el.attr("href"));
        if (title && input) genres.push({ title: title, input: input, script: "gen.js" });
    });

    var ongoing = status.indexOf("Hoàn thành") === -1 && status.indexOf("Full") === -1;
    return Response.success({
        name: name,
        cover: cover,
        host: BASE_URL,
        author: author,
        description: description,
        ongoing: ongoing,
        genres: genres
    });
}