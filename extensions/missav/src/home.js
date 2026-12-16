load("config.js");

function execute() {
    return Response.success([
        { title: "Mới cập nhật", input: BASE_URL + "/new?page={{page}}", script: "gen.js" },
        { title: "Bản phát hành mới", input: BASE_URL + "/release?page={{page}}", script: "gen.js" },
        { title: "Không kiểm duyệt", input: BASE_URL + "/uncensored-leak?page={{page}}", script: "gen.js" },
        { title: "Xem nhiều hôm nay", input: BASE_URL + "/today-hot?page={{page}}", script: "gen.js" }
    ]);
}
