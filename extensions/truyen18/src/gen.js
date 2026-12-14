// gen.js (comic) — Danh sach truyen
// Thay moi gia tri __REPLACE_WITH_CSS_SELECTOR__ bang selector da inspect.
var SELECTORS = {
    item: "__REPLACE_WITH_CSS_SELECTOR__",
    titleLink: "__REPLACE_WITH_CSS_SELECTOR__",
    coverImage: "__REPLACE_WITH_CSS_SELECTOR__",
    nextPage: "__REPLACE_WITH_CSS_SELECTOR__"
};

function execute(url, page) {
    if (!page) page = "1";
    if (url.indexOf("{{page}}") !== -1) url = url.replace("{{page}}", page);

    if (SELECTORS.item === "__REPLACE_WITH_CSS_SELECTOR__" || SELECTORS.titleLink === "__REPLACE_WITH_CSS_SELECTOR__") {
        return Response.error("Set SELECTORS.item and SELECTORS.titleLink in gen.js");
    }

    var res = fetch(url);
    if (!res.ok) return Response.error("Cannot load: " + res.status);
    var doc = res.html();
    var data = [];
    var seen = {};

    doc.select(SELECTORS.item).forEach(function (el) {
        var linkEl = el.select(SELECTORS.titleLink).first();
        if (!linkEl) return;
        var link = (linkEl.attr("href") || "") + "";
        if (!link || seen[link]) return;
        seen[link] = true;
        if (!link.startsWith("http")) link = link.startsWith("/") ? BASE_URL + link : BASE_URL + "/" + link;

        var imageEl = SELECTORS.coverImage === "__REPLACE_WITH_CSS_SELECTOR__" ? null : el.select(SELECTORS.coverImage).first();
        var cover = imageEl ? ((imageEl.attr("data-src") || imageEl.attr("data-lazy-src") || imageEl.attr("src") || "") + "") : "";
        if (cover.startsWith("//")) cover = "https:" + cover;
        if (cover && !cover.startsWith("http")) cover = cover.startsWith("/") ? BASE_URL + cover : BASE_URL + "/" + cover;

        data.push({
            name: linkEl.text().trim() + "",
            link: link,
            cover: cover,
            description: "",
            host: BASE_URL
        });
    });

    var nextPage = null;
    if (SELECTORS.nextPage !== "__REPLACE_WITH_CSS_SELECTOR__" && doc.select(SELECTORS.nextPage).size() > 0) {
        nextPage = String(parseInt(page, 10) + 1);
    }
    return Response.success(data, nextPage);
}
