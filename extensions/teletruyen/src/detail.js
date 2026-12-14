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
    var nameEl = doc.select(".comic-info .info-title").first();
    var name = nameEl ? (nameEl.text() + "").trim() : "";
    if (!name) return Response.error("Comic title not found");

    var coverEl = doc.select(".comic-intro.m-b-0 .none-box img.img-thumbnail").first();
    var cover = coverEl ? absoluteUrl(coverEl.attr("data-src") || coverEl.attr("src")) : "";

    var authorEl = doc.select(".comic-intro-text a[href*='/tac-gia/']").first();
    var author = authorEl ? (authorEl.text() + "").trim() : "";

    var statusEl = doc.select(".comic-intro-text .comic-stt").first();
    var status = statusEl ? (statusEl.text() + "").trim() : "";
    var ongoing = status.indexOf("Hoàn") === -1;

    var descriptionEl = doc.select(".intro-container .hide-long-text").first();
    var description = descriptionEl ? (descriptionEl.text() + "").trim() : "";

    var genres = [];
    doc.select(".comic-info .tags a[href]").forEach(function (el) {
        var title = (el.text() + "").trim();
        var href = absoluteUrl(el.attr("href"));
        if (title && href) genres.push({ title: title, input: href, script: "gen.js" });
    });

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