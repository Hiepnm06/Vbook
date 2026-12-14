load("config.js");

function execute() {
    return Response.success([
        {
            title: "Mới cập nhật",
            input: BASE_URL + "/danh-sach/truyen-moi-cap-nhat?page={{page}}",
            script: "gen.js"
        },
        {
            title: "Hot nhất",
            input: BASE_URL + "/danh-sach/truyen-hot?page={{page}}",
            script: "gen.js"
        },
        {
            title: "Xem nhiều",
            input: BASE_URL + "/danh-sach/xem-nhieu?page={{page}}",
            script: "gen.js"
        },
        {
            title: "Trọn bộ",
            input: BASE_URL + "/danh-sach/tron-bo?page={{page}}",
            script: "gen.js"
        }
    ]);
}