import { Todo } from "../models/todo.js";

export const createtodo=async (req,res)=>{
    try{
        const {title,description}=req.body;
        console.log(title+"\n"+description) 
        if(!title || !description){
            return res.status(400).json({
                success :false,
                message :"All field required."
            })
        }
        const todo=new Todo({title,description})
        todo.save();
        return res.status(200).json({
            success:true,
            message:"Todo created",
            todo     
        })
        
    }
    catch(err){
    console.log(err);

    }
}
export const getalltodos=async(req,res)=>{
    try{
            const todos=await Todo.find();
            console.log(todos);
            return res.status(200).json({
                success:true,
                todos
            })
    }
    catch(err){
    console.log(err);
    }
}
//update the data
export const updatetodo=async(req,res)=>{
    try{
        const todoid=req.params.todoid;// that is passed through api calls...
        const {title}=req.body;
        const todo=await Todo.findByIdAndUpdate(todoid,{title},{new:true});
        todo.save();// to get latest data
        return res.status(200).json({
            success:true,
            todo,
            message:"Todo updated"
        })


    }catch(err){
        console.log(err);
    }
}
// delete the data;

export const deletetodo=async (req,res)=>{
    try{
    const todoid=req.params.todoid;
  const todo=  await Todo.findByIdAndDelete(todoid);
    return res.status(200).json({
        success:"true",
        message:"delted succesfully",
        todo
    })

    }
    catch(err){
    console.log(err);
    }
}