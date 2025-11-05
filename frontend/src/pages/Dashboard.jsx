import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getalltransactions } from "../features/Transactions/transactionSlice";
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from "recharts";

const COLORS = ["#28a745", "#dc3545"];

function Dashboard() {
  const dispatch = useDispatch();
  const { transaction, loading, error } = useSelector((state) => state.transaction);

  useEffect(() => {
    dispatch(getalltransactions());
  }, [dispatch]);

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  const totalIncome =
    transaction?.filter((t) => t.transaction_type === "INCOME")
      .reduce((sum, t) => sum + t.amount, 0) || 0;

  const totalExpenses =
    transaction?.filter((t) => t.transaction_type === "EXPENSE")
      .reduce((sum, t) => sum + t.amount, 0) || 0;

  const balance = totalIncome - totalExpenses;
  const expensePercentage = totalIncome ? ((totalExpenses / totalIncome) * 100).toFixed(1) : 0;
  const savingsRate = totalIncome ? ((balance / totalIncome) * 100).toFixed(1) : 0;

  const pieData = [
    { name: "Income", value: totalIncome },
    { name: "Expenses", value: totalExpenses },
  ];

  const barData = transaction
    ? transaction.reduce((acc, t) => {
        const month = new Date(t.date).toLocaleString("default", { month: "short" });
        let monthData = acc.find((m) => m.month === month);
        if (!monthData) {
          monthData = { month, income: 0, expense: 0 };
          acc.push(monthData);
        }
        if (t.transaction_type === "INCOME") monthData.income += t.amount;
        else monthData.expense += t.amount;
        return acc;
      }, [])
    : [];

  return (
    <div className="dashboard">
      <div className="cards-container">
        <div className="card income-card">
          <h3>Total Income</h3>
          <p className="amount">${totalIncome.toFixed(2)}</p>
          <p className="percent">100% of budget</p>
        </div>

        <div className="card expense-card">
          <h3>Total Expenses</h3>
          <p className="amount">${totalExpenses.toFixed(2)}</p>
          <p className="percent">{expensePercentage}% of income</p>
        </div>

        <div className="card balance-card">
          <h3>Balance</h3>
          <p className="amount">${balance.toFixed(2)}</p>
          <p className="percent">{savingsRate}% savings rate</p>
        </div>
      </div>

      <div className="visual-section">
        <h2>Visual Data Analysis</h2>

        <div className="charts">
          {/* Pie Chart */}
          <PieChart width={250} height={250}>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              label
            >
              {pieData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>

          {/* Bar Chart */}
          <BarChart
            width={500}
            height={250}
            data={barData}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="income" fill="#28a745" />
            <Bar dataKey="expense" fill="#dc3545" />
          </BarChart>
        </div>
      </div>

      <div className="recent-transactions">
        <h2>Recent Transactions</h2>
        <div className="transaction-list">
          {transaction?.slice(0, 5).map((t) => (
            <div key={t.id} className="transaction-card">
              <div>
                <h4>{t.title}</h4>
                <p className="type">{t.transaction_type}</p>
              </div>
              <p className={`amount ${t.transaction_type.toLowerCase()}`}>
                ${t.amount.toFixed(2)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
