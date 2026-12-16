load("config.js");

function execute(url) {
    var browser = Engine.newBrowser();
    try {
        browser.setUserAgent(UserAgent.android());
        browser.launch(url, 20000);

        var raw = browser.callJs(
            "window.hls && window.hls.url ? window.hls.url : ''",
            5000
        );
        var stream = Html.parse(String(raw)).select("body").text() + "";

        if (!stream || stream.indexOf(".m3u8") < 0) {
            return Response.error("Không tìm thấy luồng HLS trên player");
        }

        return Response.success({
            data: stream,
            type: "native",
            headers: { "Referer": url },
            host: SITE_ORIGIN
        });
    } catch (e) {
        return Response.error("Không lấy được luồng video: " + e);
    } finally {
        browser.close();
    }
}
