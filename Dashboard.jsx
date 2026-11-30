
function Dashboard({ total, count }) {
  return (
    <div className="dashboard-cards">

      <div className="stat-card">
        <div className="stat-icon purple">💰</div>
        <p>Total Expenses</p>
        <h2>KSh {total.toLocaleString()}</h2>
        <small>All recorded spending</small>
      </div>

      <div className="stat-card">
        <div className="stat-icon green">📊</div>
        <p>Transactions</p>
        <h2>{count}</h2>
        <small>Total recorded transactions</small>
      </div>

      <div className="stat-card">
        <div className="stat-icon orange">📅</div>
        <p>Average Expense</p>
        <h2>
          KSh {count ? (total / count).toLocaleString(
            'en-KE', { maximumFractionDigits: 2 }
          ) : '0'}
        </h2>
        <small>Per transaction</small>
      </div>

    </div>
  );
}

export default Dashboard;
