import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';



@Component({

selector:'app-login',

standalone:true,

imports:[

CommonModule,

FormsModule

],

templateUrl:'./login.html',

styleUrls:['./login.css']

})


export class Login{


email="";


password="";





constructor(

private authService:AuthService,

private router:Router

){}





login(){



const data={


email:this.email,


password:this.password


};







this.authService.login(data)

.subscribe({



next:(res:any)=>{



localStorage.setItem(

'user',

JSON.stringify(res.user)

);





this.router.navigate(['/dashboard']);



},




error:(err:any)=>{


console.log(err);


alert("Login Failed");


}




});



}







goRegister(){


this.router.navigate(['/register']);


}



}