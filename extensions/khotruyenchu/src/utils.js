function parseNovelList(doc) {
    var novelList = [];
    var items = doc.select("h3 a[href*='/truyen/']");
    var seen = {};
    for (var i = 0; i < items.size(); i++) {
        var item = items.get(i);
        var name = (item.text() + "").trim();
        var link = (item.attr("href") || "") + "";
        if (name && link && !seen[link]) {
            seen[link] = true;
            novelList.push({
                name: name,
                link: link,
                cover: "",
                host: BASE_URL
            });
        }
    }
    return novelList;
}
