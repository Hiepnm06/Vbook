load("config.js");

function execute(url) {
    url = (url || "") + "";
    if (url.indexOf("http://") !== 0 && url.indexOf("https://") !== 0) {
        url = url.charAt(0) === "/" ? BASE_URL + url : BASE_URL + "/" + url;
    }
    if (url.slice(-1) === "/") url = url.slice(0, -1);
    return Response.success([url]);
}