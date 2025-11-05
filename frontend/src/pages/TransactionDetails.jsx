import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { gettransaction, clearTransaction, updatetransaction } from "../features/Transactions/transactionSlice";

function TransactionDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { transaction, loading, error } = useSelector((state) => state.transaction);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "",
    transaction_type: "",
  });

  useEffect(() => {
    dispatch(gettransaction(id));
    return () => {
      dispatch(clearTransaction());
    };
  }, [dispatch, id]);


  useEffect(() => {
    if (transaction) {
      setFormData({
        title: transaction.title || "",
        amount: transaction.amount || "",
        category: transaction.category || "",
        transaction_type: transaction.transaction_type || "",
      });
    }
  }, [transaction]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    await dispatch(updatetransaction({ id, transaction: formData }));
    setEditMode(false);
    dispatch(gettransaction(id));
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!transaction) return <p>No transaction found.</p>;

  return (
    <div className="details-container">
      <div className="details-card">
        <button onClick={() => navigate(-1)}>← Back</button>
        <h2>Transaction Details</h2>

        {!editMode ? (
          <>
            <ul>
              <li><strong>Title:</strong> {transaction.title}</li>
              <li><strong>Amount:</strong> {transaction.amount}</li>
              <li><strong>Category:</strong> {transaction.category}</li>
              <li><strong>Type:</strong> {transaction.transaction_type}</li>
              <li><strong>Created at:</strong> {transaction.date}</li>
            </ul>

            <button
              onClick={() => setEditMode(true)}
              style={{
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                padding: "8px 14px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Edit Transaction
            </button>
          </>
        ) : (
          <form onSubmit={handleUpdate} className="update-form">
            <input
              type="text"
              name="title"
              placeholder="Title"
              value={formData.title}
              onChange={handleChange}
              required
            />
            <input
              type="number"
              name="amount"
              placeholder="Amount"
              value={formData.amount}
              onChange={handleChange}
              required
            />
            <select
              name="transaction_type"
              value={formData.transaction_type}
              onChange={handleChange}
              required
            >
              <option value="">-- Select Type --</option>
              <option value="EXPENSE">Expense</option>
              <option value="INCOME">Income</option>
            </select>
            <input
              type="text"
              name="category"
              placeholder="Category"
              value={formData.category}
              onChange={handleChange}
              required
            />
            <div className="update-buttons">
              <button
                type="submit"
                style={{
                  backgroundColor: "#28a745",
                  color: "white",
                  border: "none",
                  padding: "8px 14px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setEditMode(false)}
                style={{
                  backgroundColor: "#6c757d",
                  color: "white",
                  border: "none",
                  padding: "8px 14px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default TransactionDetails;
