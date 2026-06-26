import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { TaskService } from '../services/task.service';



@Component({

selector:'app-dashboard',

standalone:true,

imports:[

CommonModule

],

templateUrl:'./dashboard.html',

styleUrls:['./dashboard.css']

})


export class Dashboard{


tasks:any[]=[];


totalCount=0;

completedCount=0;

inProgressCount=0;

pendingCount=0;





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





const userId = user.id || user.user_id;





console.log("DASH USER ID:",userId);






this.taskService.getTasks(userId)

.subscribe({



next:(data:any)=>{



console.log("DASH TASKS:",data);





this.tasks=data;





this.totalCount=data.length;





this.completedCount=data.filter(

(t:any)=>


t.status?.toLowerCase()==='completed'


).length;







this.inProgressCount=data.filter(

(t:any)=>


t.status?.toLowerCase()==='in progress'


).length;







this.pendingCount=data.filter(

(t:any)=>


t.status?.toLowerCase()==='pending'


).length;



},





error:(err)=>{


console.log(err);


}



});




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





}