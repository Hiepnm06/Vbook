// detail.js — Thong tin chi tiet truyen tranh
// Thay moi gia tri __REPLACE_WITH_CSS_SELECTOR__ bang selector da inspect.
var SELECTORS = {
    title: "__REPLACE_WITH_CSS_SELECTOR__",
    cover: "__REPLACE_WITH_CSS_SELECTOR__",
    author: "__REPLACE_WITH_CSS_SELECTOR__",
    status: "__REPLACE_WITH_CSS_SELECTOR__",
    description: "__REPLACE_WITH_CSS_SELECTOR__",
    genres: "__REPLACE_WITH_CSS_SELECTOR__"
};

function execute(url) {
    url = url.replace(/^(?:https?:\\/\\/)?(?:[^@\\n]+@)?(?:www\\.)?([^:\\/\\n?]+)/img, BASE_URL);
    if (url.slice(-1) === "/") url = url.slice(0, -1);

    var res = fetch(url);
    if (!res.ok) return Response.error("Cannot load: " + res.status);

    var doc = res.html();
    if (SELECTORS.title === "__REPLACE_WITH_CSS_SELECTOR__") {
        return Response.error("Set SELECTORS.title in detail.js");
    }

    var titleEl = doc.select(SELECTORS.title).first();
    if (!titleEl) return Response.error("Title not found");
    var coverEl = SELECTORS.cover === "__REPLACE_WITH_CSS_SELECTOR__" ? null : doc.select(SELECTORS.cover).first();
    var authorEl = SELECTORS.author === "__REPLACE_WITH_CSS_SELECTOR__" ? null : doc.select(SELECTORS.author).first();
    var statusEl = SELECTORS.status === "__REPLACE_WITH_CSS_SELECTOR__" ? null : doc.select(SELECTORS.status).first();
    var descriptionEl = SELECTORS.description === "__REPLACE_WITH_CSS_SELECTOR__" ? null : doc.select(SELECTORS.description).first();
    var name = titleEl.text() + "";
    var cover = coverEl ? ((coverEl.attr("data-src") || coverEl.attr("data-lazy-src") || coverEl.attr("src") || "") + "") : "";
    if (cover.startsWith("//")) cover = "https:" + cover;
    if (cover && !cover.startsWith("http")) cover = BASE_URL + cover;
    var author = authorEl ? authorEl.text() + "" : "";
    var status = statusEl ? statusEl.text() + "" : "";
    var ongoing = status.indexOf("Hoàn") === -1
        && status.indexOf("Completed") === -1
        && status.indexOf("Full") === -1
        && status.indexOf("完结") === -1;
    var description = descriptionEl ? descriptionEl.html() + "" : "";
    var genres = [];

    if (SELECTORS.genres !== "__REPLACE_WITH_CSS_SELECTOR__") {
        doc.select(SELECTORS.genres).forEach(function (el) {
            var genreTitle = el.text() + "";
            var genreUrl = (el.attr("href") || "") + "";
            if (!genreTitle || !genreUrl) return;
            if (!genreUrl.startsWith("http")) genreUrl = BASE_URL + genreUrl;
            genres.push({ title: genreTitle, input: genreUrl, script: "gen.js" });
        });
    }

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
