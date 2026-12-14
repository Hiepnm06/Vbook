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
    if (!res.ok) return Response.error("Cannot load chapter: " + res.status);

    var doc = res.html();
    var imageUrls = [];
    var seen = {};
    doc.select("img[src*='/vault-files/local-pages/']").forEach(function (img) {
        var imageUrl = absoluteUrl(img.attr("src"));
        if (!imageUrl || seen[imageUrl]) return;
        seen[imageUrl] = true;
        imageUrls.push(imageUrl);
    });

    if (imageUrls.length === 0) return Response.error("No chapter page images found");
    return Response.success(imageUrls);
}