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
    url = (url || "") + "";
    if (url.charAt(url.length - 1) === "/") url = url.slice(0, -1);
    var bookPrefix = url + "/chuong-";

    var res = fetch(url + "/");
    if (!res.ok) return Response.error("Cannot load table of contents: " + res.status);

    var doc = res.html();
    var chapters = [];
    var seen = {};
    doc.select("a[href*='/chuong-']").forEach(function (el) {
        var rawHref = (el.attr("href") || "") + "";
        var chapterUrl = absoluteUrl(rawHref);
        var path = chapterUrl.split("?")[0];
        if (path.indexOf(bookPrefix) !== 0 || seen[path]) return;

        var name = ((el.text() || "") + "").trim();
        var lowerName = name.toLowerCase();
        if (lowerName.indexOf("mới nhất") >= 0 || lowerName.indexOf("moi nhat") >= 0) return;
        seen[path] = true;
        var numberMatch = path.match(/\/chuong-([^/]+)\/?$/);
        if (!name || name.toLowerCase().indexOf("Ä‘á»c tá»« Ä‘áº§u") >= 0) {
            name = numberMatch ? "Chapter " + numberMatch[1] : "Chapter";
        }
        var chapterNumber = numberMatch ? parseFloat((numberMatch[1].match(/^\d+(?:\.\d+)?/) || [])[0]) : NaN;
        chapters.push({ name: name, url: path + "/", host: BASE_URL, _number: chapterNumber });
    });

    if (chapters.length === 0) return Response.error("No chapters found");
    chapters.sort(function (a, b) {
        if (isNaN(a._number) && isNaN(b._number)) return 0;
        if (isNaN(a._number)) return 1;
        if (isNaN(b._number)) return -1;
        return a._number - b._number;
    });
    chapters.forEach(function (chapter) { delete chapter._number; });
    return Response.success(chapters);
}
