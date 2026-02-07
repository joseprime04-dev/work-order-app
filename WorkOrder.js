import React, {useState} from "react";
function WorkOrder ({onLogout, onEditWorkOrder}){
function handleClickWorkOrder (workOrder) {
    setSelectedWorkOrder(workOrder);
}
    const [selectedWorkOrder, setSelectedWorkOrder] = useState(null);
const workOrders = [
        {
            id: 1,
            title: "Machine not starting",
            priorty: "High",
            status: "open",
        },
        {
            id: 2,
            title: "Wont turn off",
            priorty: "Meduim",
            status: "Closed",
        },
        {
            id: 3,
            title: "Coolant leak",
            priorty: "Low",
            status: "Open",
        }
    ];
    return (
        <div>
            <h1>Work Orders</h1>
            <button type= "button" onClick = {onLogout}>
                Logout
                </button> 
                <br/>
                <button type ="button" onClick = {onEditWorkOrder}>
                    Edit Work Order
                </button>
                <ul>
                {workOrders.map((workOrder) => (
                    <li key={workOrder.id}
                     onClick={()=> handleClickWorkOrder(workOrder)}
                     style= {{cursor: "pointer"}}>
                        <strong>{workOrder.title}</strong> -{workOrder.priorty} - {workOrder.status}
                    </li>
                ) )}
                </ul>
                {selectedWorkOrder && (
                    <div> 
                        <h2>Selected Work Order</h2>
                        <p><strong>Title:</strong> {selectedWorkOrder.title}</p>
                        <p><strong>Priorty:</strong>{selectedWorkOrder.priorty}</p>
                        <p><strong>Status:</strong>{selectedWorkOrder.status}</p>
                        </div>
                )}
        </div>
    );
}
export default WorkOrder;