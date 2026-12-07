let students=[];
function addStudent(){
    let name=document.getElementById("studentName").value;
    let reg=document.getElementById("registerNo").value;
    if(name==""||reg==""){
        alert("Enter student name and register number");
        return;
    }
    students.push({name:name,registerNo:reg,present:0,absent:0});
    document.getElementById("studentName").value="";
    document.getElementById("registerNo").value="";
    displayStudents();
}
function markPresent(i){
    students[i].present++;
    displayStudents();
}
function markAbsent(i){
    students[i].absent++;
    displayStudents();
}
function deleteStudent(i){
    students.splice(i,1);
    displayStudents();
}
function displayStudents(){
    let table=document.getElementById("studentTable");
    table.innerHTML="";
    students.forEach(function(s,i){
        let total=s.present+s.absent;
        let percent=total?((s.present/total)*100).toFixed(2):0;
        table.innerHTML+=`
        <tr>
        <td>${i+1}</td>
        <td>${s.name}</td>
        <td>${s.registerNo}</td>
        <td>${s.present}</td>
        <td>${s.absent}</td>
        <td>${total}</td>
        <td>${percent}%</td>
        <td>
        <button onclick="markPresent(${i})">Present</button>
        <button onclick="markAbsent(${i})">Absent</button>
        <button onclick="deleteStudent(${i})">Delete</button>
        </td>
        </tr>`;
    });
}
function generateReport(){
    if(students.length==0){
        document.getElementById("report").innerHTML="No student records available.";
        return;
    }
    let present=0,absent=0;
    students.forEach(s=>{
        present+=s.present;
        absent+=s.absent;
    });
    let total=present+absent;
    let percent=total?((present/total)*100).toFixed(2):0;
    document.getElementById("report").innerHTML=`
    Total Students: ${students.length}<br>
    Total Present: ${present}<br>
    Total Absent: ${absent}<br>
    Overall Attendance: ${percent}%`;
}
