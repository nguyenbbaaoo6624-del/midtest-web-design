//dữ liệu lưu trong localstorage
//task : mảng task
//streak : số ngày liên tiếp làm task
//flames : ngọn lửa duy trì streak

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let streak = parseInt(localStorage.getItem("streak"))   || 0;
let flames = parseInt(localStorage.getItem("flames"))   || 0;
let lastDate = localStorage.getItem("lastDate")         || "";

//lưu vào localstorage
function saveData() {
    localStorage.setItem("tasks",   JSON.stringify(tasks));
    localStorage.setItem("streak",  streak);
    localStorage.setItem("flames",  flames);
    localStorage.setItem("lastDate", lastDate);
}

//render streak bar
function renderStreak() {
    const bar = document.querySelector(".streak-bar");
    bar.innerHTML = "";

    //tính 5 số hiển thị trên ô
    //nếu streak < 5 thì hiện 1,2,3,4,5
    //nếu streak >= 5 thì hiện (streak-4),(streak-3),...,streak
    let startNum = streak >= 5 ? streak - 4 : 1;

    for (let i = 0; i < 5; i++) {
        let slotNum = startNum + i;
        let hasFlame = i < flames;  //có lửa nếu vị trí < số lửa hiện tại

        let slot = document.createElement("div");
        slot.classList.add("streak-slot");
        if (hasFlame) slot.classList.add("has-flame");

        slot.innerHTML = `
            <span class="slot-num">${String(slotNum).padStart(2,"0")}</span>
            <div class="slot-circle">${hasFlame ? '<img src="picture/fire.jpg" alt="flame" class="flame-img" />' : ""}</div>
        `;
        bar.appendChild(slot);
    }
}

//kiểm tra task đã done chưa 
function checkAllDone() {
    if (tasks.length === 0) return;  //không có task thì không tính

    let allDone = tasks.every(t => t.done);  //every = tất cả đều true

    if (allDone) {
        let today = new Date().toDateString();  //lấy ngày hôm nay dạng string

        if (lastDate !== today) {
            //hôm nay chưa được tính → tăng lửa
            flames = Math.min(flames + 1, 5);  // tối đa 5 lửa

            if (flames === 5) {
                //đủ 5 lửa → tăng streak
                streak++;
            }

            lastDate = today;
            saveData();
            renderStreak();
        }
    }
}

//kiểm tra bỏ ngày làm task thì mất lửa
function checkMissedDay() {
    if (lastDate === "") return;  //chưa có lịch sử thì bỏ qua

    let last    = new Date(lastDate);
    let today   = new Date();
    let diffDay = Math.floor((today - last) / (1000 * 60 * 60 * 24));

    if (diffDay >= 2) {
        //bỏ ít nhất 1 ngày → trừ lửa tương ứng
        flames = Math.max(flames - (diffDay - 1), 0);

        if (flames === 0) {
            //hết lửa → reset streak
            streak = 0;
        }

        saveData();
    }
}

//render danh sách task
function renderTasks() {
    const list = document.getElementById("todolist");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let row = document.createElement("div");
        row.classList.add("todo-row");
        if (task.done) row.classList.add("done");

        row.innerHTML = `
            <span class="todo-num">${String(index + 1).padStart(2,"0")}</span>
            <input type="text" class="todo-input" value="${task.text}"
                onchange="editTask(${index}, this.value)" />
            <button class="todo-action-btn toggle-btn"
                onclick="toggleTask(${index})">●</button>
            <button class="todo-action-btn del-btn"
                onclick="deleteTask(${index})">−</button>
        `;
        list.appendChild(row);
    });

    checkAllDone();
}

//thêm task
document.getElementById("addBtn").onclick = function() {
    let input = document.getElementById("newtask");
    let text  = input.value.trim();

    if (text === "") {
        alert("Vui lòng nhập việc cần làm!");
        return;
    }

    tasks.push({ id: Date.now(), text: text, done: false });
    input.value = "";
    saveData();
    renderTasks();
};

//xoá hết task
document.getElementById("clearBtn").onclick = function() {
    if (tasks.length === 0) return;
    if (confirm("Bạn có chắc muốn xóa hết task không ?")) {
        tasks = [];
        saveData();
        renderTasks();
    }
};

//chỉnh task
function editTask(index, newText) {
    tasks[index].text = newText;
    saveData();
}

//toggle hoàn thành 
function toggleTask(index) {
    tasks[index].done = !tasks[index].done;
    saveData();
    renderTasks();
}

//xoá đi 1 task
function deleteTask(index) {
    tasks.splice(index, 1);  //xóa 1 phần tử tại vị trí index
    saveData();
    renderTasks();
}

//khởi động
checkMissedDay();   //kiểm tra có bỏ ngày không khi mở app
renderStreak();     //vẽ streak bar
renderTasks();      //vẽ danh sách task