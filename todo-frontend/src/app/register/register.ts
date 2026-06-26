import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { HttpClient } from '@angular/common/http';

import { Router } from '@angular/router';




@Component({

selector:'app-register',

standalone:true,

imports:[

CommonModule,

FormsModule

],

templateUrl:'./register.html',

styleUrls:['./register.css']

})



export class Register{



name="";


email="";


password="";



apiUrl="http://localhost:5000/api/auth/register";







constructor(

private http:HttpClient,

private router:Router

){}







register(){



const data={


name:this.name,


email:this.email,


password:this.password



};







this.http.post(this.apiUrl,data)

.subscribe({



next:(res:any)=>{



alert("Registration Successful 🌸");



this.router.navigate(['/']);



},





error:(err)=>{



alert(

err.error.message || "Registration failed"

);



}



});




}







goLogin(){



this.router.navigate(['/']);


}



}