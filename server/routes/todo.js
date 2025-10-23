import express from"express"
import { createtodo, deletetodo, getalltodos, updatetodo } from "../controllers/todo.js"
import isauthenticated from "../middleware/isauthenicated.js";
const router=express.Router();
router.route("/").post(isauthenticated,createtodo);
router.route("/").get(isauthenticated,getalltodos)
router.route("/:todoid").put(isauthenticated,updatetodo);
router.route("/:todoid").delete(isauthenticated,deletetodo)


export default router;

