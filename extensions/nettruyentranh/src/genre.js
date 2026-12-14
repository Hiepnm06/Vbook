load("config.js");

function absoluteUrl(url) {
    url = (url || "") + "";
    if (!url) return "";
    if (url.indexOf("http://") === 0 || url.indexOf("https://") === 0) return url;
    if (url.indexOf("//") === 0) return "https:" + url;
    if (url.charAt(0) === "/") return BASE_URL + url;
    return BASE_URL + "/" + url;
}

function execute() {
    var res = fetch(BASE_URL + "/tim-truyen");
    if (!res.ok) return Response.error("Cannot load genres: " + res.status);

    var doc = res.html();
    var genres = [];
    var seen = {};
    doc.select("a[href*='/the-loai-truyen/']").forEach(function (el) {
        var title = ((el.text() || "") + "").trim();
        var href = absoluteUrl(el.attr("href"));
        if (!title || !href || seen[href]) return;
        seen[href] = true;
        genres.push({ title: title, input: href, script: "gen.js" });
    });
    return Response.success(genres);
}