load("config.js");

function absoluteUrl(url) {
    url = (url || "") + "";
    if (!url) return "";
    if (url.indexOf("http://") === 0 || url.indexOf("https://") === 0) return url;
    if (url.indexOf("//") === 0) return "https:" + url;
    if (url.charAt(0) === "/") return BASE_URL + url;
    return BASE_URL + "/" + url;
}

function execute(key, page) {
    key = (key || "") + "";
    page = page ? String(page) : "1";

    var searchUrl = BASE_URL + "/tim-truyen";
    var formRes = fetch(searchUrl);
    if (!formRes.ok) return Response.error("Cannot load search form: " + formRes.status);

    var formDoc = formRes.html();
    var selectedForm = null;
    var selectedName = "";
    var selectedScore = -1;
    var selectedValues = null;
    formDoc.select("form").forEach(function (form) {
        var values = {};
        var keywordName = "";
        var score = -1;
        form.select("input").forEach(function (input) {
            var name = (input.attr("name") || "") + "";
            var type = ((input.attr("type") || "text") + "").toLowerCase();
            var value = (input.attr("value") || "") + "";
            var placeholder = ((input.attr("placeholder") || "") + "").toLowerCase();
            if (!name) return;
            if (type === "text" || type === "search") {
                var currentScore = 1;
                if (placeholder.indexOf("tìm") >= 0 || placeholder.indexOf("truyện") >= 0) currentScore = 2;
                if (!keywordName || currentScore > score) {
                    keywordName = name;
                    score = currentScore;
                }
                values[name] = key;
            } else if (type === "hidden") {
                values[name] = value;
            }
        });
        if (keywordName && score > selectedScore) {
            selectedForm = form;
            selectedName = keywordName;
            selectedScore = score;
            selectedValues = values;
        }
    });
    if (!selectedForm || !selectedName) return Response.error("Search input not found in the live search form");

    var action = (selectedForm.attr("action") || "") + "";
    var target = absoluteUrl(action || "/tim-truyen");
    var method = ((selectedForm.attr("method") || "get") + "").toUpperCase();
    var response;

    if (method === "POST") {
        var parts = [];
        for (var field in selectedValues) {
            if (selectedValues.hasOwnProperty(field)) {
                parts.push(encodeURIComponent(field) + "=" + encodeURIComponent(selectedValues[field]));
            }
        }
        response = fetch(target, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: parts.join("&")
        });
    } else {
        if (page !== "1") {
            var pageInputs = selectedForm.select("input[name=page]");
            if (pageInputs.size() > 0) selectedValues.page = page;
        }
        response = fetch(target, { queries: selectedValues });
    }

    if (!response.ok) return Response.error("Search failed: " + response.status);
    var doc = response.html();
    var data = [];
    var seen = {};
    doc.select("article").forEach(function (item) {
        var linkEl = item.select("h3 a[href*='/truyen/']").first();
        if (!linkEl) return;
        var link = absoluteUrl(linkEl.attr("href"));
        if (!link || seen[link]) return;
        seen[link] = true;

        var img = item.select("img[src*='/vault-files/local-covers/']").first();
        var cover = img ? absoluteUrl(img.attr("src")) : "";
        data.push({ name: ((linkEl.text() || "") + "").trim(), link: link, cover: cover, host: BASE_URL });
    });
    return Response.success(data, null);
}