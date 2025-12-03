
document.addEventListener('DOMContentLoaded', function(){

    // constant variables
    const addBtn = document.querySelector("#add");
    

    // mapping courses index with names
    const courses = {
        1 : "FSD",
        2 : "UI/UX",
        3 : "AI/ML"
    }
    const tbody = document.querySelector("#tbody");

    class Student{
        constructor(name, email, grid, course){
            this.name = name;
            this.email = email;
            this.grid = grid;
            this.course = course;
        }
    } 

    class StudentManager{
        constructor(){
            this.getFromLocalStorage();
            if (this.classRoom == null){
                this.classRoom = [
                    {
                        name: "Alice Johnson",
                        email: "alice.johnson@example.com",
                        grid: "1234",
                        course: "FSD"
                    },
                    {
                        name: "Brian Smith",
                        email: "brian.smith@example.com",
                        grid: "5678",
                        course: "AI/ML"
                    },
                    {
                        name: "Catherine Lee",
                        email: "catherine.lee@example.com",
                        grid: "9101",
                        course: "UI/UX"
                    },
                    {
                        name: "David Morales",
                        email: "david.morales@example.com",
                        grid: "1122",
                        course: "FSD"
                    },
                    {
                        name: "Emily Turner",
                        email: "emily.turner@example.com",
                        grid: "3344",
                        course: "AI/ML"
                    },
                    {
                        name: "Franklin Cooper",
                        email: "franklin.cooper@example.com",
                        grid: "5566",
                        course: "UI/UX"
                    },
                    {
                        name: "Grace Walker",
                        email: "grace.walker@example.com",
                        grid: "7788",
                        course: "FSD"
                    }
                ];
            }
        }

        addStudent(e){
            e.preventDefault();
            let updating = false;

            const name = document.querySelector("#name").value;
            const email = document.querySelector("#email").value;
            const grid = document.querySelector("#grid").value;
            const course = courses[document.querySelector("#course").value];

            this.classRoom.forEach((student, idx)=>{
                if(student.grid == grid){
                    this.updateStudent(idx);
                    updating = true;
                    return;
                }
            })
            if(!updating){
                const student = new Student(name, email, grid, course);
                
                this.classRoom.push(student);
                
                this.renderStudents();
            }
        }

        updateStudent(idx){
            const name = document.querySelector("#name").value;
            const email = document.querySelector("#email").value;
            const grid = document.querySelector("#grid").value;
            const course = courses[document.querySelector("#course").value];   

            const student = new Student(name, email, grid, course);

            this.classRoom[idx] = student;
            this.renderStudents();

        }

        renderStudents(){
            let tbody = document.querySelector("#tbody");
            tbody.innerHTML = '';
            
            this.classRoom.forEach((student, idx)=>{
                tbody.innerHTML += `
                    <tr>
                        <td>${idx+1}</td>
                        <td>${student.name}</td>
                        <td>${student.email}</td>
                        <td>${student.grid}</td>
                        <td>${student.course}</td>
                        <td>
                            <button class="deleteBtn btn btn-danger" data-id=${idx} data-grid=${student.grid} type="button">Delete</button>
                        </td>
                    </tr>
                `
            })

            document.querySelector("#total").textContent = this.classRoom.length;
            this.saveToLocalStorage();
        }

        deleteStudent(idx){
            this.classRoom.splice(idx, 1);
            this.renderStudents();
        }

        saveToLocalStorage(){
            localStorage.setItem("classroom", JSON.stringify(this.classRoom));
        }
        getFromLocalStorage(){
            this.classRoom = JSON.parse(localStorage.getItem("classroom"));
        }
    }

   
   const manager = new StudentManager();
    
   // this will render students at least once just in case I have data already available.    
   manager.renderStudents();
   checkEmpty();

   document.addEventListener('click', (e)=>{
    if (e.target.classList.contains("deleteBtn")){
        manager.deleteStudent(e.target.dataset.id);
        checkEmpty();
    } else if (e.target.id == "add"){
        manager.addStudent(e);
        checkEmpty();
    }
   })

   function checkEmpty(){
    if(document.querySelector("#total").innerText === '0'){
        console.log("test");
        document.querySelector(".emptyMsg").classList.remove("hidden");
    } else {
        console.log(document.querySelector("#total").innerText);
        document.querySelector(".emptyMsg").classList.add("hidden");
    }
   }
})