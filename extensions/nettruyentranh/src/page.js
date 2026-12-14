load("config.js");

function execute(url) {
    url = (url || "") + "";
    if (url.indexOf("http://") !== 0 && url.indexOf("https://") !== 0) {
        if (url.charAt(0) === "/") url = BASE_URL + url;
        else url = BASE_URL + "/" + url;
    }
    return Response.success([url]);
}