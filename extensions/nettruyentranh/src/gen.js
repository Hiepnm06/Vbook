load("config.js");

function absoluteUrl(url) {
    url = (url || "") + "";
    if (!url) return "";
    if (url.indexOf("http://") === 0 || url.indexOf("https://") === 0) return url;
    if (url.indexOf("//") === 0) return "https:" + url;
    if (url.charAt(0) === "/") return BASE_URL + url;
    return BASE_URL + "/" + url;
}

function execute(url, page) {
    page = page ? String(page) : "1";
    url = (url || BASE_URL + "/") + "";
    if (url.indexOf("{{page}}") >= 0) {
        url = url.replace("{{page}}", page);
    } else if (page !== "1" && url.indexOf("page=") < 0) {
        url += (url.indexOf("?") >= 0 ? "&" : "?") + "page=" + page;
    }

    var response = fetch(url);
    if (!response.ok) return Response.error("Cannot load list: " + response.status);
    var doc = response.html();

    var links = doc.select("article h3 a[href*='/truyen/']");
    var covers = doc.select("article img[src*='/vault-files/local-covers/']");
    var data = [];
    var seen = {};

    for (var i = 0; i < links.size(); i++) {
        var linkEl = links.get(i);
        var link = absoluteUrl(linkEl.attr("href"));
        if (!link || seen[link]) continue;
        seen[link] = true;

        var cover = "";
        if (i < covers.size()) cover = absoluteUrl(covers.get(i).attr("src"));
        data.push({
            name: (linkEl.text() || "") + "",
            link: link,
            cover: cover,
            description: "",
            host: BASE_URL
        });
    }

    var nextPage = null;
    var pageLinks = doc.select("a[href*=page]");
    for (var j = 0; j < pageLinks.size(); j++) {
        var href = (pageLinks.get(j).attr("href") || "") + "";
        var match = href.match(/[?&]page=(\d+)/);
        if (match && parseInt(match[1], 10) > parseInt(page, 10)) {
            nextPage = String(match[1]);
        }
    }
    console.log("gen.js items=" + data.length + " url=" + url);
    return Response.success(data, nextPage);
}