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
    var res = fetch(url);
    if (!res.ok) return Response.error("Cannot load chapter: " + res.status);

    var doc = res.html();
    var imageUrls = [];
    var seen = {};

    doc.select("#view-chapter img[data-reader-page]").forEach(function (img) {
        var imageUrl = absoluteUrl(img.attr("data-src") || img.attr("src"));
        if (!imageUrl || seen[imageUrl]) return;
        seen[imageUrl] = true;
        imageUrls.push(imageUrl);
    });

    if (imageUrls.length === 0) return Response.error("No chapter images found");
    return Response.success(imageUrls);
}