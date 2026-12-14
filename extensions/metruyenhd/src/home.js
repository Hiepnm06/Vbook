load("config.js");

function execute() {
    return Response.success([
        { title: "Mới cập nhật", input: BASE_URL + "/tim-truyen/", script: "gen.js" },
        { title: "Truyện mới", input: BASE_URL + "/tim-truyen/?sapxep=date", script: "gen.js" },
        { title: "Truyện hot", input: BASE_URL + "/hot/", script: "gen.js" },
        { title: "Hoàn thành", input: BASE_URL + "/tinh-trang/hoan-thanh/", script: "gen.js" }
    ]);
}