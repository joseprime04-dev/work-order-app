import React, {useState} from "react";
import Login from "./Login";
import Dashboard from "./Dashboard";
import WorkOrder from "./WorkOrder";
import EditWorkOrder from "./EditWorkOrder";
function App(){
    const[page, setPage] = useState("login");
    function handleLoginSuccess () {
        setPage ("dashboard");
    }
    function handleLogout () {
        setPage ("login");
    }
    function handleWorkOrder () {
        setPage ("workOrder");
    }
    function handleEditWorkOrder () {
        setPage ("editWorkOrder");
    }
    return(
<div>
    {page === "login" && (  
<Login onLoginSuccess= {handleLoginSuccess} />
    )}
    {page === "dashboard" && (
    <Dashboard onLogout ={handleLogout} 
    onGoToWorkOrders ={handleWorkOrder}/>
    )}
    {page === "workOrder" && (
        <WorkOrder onLogout= {handleLogout}
       onEditWorkOrder = {handleEditWorkOrder}/>
    )}
    {page === "editWorkOrder" && (
        <EditWorkOrder/>
    )}
    </div>

    );
}

export default App; 