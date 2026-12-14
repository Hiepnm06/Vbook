// home.js (comic)
// Thay URL danh sach neu site khong dung trang chu.
// Neu URL co phan trang theo path, them {{page}} vao URL.
function execute() {
    return Response.success([
        { title: "Danh sach", input: BASE_URL + "/", script: "gen.js" }
    ]);
}
