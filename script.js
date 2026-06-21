const clearBtn =
document.getElementById("clearBtn");
let totalHours = 0;
let completedTasks = 0;
let streak=
localStorage.getItem("streak") || 0;
document.getElementById("streak").textContent=
streak +" Days";
let taskCount = 0;
let completedCount = 0;
let tasks=[];
console.log("taskCount");
console.log("Button clicked");
const addBtn =
document.getElementById("addBtn");
const taskList =
document.getElementById("taskList");
const darkModeBtn =
document.getElementById("darkModeBtn");
darkModeBtn.addEventListener("click",function(){

document.body.classList.toggle("dark");
})

addBtn.addEventListener("click", addTask);

function addTask() {
    let topic = document.getElementById("topic").value;
    let subject = document.getElementById("subject").value;
  let hours = document.getElementById("hours").value;

  let task ={
    subject: subject,
    topic: topic,
    hours: hours
  };
  tasks.push(task);
  localStorage.setItem("tasks",JSON.stringify(tasks));
  console.log("Saved!");

  if (subject === "" || topic === "" || hours === "") {
    alert("Please fill all fields!");
    return;
  }
  
  taskList.innerHTML += `
  <div class="task">
    <h3> ${subject}</h3>
    <p> ${topic}</p>
    <p>${hours} Hours</p>

   <button onclick="completeTask(this)">
    Complete
  </button>

  <button onclick="deleteTask(this)">
    Delete
  </button>
  </div>
  `;
  totalHours +=Number(hours);

  document.getElementById("totalHours").
  textContent =
  totalHours +"Hrs";
  taskCount++;
  document.getElementById("taskCount").textContent=
  taskCount;
  streak++;
  localStorage.setItem("streak",streak);
  document.getElementById("streak").textContent=
  streak +"Days";
  document.getElementById("subject").value ="";
  document.getElementById("topic").value ="";
  document.getElementById("hours").value ="";
}
function deleteTask(button){
  let task = button.parentElement;
  let hourText =
task.querySelector("p:nth-of-type(2)").textContent
  let hours = parseInt(hourText);
  totalHours -= hours;

document.getElementById("totalHours").textContent =
  totalHours + "Hrs";
  
   
}

function completeTask(button){
  console.log("Complete bitton clicled ");
    let task = button.parentElement;
    task.style.backgroundColor=
    "#d1fae5";
    completedTasks ++;
    completedCount++;
    document.getElementById("completedCount").textContent=
    completedCount;
    let totalTasks =
    document.querySelectorAll(".task").length;

    let progress =(completedTasks / totalTasks)* 100;
    console.log(progress);
    console.log(document.getElementById("progressFill"));
    document.getElementById("progressFill").style.width=
      progress +"%";
}
let savedTasks=JSON.parse(localStorage.getItem("tasks")) || [];
savedTasks.forEach(function(task){
    taskList.innerHTML += `
    <div class="task">
      <h3>${task.subject}</h3>
      <p>${task.topic}</p>
      <p>${task.hours}</p>
      <button onclick="deleteTask(this)"
        Delete
        </button>
      </div>
      `;
});
document.getElementById("searchInput")
.addEventListener("keyup",function(){

  let search =
  this.value.toLowerCase();

  let tasks =
  document.querySelectorAll(".task");
  tasks.forEach(function(tasks){

    let text =
    task.textContent.toLowerCase();

    if(text.includes(search)){
      task.style.display ="block";
    }
    else{
      task.style.display = "none";
    }
  });
});
const searchInput =
document.getElementById("searchInput");
searchInput.addEventListener("input",function(){
  let searchText =
  searchInput.value.toLowerCase();
  let tasks=
  document.querySelectorAll(".task");
  tasks.forEach(function(task){
    let text =
    task.textContent.toLowerCase();
    if(text.includes(searchText)){
      task.style.display = "block";
    }
    else{
      task.style.display ="none";
    }
  });
});
clearBtn.addEventListener("click",clearAllTasks);
function clearAllTasks(){
  taskList.innerHTML="";
  localStorage.removeItem("tasks");
  document.getElementById("taskCount").textContent = 0;
  document.getElementById("completedCount").textContent = 0;
  document.getElementById("totalHours").textContent = "0 Hrs";
    completedTasks = 0;
    totalHours = 0;
  document.getElementById("progressFill").style.width ="0%";

}