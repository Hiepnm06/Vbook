// page.js (comic) — Lay trang muc luc; neu TOC khong phan trang thi giu [url].
// Selector nay la tuy chon: de nguyen placeholder neu khong co phan trang.
var TOC_PAGINATION_SELECTOR = "__REPLACE_WITH_CSS_SELECTOR__";

function execute(url) {
    url = url.replace(/^(?:https?:\\/\\/)?(?:www\\.)?([^\\/]+)/, BASE_URL);
    if (url.slice(-1) === "/") url = url.slice(0, -1);
    var res = fetch(url);
    if (!res.ok) return Response.error("Cannot load: " + res.status);
    if (TOC_PAGINATION_SELECTOR === "__REPLACE_WITH_CSS_SELECTOR__") return Response.success([url]);

    var doc = res.html();
    var pages = [url];
    doc.select(TOC_PAGINATION_SELECTOR).forEach(function (el) {
        var href = (el.attr("href") || "") + "";
        if (!href || href.indexOf("#") !== -1) return;
        if (!href.startsWith("http")) href = href.startsWith("/") ? BASE_URL + href : BASE_URL + "/" + href;
        if (pages.indexOf(href) === -1) pages.push(href);
    });
    return Response.success(pages);
}
