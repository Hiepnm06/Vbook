function execute() {
    return Response.success([
        {
            title: "Mới cập nhật",
            input: BASE_URL + "/?page={{page}}",
            script: "gen.js"
        }
    ]);
}