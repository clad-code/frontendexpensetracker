
import { useState } from 'react';

function ExpenseForm({ addExpense }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [date, setDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      if (!title.trim() || !amount || Number(amount) <= 0) {
        alert('Please enter valid expense details');
        return;
      }
      addExpense({
        title: title.trim(),
        amount: Number(amount),
        category,
        date
      });
  
      setTitle('');
      setAmount('');
      setCategory('Food');
      setDate(new Date().toISOString().split('T')[0]);
    }catch(err){
      console.log('Error')
    }
  };

  return (
    <form onSubmit={handleSubmit} className="expense-form">

      <label>Expense Title</label>
      <input
        type="text"
        placeholder="e.g. Shopping"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
      />

      <label>Amount (KSh)</label>
      <input
        type="number"
        placeholder="Enter amount"
        min="0.01"
        step="0.01"
        value={amount}
        onChange={e => setAmount(e.target.value)}
        required
      />

      <label>Category</label>
      <select
        value={category}
        onChange={e => setCategory(e.target.value)}
      >
        <option>Food</option>
        <option>Transport</option>
        <option>Shopping</option>
        <option>Education</option>
        <option>Entertainment</option>
        <option>Health</option>
        <option>Other</option>
      </select>

      <label>Date</label>
      <input
        type="date"
        value={date}
        onChange={e => setDate(e.target.value)}
        required
      />

      <button type="submit" className="submit-btn">
        + Add Expense
      </button>

    </form>
  );
}

export default ExpenseForm;
