load("config.js");

function execute() {
    return Response.success([
        {
            title: "Mới cập nhật",
            input: BASE_URL + "/?page={{page}}",
            script: "gen.js"
        },
        {
            title: "Hot",
            input: BASE_URL + "/dang-phat-hanh/?page={{page}}",
            script: "gen.js"
        }
    ]);
}