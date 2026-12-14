load("config.js");

function absoluteUrl(url) {
    url = (url || "") + "";
    if (!url) return "";
    if (url.indexOf("http://") === 0 || url.indexOf("https://") === 0) return url;
    if (url.indexOf("//") === 0) return "https:" + url;
    if (url.charAt(0) === "/") return BASE_URL + url;
    return BASE_URL + "/" + url;
}

function execute(url) {
    url = absoluteUrl(url);
    var res = fetch(url);
    if (!res.ok) return Response.error("Cannot load detail: " + res.status);

    var doc = res.html();
    var titleEl = doc.select("h1").first();
    var name = titleEl ? ((titleEl.text() || "") + "").trim() : "";
    if (!name) return Response.error("Book title not found");

    var cover = "";
    var coverEl = doc.select("article img").first();
    if (coverEl) cover = absoluteUrl(coverEl.attr("data-src") || coverEl.attr("src"));

    var description = "";
    var descriptionEl = doc.select("meta[name='description']").first();
    if (descriptionEl) description = (descriptionEl.attr("content") || "") + "";

    var genres = [];
    var seen = {};
    doc.select("article a[href*='/the-loai-truyen/']").forEach(function (el) {
        var title = ((el.text() || "") + "").trim();
        var href = absoluteUrl(el.attr("href"));
        if (!title || !href || seen[href]) return;
        seen[href] = true;
        genres.push({ title: title, input: href, script: "gen.js" });
    });

    return Response.success({
        name: name,
        cover: cover,
        host: BASE_URL,
        author: "",
        description: description,
        ongoing: true,
        genres: genres
    });
}