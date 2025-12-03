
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

            // validations
            const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

            if(name.trim() === ''){
                Swal.fire({
                    title: "Please enter a valid name!",
                    icon: "error",
                });
                return;
            }
            if(!emailRegex.test(email)){
                Swal.fire({
                    title: "Please enter a valid email!",
                    icon: "error",
                });
                return;
            }
            if (grid < 1000){
                Swal.fire({
                    title: "Gr.Id must be at least 1000!",
                    icon: "error",
                });
                return;
            }
            if (course == undefined){
                Swal.fire({
                    title: "Please choose a course!",
                    icon: "error",
                });
                return;
            }

            // updating if grid exists
            this.classRoom.some((student, idx)=>{
                if(student.grid == grid){
                    this.updateStudent(idx, student.grid);
                    updating = true;
                    return true;
                }
            })
            if(!updating){
                const student = new Student(name, email, grid, course);
                
                this.classRoom.push(student);
                
                this.renderStudents();

                Swal.fire({
                    title: "New student added!",
                    icon: "success",
                });

                this.reset();
            }
        }

        updateStudent(idx, grid){

            Swal.fire({
                title: "Are you sure?",
                text: `This will update Student data with Gr.ID: ${grid}`,
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes, update it!"
            }).then((result) => {
                if (result.isConfirmed) {
                    const name = document.querySelector("#name").value;
                    const email = document.querySelector("#email").value;
                    const grid = document.querySelector("#grid").value;
                    const course = courses[document.querySelector("#course").value];   
                    
                    const student = new Student(name, email, grid, course);
                    
                    this.classRoom[idx] = student;
                    this.renderStudents();
                    Swal.fire({
                        title: `Updated Gr.Id ${grid}!`,
                        text: "Student data is updated.",
                        icon: "success"
                    });
                    this.reset();
                }
            });


        }

        reset(){
            document.querySelector("#name").value = '';
            document.querySelector("#email").value = '';
            document.querySelector("#grid").value = '';
            document.querySelector("#course").value = '';
        }

        renderStudents(){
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
              Swal.fire({
                title: "Are you sure?",
                text: `This will delete Student (${this.classRoom[idx].name}'s) data`,
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes, delete it!"
                }).then((result) => {
                    if (result.isConfirmed) {
                        this.classRoom.splice(idx, 1);
                        this.renderStudents();
                        Swal.fire({
                            title: `Student entry has been removed`,
                            icon: "success"
                        });
                    }
                });
        }

        saveToLocalStorage(){
            localStorage.setItem("classroom", JSON.stringify(this.classRoom));
        }
        getFromLocalStorage(){
            try{
                this.classRoom = JSON.parse(localStorage.getItem("classroom"));
            } catch {
                this.classRoom = [];
            }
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
        document.querySelector(".emptyMsg").classList.remove("hidden");
    } else {
        document.querySelector(".emptyMsg").classList.add("hidden");
    }
   }
})