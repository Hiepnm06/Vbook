function execute(url) {
    var res = fetch(url);
    if (!res.ok) return Response.error("Cannot load: " + res.status);

    var doc = res.html();
    doc.select("script, style").remove();
    doc.select(".mtr-chap-lead-note, .mtr-chap-foot-note").remove();

    var contentEl = doc.select(".mtr-chuong-content").first();
    if (!contentEl) return Response.error("Chapter content not found");

    var content = (contentEl.html() + "").replace(/&nbsp;/g, " ").trim();
    if (!content) return Response.error("Chapter content is empty");
    return Response.success(content);
}