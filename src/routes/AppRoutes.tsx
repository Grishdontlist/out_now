import  {BrowserRouter as  Router, Routes, Route } from "react-router";
import Task from "../pages/Task";
import CreateTaskForm from "../pages/CreateTaskForm";

function AppRoutes() { // AppRoutes component to define application routes
    return (
        <Router> 
            <Routes>
                <Route path="/" element={<Task />} />  // Route for Task page
                <Route path="/create-task" element={<CreateTaskForm />} /> // Route for Create Task Form page

            </Routes>

        </Router>
    );
} export default AppRoutes;