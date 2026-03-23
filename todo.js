let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function show(){
  let list = document.getElementById("list");
  list.innerHTML = "";

  tasks.forEach((t,i)=>{
    list.innerHTML += `<li>${t} <button onclick="del(${i})">X</button></li>`;
  });
  updateProgress();
}

function addTask(){
  let input = document.getElementById("taskInput");
  tasks.push(input.value);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  input.value = "";
  show();
}

function del(i){
  tasks.splice(i,1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  show();
}
function updateProgress(){
  let done = tasks.length;
  let percent = Math.min((done / 10) * 100, 100);
  document.getElementById("bar").style.width = percent + "%";
}

show();