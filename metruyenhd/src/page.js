function execute(url) {
    if (!url) return Response.error("Missing detail URL");
    return Response.success([String(url)]);
}