const tmblTambah = document.getElementById("tmblTambah");
const inputTodo = document.getElementById("inputTodo");
const inputTanggal = document.getElementById("inputTanggal");
const daftarTodo = document.getElementById("daftarTodo");
const hapusSemua = document.getElementById("hapusSemua");
const filter = document.getElementById("filter");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function simpanData(){
    localStorage.setItem("todos", JSON.stringify(todos));
}

function render(){
    daftarTodo.innerHTML="";


let todosTerfilter = todos.filter(todo => {
    if(filter.value === "sudah") return todo.completed === true;
    if(filter.value === "tertunda") return todo.completed === false;
    return true;
});

if(todosTerfilter.lenght === 0){
    daftarTodo.innerHTML = <tr><td colspan="4">Tidak ada tugas ditemukan</td></tr>
    return;
}

todosTerfilter.forEach((todo, index) => {
    daftarTodo.innerHTML +=
    <tr>
        <td>${todo.text}</td>
        <td>${todo.date || "-"}</td>
        <td class="${todo.completed ? 'status-done' : 'status-pending'}">
        ${todo.completed ? "Done" : "Pending"}
      </td>
    </tr>
    ;
});
}

tmblTambah.addEventListener("click", () =>{
    if(!inputTodo.value.trim()) return alert("Isi dulu tugasnya yh 😆");

    todos.push({
        text: inputTodo.value,
        date: inputTanggal.value,
        completed: false
    });

    inputTodo.value = "";
    inputTanggal.value = "";

    simpanData();
    render();
})

function beralih(index){
    todos[index].completed = !todos[index].completed;
    simpanData();
    render();
}

function hapusTugas(index){
    todos.splice(index,1);
    simpanData();
    render();
}

hapusSemua.addEventListener("click", ()=> {
    if(confirm("Mau hapus semua? 😳")){
        todos = [];
        simpanData();
        render();
    }
});

filter.addEventListener("change",render);

render();