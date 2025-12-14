class ToDoApp{

  constructor(){

    this.todos=JSON.parse(localStorage.getItem('todos')) || [];
    this.initializeContents()
    this.bindEvents()
    this.render()
    this.calculateTasks()
    this.btnAll.classList.add("active")
    this.filterEvent()

  }

  initializeContents() {
    this.inputs =document.querySelectorAll(".inputSect input");
    this.submitBtn=document.querySelector(".submit-btn");
    this.ul=document.querySelector("ul")
    this.allFilterBtns=document.querySelectorAll("nav button")
    this.filterMother=document.querySelector("nav")
    this.deleteCompleted=document.querySelector(".delete-completed")
    this.frmTasks=document.querySelector(".frmTasks")
    this.clearAllbtn=document.querySelector(".clearAll")
    this.deleteBtns=document.querySelectorAll(".deletebtn")
    this.updateBtns=document.querySelectorAll(".updatebtn")
    this.editingID=null;
    this.allTasks=document.querySelector(".all-Tasks")
    this.completedTasks=document.querySelector(".completed-tasks")
    this.RemainingTasks=document.querySelector(".remaining-tasks")
    this.currentfilter="all";
    this.btnAll=document.querySelector(".btnAll")
    this.btnRemaining=document.querySelector(".btnRemaining")
    this.btnCompleted=document.querySelector(".btnCompleted")
    this.filteredItems=[]

  }

  calculateTasks(){
    let allTasks=this.getItems()
    let completedTasks=allTasks.filter(task=>task.completed)

    this.allTasks.innerHTML=allTasks.length
    this.completedTasks.innerHTML=completedTasks.length
    this.RemainingTasks.innerHTML=this.allTasks.innerHTML-this.completedTasks.innerHTML 
     
    // for delete completed button
    if(this.completedTasks.textContent>0){
       if(this.deleteCompleted.classList.contains("disabled")){
        this.deleteCompleted.classList.remove("disabled")
       }
       this.deleteCompleted.classList.add("enabled")
       this.deleteCompleted.disabled=false
    }else{
       if(this.deleteCompleted.classList.contains("enabled")){
        this.deleteCompleted.classList.remove("enabled")
       }
      this.deleteCompleted.classList.add("disabled")
      this.deleteCompleted.disabled=true
    }

    //for clear all button
        if(this.allTasks.textContent>0){
       if(this.clearAllbtn.classList.contains("disabled")){
        this.clearAllbtn.classList.remove("disabled")
       }
       this.clearAllbtn.classList.add("enabled")
       this.clearAllbtn.disabled=false
    }else{
       if(this.clearAllbtn.classList.contains("enabled")){
        this.clearAllbtn.classList.remove("enabled")
       }
      this.clearAllbtn.classList.add("disabled")
      this.clearAllbtn.disabled=true
    }
  }

  bindEvents(){
    this.frmTasks.addEventListener("submit",(e)=>{
      e.preventDefault()
    })

    this.submitBtn.addEventListener("click",()=>this.addTodo())
    
    this.filterMother.addEventListener("click",(e)=>{
      if(e.target.closest(".btnCompleted")){

        this.allFilterBtns.forEach(btn=>{btn.classList.remove("active")})
        e.target.closest(".btnCompleted").classList.add("active")
        this.currentfilter="completed-tasks"

      }else if(e.target.closest(".btnRemaining")){

        this.currentfilter="remaining-tasks"

      }else{
        this.allFilterBtns.forEach(btn=>{btn.classList.remove("active")})
        e.target.closest(".btnAll").classList.add("active")
        this.currentfilter="all"
      }

     this.filterEvent()
    })
    

    
    this.ul.addEventListener("click",(e)=>{
      let id=e.target.closest("li").dataset.id
      if(e.target.closest(".deletebtn")) {
        
        this.deleteTodo(id)
      }
        else if(e.target.closest(".updatebtn")){
          this.updateTodo(id)
        }
    })

    this.ul.addEventListener("change",(e)=>{
      if(e.target.closest("input[type='checkbox']")){
       let id=e.target.closest("li").dataset.id
       this.indicateCompleted(id)
       
       
      }
    })
   
    this.deleteCompleted.addEventListener("click",()=>this.delCompleted())

    this.clearAllbtn.addEventListener("click",()=>this.clearAll())
  }
  
    removeAtrrib(){
      this.inputs.forEach(input=>{
        input.classList.remove("hasInput")
      })
    }

  filterEvent(){
        this.filteredItems=this.filterItems()
        this.ul.innerHTML=""
        if(this.filteredItems.length==0 && this.currentfilter=="all"){
          this.ul.style.justifyContent="center"
          this.ul.style.alignItems="center"
          this.ul.innerHTML=`
                    <div class="no-tasks">
                     <i class="fas fa-clipboard-list"></i>
                     <p>No tasks yet</p>
                    </div>
          `
        }else if(this.filteredItems.length==0 && this.currentfilter=="completed-tasks"){
              this.ul.style.justifyContent="center"
              this.ul.style.alignItems="center"
              this.ul.innerHTML=`
                <div class="no-completed">
                  <i class="fas fa-clipboard-list"></i>
                  <p>All tasks Completed. Job well done </p>
                </div>
              `
        }else if(this.filteredItems.length==0 && this.currentfilter=="remaining-tasks"){
            this.ul.style.justifyContent="center"
            this.ul.style.alignItems="center"
            this.ul.innerHTML=`
                <div class="remaining">
                    <i class="fas fa-clipboard-list"></i>
                    <p>No remaining tasks. All tasks Done</p>
                </div>
            `
        }else{
              this.ul.style.justifyContent="normal"
              this.ul.style.alignItems="normal"
              for(let i=0;i<this.filteredItems.length;i++){
               this.ul.innerHTML+=`
                  <li data-id="${this.filteredItems[i].id}">
                    <input type="checkbox" ${this.filteredItems[i].completed? "checked":""}>
                     <div class="task">
                        <p class="objective" >${this.filteredItems[i]['objective']}</p>
                        <p class="goal" >${this.filteredItems[i]['task']}</p>
                     </div>
                     <div class="btns"> 
                      <button  class="updatebtn" type="button"><i class="fa-solid fa-pen-to-square "></i></button>
                      <button  class="deletebtn" type="button"><i class="fa-solid fa-trash "></i></button>
                     </div>
                </li>
      `}
        }

  }

  indicateCompleted(id){
    this.todos=this.getItems()
    let index=this.todos.findIndex(task=>task.id==Number(id))
    this.todos[index].completed=!this.todos[index].completed
    console.log(this.todos)
    this.saveTodo()
    this.render() 
    this.calculateTasks()
    this.filterEvent()
    

    
  }

  getItems(){
   return JSON.parse(localStorage.getItem("todos"))||[]
  }
  

  updateTodo(id){
  this.todos=this.getItems()
  let task=this.todos.find(task=>task.id==Number(id))
  this.inputs[0].value=task["objective"].trim()
  this.inputs[1].value=task["task"].trim()
  this.inputs[0].focus()
  this.inputs[0].classList.add("hasInput")
  this.inputs[1].classList.add("hasInput")
  this.submitBtn.innerHTML="<i class='fas fa-save'></i> Edit"
  this.submitBtn.classList.add("editing")
  this.editingID=Number(id)
  }

  delCompleted(){
  let tasks=this.getItems()
  this.todos=tasks.filter(task=>!task.completed)
  this.saveTodo()
  this.render()
  this.filterEvent()
  }//delete completed tasks

  getId(){
    this.todos=JSON.parse(localStorage.getItem('todos')) || []
    return this.todos.length + 1
  }

  addTodo(){
    let form =new FormData(document.querySelector("form"))
    if(this.editingID!==null){
      this.todos=this.getItems()
      let task=this.todos.find(task=>task.id==this.editingID)
      if(task){
        task.task=form.get("goal")
        task.objective=form.get("objective")
      }
      this.editingID=null
      this.inputs.forEach(input=>{
        input.innerHTML=""
        this.submitBtn.innerHTML="+"
        this.submitBtn.classList.remove("editing")
      })

      
    }else{
      if(form.get("objective").trim()==""){
      }else{
        let task={
        "id":this.getId(),
        "task":form.get("goal"),
        "objective": form.get("objective"),
        "completed":false
      }

      this.todos.unshift(task)
    }
    }
      this.inputs.forEach(input=>{
        input.value=""
      })
      this.removeAtrrib()
      this.saveTodo()
      this.render()
      this.filterEvent()

  }

  saveTodo(){
   localStorage.setItem('todos',JSON.stringify(this.todos))
   this.calculateTasks()
  }

  clearAll(){
   localStorage.clear()
   this.render()
   this.calculateTasks()
   this.filterEvent()
  }

  

  render(){
    this.todos=this.getItems()
    this.ul.innerHTML=""
    if(this.todos.length>0){
      for(let i=0;i<this.todos.length;i++){
        this.ul.innerHTML+=`
                  <li data-id="${this.todos[i].id}">
                    <input type="checkbox" ${this.todos[i].completed? "checked":""}>
                     <div class="task">
                        <p class="objective" >${this.todos[i]['objective']}</p>
                        <p class="goal" >${this.todos[i]['task']}</p>
                     </div>
                     <div class="btns"> 
                      <button  class="updatebtn" type="button"><i class="fa-solid fa-pen-to-square "></i></button>
                      <button  class="deletebtn" type="button"><i class="fa-solid fa-trash "></i></button>
                     </div>
                </li>
        `
      }    
      this.filterEvent() 
    }else{
      this.filterEvent()
    }
    
  }
  deleteTodo(id){
    this.todos=JSON.parse(localStorage.getItem('todos'))||[]
    console.log(this.todos)
    this.todos=this.todos.filter(task=> task.id !==Number(id))
    console.log(this.todos)
    this.saveTodo()
    this.render()
    this.calculateTasks()
    this.filterEvent()
  }


  filterItems(){
    this.todos=this.getItems()
  switch(this.currentfilter){
    case "completed-tasks":
        this.allFilterBtns.forEach(btn=>{btn.classList.remove("active")})
        this.btnCompleted.classList.add("active")
      return this.todos.filter(task=>task.completed)
    break;

    case "remaining-tasks":
        this.allFilterBtns.forEach(btn=>{btn.classList.remove("active")})
        this.btnRemaining.classList.add("active")
      return this.todos.filter(task=>!task.completed)
    break;

    default:
        this.allFilterBtns.forEach(btn=>{btn.classList.remove("active")})
        this.btnAll.classList.add("active")
      return this.todos
  }
  }

}

document.addEventListener("DOMContentLoaded",()=>{
  new ToDoApp(); 


   let updatebtns=document.querySelectorAll("input[type='checkbox']:checked + .task + .btns .updatebtn") || []
   
   //update buttons won't be clickable if checkebox is checked
   updatebtns.forEach(updatebtn=>{
    updatebtn.disabled=true
   })

   //making all update buttons clickable
   let updatebtnsTrue=document.querySelectorAll(".updatebtn")||[]
   updatebtnsTrue.forEach(btn=>{
    btn.disabled=false
   })


    
    inputs =document.querySelectorAll(".inputSect input");
        inputs.forEach(input=>{
        input.addEventListener("input",()=>{
            if(input.value.trim()!==""){
                input.classList.add("hasInput")
            }else{
                if(input.classList.contains("hasInput")){
                    input.classList.remove("hasInput")
                }
            }
        })
    })
   let colors=["rgba(78, 236, 215, 1)","rgba(35, 190, 201, 1)","rgba(37, 204, 182, 1)"]
    let i=0
    setInterval(()=>{
     document.querySelector(".AppDeveloper").style.color=colors[i]
     i=(i+1)%colors.length
    },1000)


  


})