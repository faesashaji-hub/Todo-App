import { Routes } from '@angular/router';

import { Login } from './login/login';

import { Register } from './register/register';

import { Dashboard } from './dashboard/dashboard';

import { TaskList } from './task-list/task-list';

import { AddTask } from './add-task/add-task';



export const routes:Routes=[


{

path:'',

component:Login

},



{

path:'register',

component:Register

},



{

path:'dashboard',

component:Dashboard

},



{

path:'tasks',

component:TaskList

},



{

path:'add-task',

component:AddTask

},



{

path:'**',

redirectTo:''

}



];