const express=require("express");

const router=express.Router();

const db=require("../db/db");






// GET USER TASKS

router.get("/:userId",(req,res)=>{


const userId=req.params.userId;



db.query(

"SELECT * FROM tasks WHERE user_id=?",

[userId],

(err,result)=>{



if(err){

return res.status(500).json(err);

}



res.json(result);



}



);



});








// ADD TASK


router.post("/",(req,res)=>{



const {


user_id,

title,

description,

due_date,

priority,

status


}=req.body;





const sql=

`

INSERT INTO tasks

(user_id,title,description,due_date,priority,status)

VALUES(?,?,?,?,?,?)

`;




db.query(

sql,

[

user_id,

title,

description,

due_date,

priority,

status

],



(err,result)=>{



if(err){

return res.status(500).json(err);

}



res.json(result);



}



);



});







// UPDATE TASK


router.put("/:id",(req,res)=>{



const id=req.params.id;



const {

title,

description,

due_date,

priority,

status

}=req.body;





db.query(

`

UPDATE tasks SET

title=?,

description=?,

due_date=?,

priority=?,

status=?

WHERE id=?

`,

[

title,

description,

due_date,

priority,

status,

id

],



(err,result)=>{



if(err){

return res.status(500).json(err);

}



res.json(result);



}



);



});








// DELETE TASK


router.delete("/:id",(req,res)=>{


const id=req.params.id;



db.query(

"DELETE FROM tasks WHERE id=?",

[id],



(err,result)=>{



if(err){

return res.status(500).json(err);

}



res.json(result);



}



);



});





module.exports=router;