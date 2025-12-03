
document.addEventListener('DOMContentLoaded', function(){

    // constant variables
    const addBtn = document.querySelector("#add");
    

    // mapping courses index with names
    const courses = {
        1 : "FSD",
        2 : "UI/UX",
        3 : "AI/ML"
    }
    tbody = document.querySelector("#tbody");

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
            this.classRoom = [];
        }

        

        addStudent(e){
            e.preventDefault();
            const name = document.querySelector("#name").value;
            const email = document.querySelector("#email").value;
            const grid = document.querySelector("#grid").value;
            const course = courses[document.querySelector("#course").value];

            const student = new Student(name, email, grid, course);
            
            this.classRoom.push(student);

            this.renderStudents();
        }

        renderStudents(){
            let tbody = document.querySelector("#tbody");
            tbody.innerHTML = '';
            
            this.classRoom.forEach((student, idx)=>{
                console.log(tbody);
                tbody.innerHTML += `
                    <tr>
                        <td>${idx+1}</td>
                        <td>${student.name}</td>
                        <td>${student.email}</td>
                        <td>${student.grid}</td>
                        <td>${student.course}</td>
                        <td>
                            <button class="deleteBtn btn btn-danger" data-id=${idx} type="button">Delete</button>
                        </td>
                    </tr>
                `
            })

            document.querySelector("#total").textContent = this.classRoom.length;
        }
    }

   
   const manager = new StudentManager();

   addBtn.addEventListener("click", (e)=>{
        manager.addStudent(e);
   })
})