import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';



@Injectable({

providedIn:'root'

})


export class TaskService{



apiUrl="http://localhost:5000/api/tasks";



constructor(

private http:HttpClient

){}





getTasks(userId:number){


return this.http.get<any[]>(

`${this.apiUrl}/${userId}`

);



}




addTask(data:any){


return this.http.post(

this.apiUrl,

data

);


}



updateTask(id:number,data:any){


return this.http.put(

`${this.apiUrl}/${id}`,

data

);


}



deleteTask(id:number){


return this.http.delete(

`${this.apiUrl}/${id}`

);


}


}