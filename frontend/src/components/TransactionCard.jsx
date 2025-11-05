// TransactionCard.jsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { deletetransaction } from "../features/Transactions/transactionSlice";
import { useNavigate } from "react-router-dom";

function TransactionCard({ trans }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleDelete = async () => {
    if (!window.confirm("Delete this transaction?")) return;
    await dispatch(deletetransaction(trans.id));
  };

  const handleDetails = () => {
    navigate(`/transactions/${trans.id}`);
  };

  return (
    <div className="card-container">
      <div className="card">
        <h3>{trans.title}</h3>
        <ul>
          <li>Amount: {trans.amount}</li>
          <li>Category: {trans.category}</li>
          <li>Type: {trans.transaction_type}</li>
          <li>Created at: {trans.date}</li>
        </ul>
        <div className="buttons">
          <button onClick={handleDetails}>Details</button>
          <button  onClick={handleDelete}>Delete</button>
        </div>
      </div>
    </div>
  );
}

export default TransactionCard;
