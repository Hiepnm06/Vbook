load("config.js");

function execute() {
    var res = fetch(BASE_URL + "/");
    if (!res.ok) return Response.error("Cannot load genres: " + res.status);

    var doc = res.html();
    var genres = [];
    var seen = {};

    doc.select(".mega-grid a").forEach(function (el) {
        var title = (el.text() + "").trim();
        var input = (el.attr("href") || "") + "";
        if (!title || !input || seen[input]) return;

        if (input.indexOf("http://") !== 0 && input.indexOf("https://") !== 0) {
            if (input.charAt(0) !== "/") input = "/" + input;
            input = BASE_URL + input;
        }
        seen[input] = true;
        genres.push({ title: title, input: input, script: "gen.js" });
    });

    if (genres.length === 0) return Response.error("No genres found");
    return Response.success(genres);
}