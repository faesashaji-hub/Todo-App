const db = require("../db/db");



// ADD TASK

exports.addTask = (req,res)=>{


const {
user_id,
title,
description,
due_date,
priority,
status

}=req.body;



console.log("TASK DATA:", req.body);



const sql = `
INSERT INTO tasks
(user_id, title, description, due_date, priority, status)

VALUES (?, ?, ?, ?, ?, ?)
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

console.log("ADD TASK ERROR:",err);


return res.status(500).json({

error:err.message

});


}



res.json({

message:"Task Added Successfully",

id:result.insertId

});


}


);



};








// GET TASKS BY USER


exports.getTasks = (req,res)=>{


const user_id = req.query.user_id;



console.log("GET USER:", user_id);



db.query(

"SELECT * FROM tasks WHERE user_id=?",

[user_id],


(err,result)=>{


if(err){

console.log(err);


return res.status(500).json({

error:err.message

});

}



res.json(result);



}


);



};








// DELETE TASK


exports.deleteTask = (req,res)=>{


const id = req.params.id;



db.query(

"DELETE FROM tasks WHERE id=?",


[id],


(err,result)=>{


if(err){

console.log(err);


return res.status(500).json({

error:err.message

});


}



res.json({

message:"Deleted Successfully"

});


}


);



};
exports.updateTask=(req,res)=>{


const id=req.params.id;


const {
status
}=req.body;



db.query(

"UPDATE tasks SET status=? WHERE id=?",


[
status,
id
],


(err,result)=>{


if(err){

return res.status(500).json(err);

}



res.json({

message:"Status Updated"

});


}


);


};