import { Router } from 'express';

const admin = Router();

/**
 * @author Noah
 */
admin.route("/DepartmentList").get((req, res) => {
    res.send("get Departments")
}).put((req, res) => {
    res.send("Update Departments")
}).delete((req, res) => {
    res.send("Delete Departments")
})



export default admin;
