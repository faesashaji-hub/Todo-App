import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TaskService } from '../services/task.service';



@Component({

selector:'app-add-task',

standalone:true,

imports:[

CommonModule,

FormsModule

],

templateUrl:'./add-task.html',

styleUrls:['./add-task.css']

})


export class AddTask{



title="";


description="";


due_date="";


priority="Low";


status="Pending";



editId:any=null;







constructor(

private taskService:TaskService,

private router:Router

){}







ngOnInit(){



const task = history.state.task;





if(task){



this.editId=task.id;


this.title=task.title;


this.description=task.description;


this.due_date=task.due_date;


this.priority=task.priority;


this.status=task.status;



}



}









saveTask(){



const user = JSON.parse(

localStorage.getItem('user') || '{}'

);





const userId = user.id || user.user_id;







const data={



user_id:userId,


title:this.title,


description:this.description,


due_date:this.due_date,


priority:this.priority,


status:this.status



};







if(this.editId){



this.taskService.updateTask(

this.editId,

data

)

.subscribe(()=>{



alert("Task Updated");



this.router.navigate(['/tasks']);



});



}

else{



this.taskService.addTask(data)

.subscribe(()=>{



alert("Task Added");



this.router.navigate(['/tasks']);



});



}



}









// NAVBAR





goAddTask(){


this.router.navigate(['/add-task']);

}




viewTasks(){


this.router.navigate(['/tasks']);

}





homeLogin(){


this.router.navigate(['/dashboard']);

}




logout(){


localStorage.clear();


this.router.navigate(['/']);

}







back(){


this.router.navigate(['/tasks']);


}




}