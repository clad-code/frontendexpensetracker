
import { useState,useEffect } from 'react';
import Dashboard from './components/Dashboard';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import './App.css';
import api from './api'

function App() {
  const [expenses, setExpenses] = useState([]);
  const [loading,setLoading] = useState(true)
  
  const getItems = async ()=>{
    try{
      const response = await api.get('/expenses')
      setExpenses(response.data.expenses)
    }catch(err){
      console.log(err.message)
    }finally{
      setLoading(false)
    } 
  }
  useEffect(() => {
      getItems();
  }, []);
  
  const addExpense = async (expense) => {
    try{
      const response = await api.post('/expenses',expense)
      setExpenses(prev => [...prev, response.data.data]);
    }catch(err){
      consolee.log(err.message)
    }
    
  };
  
  const deleteExpense = async (id) => {
    const response = await api.delete(`/expense/${id}`)
    const newExpense = expenses.filter(expense=> expense.id !== id)
    setExpenses(newExpense);
  };
  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount), 0
  );
  const date = new Date()
  const year = date.getFullYear()
  if(loading) {return (
    <div class="loader">
      <span>Please Wait...</span>
    </div>
  )}

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>Expense<span>Flow</span></h2>

        <nav>
          <a className="active" href="#dashboard">▦ Dashboard</a>
          <a href="#transactions">↔ Transactions</a>
          <a href="#add-expense">＋ Add Expense</a>
        </nav>

        <div className="sidebar-bottom">
          <p>Personal Finance</p>
          <small>Manage your money better.</small>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>Expense Tracker</h1>
            <p>Track your spending and manage your finances.</p>
          </div>
          <div className="profile">A</div>
        </header>

        <section id="dashboard">
          <Dashboard
            total={total}
            count={expenses.length}
          />
        </section>

        <div className="content-grid">
          <section id="add-expense" className="panel">
            <h2>Add New Expense</h2>
            <ExpenseForm addExpense={addExpense} />
          </section>

          <section id="transactions" className="panel">
            <h2>Recent Transactions</h2>
            <ExpenseList
              expenses={expenses}
              deleteExpense={deleteExpense}
            />
          </section>
        </div>

        <footer>
          ExpenseFlow &copy;{year} | Manage your finances wisely.
        </footer>
      </main>
    </div>
  );
}

export default App;