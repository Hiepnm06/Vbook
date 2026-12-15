load("config.js");

function execute(url) {
    var response = fetch(url);
    if (!response.ok) return Response.error("HTTP " + response.status);

    var doc = response.html();
    var contentEl = doc.select("div.entry-content").first();
    if (!contentEl) return Response.error("Không tìm thấy nội dung chương");

    contentEl.select("script, style, iframe, .story-navigation, .reading-tools-bar, .social-share, .baoloi, .entry-meta, ins, .ads-responsive").remove();
    var html = contentEl.html() + "";
    return Response.success(cleanContent(html));
}

function cleanContent(html) {
    if (!html) return "";
    var result = html
        .replace(/<script[\s\S]*?<\/script>/gi, "")
        .replace(/<style[\s\S]*?<\/style>/gi, "")
        .replace(/<iframe[\s\S]*?<\/iframe>/gi, "")
        .replace(/<div[^>]*>/gi, "")
        .replace(/<\/div>/gi, "<br>")
        .replace(/<p[^>]*>/gi, "")
        .replace(/<\/p>/gi, "<br><br>")
        .replace(/\[\s*Nội\s*Dung\s*\]/gi, "")
        .replace(/&nbsp;/g, " ")
        .replace(/<!--.*?-->/g, " ")
        .replace(/<br\s*\/?>\s*<br\s*\/?>/gi, "<br><br>")
        .trim();

    result = result.replace(/Bạn đang đọc truyện tại khotruyenchu[\s\S]*?(<br|$)/gi, "$1");
    result = result.replace(/Truy cập khotruyenchu[\s\S]*?để đọc truyện không quảng cáo rác/gi, "");
    result = result.replace(/Cảnh báo ăn cắp nội dung từ khotruyenchu[\s\S]*?(<br|$)/gi, "$1");
    result = result.replace(/Ủng hộ nhóm dịch bằng cách đọc tại khotruyenchu[\s\S]*?(<br|$)/gi, "$1");
    result = result.replace(/Đọc truyện chữ mỗi ngày tại khotruyenchu[\s\S]*?(<br|$)/gi, "$1");
    result = result.replace(/Web copy vui lòng để lại nguồn khotruyenchu[\s\S]*?(<br|$)/gi, "$1");
    result = result.replace(/Khotruyenchu[\s\S]*?là web chính chủ của bản dịch này/gi, "");
    return result;
}
