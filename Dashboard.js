import React from "react";

function Dashboard({onLogout, onGoToWorkOrders}) {
return (
<div>
    <h1>Dashboard</h1>
    <button type = "button" onClick ={onLogout}>
Logout
    </button>
    <button type = "button" onClick ={onGoToWorkOrders}>
        Work Orders
    </button>
</div>
);
}
export default Dashboard; 