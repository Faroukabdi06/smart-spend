import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getalltransactions } from "../features/Transactions/transactionSlice";
import { useLocation } from "react-router-dom";
import TransactionCard from "../components/TransactionCard";

function Transactions() {
  const dispatch = useDispatch();
  const location = useLocation();
  const { transaction, loading, error } = useSelector(
    (state) => state.transaction
  );

  useEffect(() => {
    dispatch(getalltransactions());
  }, [dispatch, location.key]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="transaction-container">
      <h1>My Transactions</h1>
      <div className="transactions">
      {transaction && transaction.length > 0 ? (
        transaction.map((trans) => (
          <TransactionCard key={trans.id} trans={trans} />
        ))
      ) : (
        <p>No transactions found.</p>
      )}
      </div>
    </div>
  );
}

export default Transactions;
