import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, NavigationEnd } from '@angular/router';
import { TaskService } from '../services/task.service';



@Component({

selector:'app-task-list',

standalone:true,

imports:[

CommonModule,

FormsModule

],

templateUrl:'./task-list.html',

styleUrls:['./task-list.css']

})


export class TaskList{


tasks:any[]=[];


allTasks:any[]=[];


searchText="";






constructor(

private taskService:TaskService,

private router:Router

){





this.router.events.subscribe(event=>{



if(event instanceof NavigationEnd){


this.loadTasks();


}



});



}







ngOnInit(){


this.loadTasks();


}







loadTasks(){



const userData = localStorage.getItem('user');





if(!userData){


this.router.navigate(['/']);

return;


}







const user = JSON.parse(userData);



const userId=user.id || user.user_id;





console.log("TASK USER:",userId);





this.taskService.getTasks(userId)

.subscribe({



next:(data:any)=>{



console.log("TASK LIST DATA:",data);




this.tasks=data;


this.allTasks=data;



},





error:(err)=>{


console.log(err);


}



});



}








searchTask(){



let value=this.searchText.toLowerCase().trim();





if(value===""){


this.tasks=this.allTasks;


}

else{


this.tasks=this.allTasks.filter((t:any)=>


t.title.toLowerCase().includes(value)


);



}



}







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







editTask(task:any){


this.router.navigate(

['/add-task'],

{

state:{task:task}

}

);


}







deleteTask(id:number){


this.taskService.deleteTask(id)

.subscribe(()=>{


this.loadTasks();


});



}




}