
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
            if (!course){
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

        editStudent(idx){
            document.querySelector("#name").value = this.classRoom[idx].name;
            document.querySelector("#email").value = this.classRoom[idx].email;
            document.querySelector("#grid").value = this.classRoom[idx].grid;

            const courseName = this.classRoom[idx].course;
            const courseId = Object.keys(courses).find(key => courses[key] === courseName);

            document.querySelector("#course").value = courseId;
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
                        <td><b>${idx+1}</b></td>
                        <td><b>#${student.grid}</b></td>
                        <td>${student.name}</td>
                        <td>${student.email}</td>
                        <td>
                            <div class="d-flex justify-content-center align-items-center w-100 h-100" >
                                <span class="capsule capsule-${(student.course).toLowerCase() === 'ai/ml' ? 'ai' : (student.course).toLowerCase() === 'fsd' ? 'fsd' : 'ui'}">${student.course}</span>
                            </div>
                        </td>
                        <td>
                            <div class="d-flex gap-1 flex-wrap">
                                <button class="deleteBtn btn btn-danger" data-id=${idx} data-grid=${student.grid} type="button">
                                    <i class="ri-delete-bin-6-line"></i>
                                </button>
                                <button class="editBtn btn btn-primary" data-id=${idx} data-grid=${student.grid} type="button">
                                    <i class="ri-edit-2-line"></i>
                                </button>
                            </div>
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
                        checkEmpty();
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


    document.addEventListener("click", (e) => {

        // Needed to do this because on clicking icon even was not firing up
        const deleteBtn = e.target.closest(".deleteBtn");
        const editBtn   = e.target.closest(".editBtn");

        if (deleteBtn) {
            manager.deleteStudent(deleteBtn.dataset.id);
        } else if (e.target.id === "add") {
            manager.addStudent(e);
            checkEmpty();
        } else if (editBtn) {
            manager.editStudent(editBtn.dataset.id);
        }
    });


   function checkEmpty(){
    if(document.querySelector("#total").innerText === '0'){
        document.querySelector(".emptyMsg").classList.remove("hidden");
    } else {
        document.querySelector(".emptyMsg").classList.add("hidden");
    }
   }
})