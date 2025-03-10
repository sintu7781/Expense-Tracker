import { useEffect, useState } from 'react';
import Input from './input';
import { ExpenseProvider } from './context';
import Item from './Item';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);

  const addExpense = (expense) => {
    totalExpense(expense.amount);
    setExpenses((prevExpense) => [...prevExpense, { id: Date.now(), ...expense }]);
  };

  const updateExpense = (id, expense) => {
    setExpenses((prevExpense) => prevExpense.map((data) => (data.id === id ? expense : data)));
  };

  const deleteExpense = (expense) => {
    setTotalAmount((prev) => parseFloat((prev - parseFloat(expense.amount)).toFixed(2)));
    setExpenses((prevExpense) => prevExpense.filter((data) => data.id !== expense.id));
  };

  const totalExpense = (amount) => {
    setTotalAmount((prev) => parseFloat((prev + parseFloat(amount)).toFixed(2)));
  };

  useEffect(() => {
    const expenses = JSON.parse(localStorage.getItem('expenses'));
    const total = JSON.parse(localStorage.getItem('total'));

    if (expenses && expenses.length > 0) {
      setExpenses(expenses);
      setTotalAmount(total);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('total', JSON.stringify(totalAmount));
  }, [totalAmount]);

  return (
    <ExpenseProvider
      value={{
        expenses,
        addExpense,
        deleteExpense,
        updateExpense,
        totalExpense,
      }}
    >
      <div className="m-6 p-6 bg-white shadow-lg rounded-lg border border-gray-300">
        <h1 className="text-2xl font-bold text-gray-700 mb-4">Expense Tracker</h1>
        <div className="mb-4">
          <Input />
        </div>
        <div className="space-y-4">
          {expenses.map((expense) => (
            <div key={expense.id} className="p-4 bg-gray-100 rounded-lg shadow-sm">
              <Item expense={expense} />
            </div>
          ))}
        </div>
        <div className="mt-6 text-lg font-semibold text-gray-700">
          <h3>Total Amount: <span className="text-blue-500">₹{totalAmount}</span></h3>
        </div>
      </div>
    </ExpenseProvider>
  );
}

export default App;
