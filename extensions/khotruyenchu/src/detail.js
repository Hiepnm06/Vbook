load("config.js");

function execute(url) {
    var response = fetch(url);
    if (!response.ok) return Response.error("HTTP " + response.status);

    var doc = response.html();
    var nameEl = doc.select("h1, .entry-title").first();
    var coverEl = doc.select(".truyen-cover img, .hs-thumb img, .entry-content img").first();
    var authorEl = doc.select("a[href*='tac-gia']").first();
    var descEl = doc.select(".truyen-desc, .entry-content").first();
    var metaEl = doc.select(".truyen-meta").first();

    var name = nameEl ? (nameEl.text() + "").replace("Bộ truyện", "").trim() : "";
    var cover = "";
    if (coverEl) cover = (coverEl.attr("data-src") || coverEl.attr("src") || "") + "";
    var author = authorEl ? (authorEl.text() + "").trim() : "";
    var description = descEl ? (descEl.text() + "") : "";
    var statusText = metaEl ? (metaEl.text() + "") : "";
    var ongoing = statusText.indexOf("Hoàn thành") < 0 && statusText.indexOf("Full") < 0;

    var genres = [];
    doc.select("a[href*='/the-loai/']").forEach(function(el) {
        var title = (el.text() + "").trim();
        var href = (el.attr("href") || "") + "";
        if (title && href) genres.push({ title: title, input: href, script: "gen.js" });
    });

    var suggests = [];
    if (author) suggests.push({
        title: "Truyện của " + author,
        input: author,
        script: "search.js"
    });

    return Response.success({
        name: name,
        cover: cover,
        host: BASE_URL,
        author: author,
        description: description,
        detail: "",
        ongoing: ongoing,
        genres: genres,
        suggests: suggests
    });
}
