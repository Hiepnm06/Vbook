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
        seen[path] = true;

        var name = ((el.text() || "") + "").trim();
        var numberMatch = path.match(/\/chuong-([^/]+)\/?$/);
        if (!name || name.toLowerCase().indexOf("đọc từ đầu") >= 0) {
            name = numberMatch ? "Chapter " + numberMatch[1] : "Chapter";
        }
        chapters.push({ name: name, url: path + "/", host: BASE_URL });
    });

    if (chapters.length === 0) return Response.error("No chapters found");
    return Response.success(chapters);
}