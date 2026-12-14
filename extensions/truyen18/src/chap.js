// chap.js (comic) — Tra ve URL cac trang anh
// Thay moi gia tri __REPLACE_WITH_CSS_SELECTOR__ bang selector da inspect.
var SELECTORS = {
    imageContainer: "__REPLACE_WITH_CSS_SELECTOR__",
    images: "__REPLACE_WITH_CSS_SELECTOR__"
};

function execute(url) {
    url = url.replace(/^(?:https?:\\/\\/)?(?:[^@\\n]+@)?(?:www\\.)?([^:\\/\\n?]+)/img, BASE_URL);
    if (SELECTORS.imageContainer === "__REPLACE_WITH_CSS_SELECTOR__" || SELECTORS.images === "__REPLACE_WITH_CSS_SELECTOR__") {
        return Response.error("Set SELECTORS.imageContainer and SELECTORS.images in chap.js");
    }

    var res = fetch(url);
    if (!res.ok) return Response.error("Cannot load: " + res.status);
    var doc = res.html();
    var container = doc.select(SELECTORS.imageContainer).first();
    if (!container) return Response.error("Image container not found");

    var imageUrls = [];
    container.select(SELECTORS.images).forEach(function (img) {
        var src = (img.attr("data-src") || img.attr("data-lazy-src") || img.attr("src") || "") + "";
        if (!src) return;
        if (src.startsWith("//")) src = "https:" + src;
        if (!src.startsWith("http")) src = src.startsWith("/") ? BASE_URL + src : BASE_URL + "/" + src;
        imageUrls.push(src);
    });

    if (imageUrls.length === 0) return Response.error("No images found");
    return Response.success(imageUrls);
}
