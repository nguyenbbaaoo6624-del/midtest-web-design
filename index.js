// lấy tất cả nút tab và nội dung
const tabBtns = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
        // xóa active khỏi nút và panel
        tabBtns.forEach((b) => b.classList.remove("active-tab"));
        tabPanels.forEach((p) => p.classList.remove("active-panel"));

        // thêm active vào nút đc click
        e.target.classList.add("active-tab");

        // lấy id panel tương ứng tab
        const tabId = e.target.dataset.tab;
        document.getElementById(tabId).classList.add("active-panel");
    });
});