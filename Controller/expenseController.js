let express = require("express")
let expenseModel = require("../Model/expenseModel")
let addExpense =(req ,res)=>{
   expenseModel.addExpense(req.body,res)
    
}
let getExpense = (req,res)=>
{
    expenseModel.getExpense(res)

}
let updateExpense = (req,res)=>
{
    expenseModel.updateExpense(req.params.id,req.body,res)

}
let deleteExpense =(req,res)=>
{
    expenseModel.deleteExpense(req.params.id,res)
}
module.exports = {addExpense,getExpense,updateExpense,deleteExpense}
