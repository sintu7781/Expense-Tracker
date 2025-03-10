import React, { useRef, useState } from 'react'
import { useExpense } from './context/index';

function Item({expense}) {
  const [isExpenseEditable, setIsExpenseEditable] = useState(false);
  const [expenseTitle, setExpenseTitle] = useState(expense.expense);
  const [expenseAmount, setExpenseAmount] = useState(expense.amount);
  const [expenseCategory, setExpenseCategory] = useState(expense.category);
  const [expenseDate, setExpenseDate] = useState(expense.date);
  const { updateExpense, deleteExpense, totalExpense } = useExpense();

  const expenseRef = useRef(null);
  const amountRef = useRef(null);
  const categoryRef = useRef(null);
  const dateRef = useRef(null);
  const saveRef = useRef(null);

  const editExpense = () => {
    updateExpense(expense.id, {
      ...expense,
      expense: expenseTitle,
      amount: expenseAmount,
      category: expenseCategory,
      date: expenseDate,
    })

    totalExpense(expenseAmount);

    setIsExpenseEditable(false);
  }

  const deleteItem = () => {
    deleteExpense(expense);
  }

  const handleKeyDown = (e, nextRef) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        nextRef ? nextRef.current?.focus() : saveRef.current.click();
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-4 p-4 bg-white shadow-md rounded-lg border border-gray-300">
      <input
        type='text'
        className={`border p-2 rounded-md w-100 ${isExpenseEditable ? 'border-blue-500' : 'border-gray-300 bg-gray-100'}`}
        value={expenseTitle}
        ref={expenseRef}
        onChange={(e) => setExpenseTitle(e.target.value)}
        readOnly={!isExpenseEditable}
        onKeyDown={(e) => handleKeyDown(e,amountRef)}
      />
      <input
        type='text'
        className={`border p-2 rounded-md w-24 ${isExpenseEditable ? 'border-blue-500' : 'border-gray-300 bg-gray-100'}`}
        value={expenseAmount}
        ref={amountRef}
        onChange={(e) => setExpenseAmount(e.target.value)}
        readOnly={!isExpenseEditable}
        onKeyDown={(e) => handleKeyDown(e,categoryRef)}
      />
      <select
        className="border p-2 rounded-md w-40 bg-white disabled:bg-gray-100 disabled:border-gray-300"
        disabled={!isExpenseEditable}
        value={expenseCategory}
        ref={categoryRef}
        onChange={(e) => setExpenseCategory(e.target.value)}
        onKeyDown={(e) => handleKeyDown(e,dateRef)}
      >
        <option disabled>select category</option>
        <option value="Food">Food</option>
        <option value="Transport">Transport</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Other">Other</option>
      </select>
      <input
        type='date'
        className="border p-2 rounded-md w-36 bg-white disabled:bg-gray-100 disabled:border-gray-300"
        value={expenseDate}
        ref={dateRef}
        onChange={(e) => setExpenseDate(e.target.value)}
        readOnly={!isExpenseEditable}
        onKeyDown={(e) => handleKeyDown(e,null)}
      />
      <button
        ref={saveRef}
        className={`px-4 py-2 rounded-md text-white transition-colors duration-200 shadow-md " + ${isExpenseEditable ? "bg-green-500 hover:bg-green-600" : "bg-blue-500 hover:bg-blue-600"}`}
        onClick={() => {
          if (isExpenseEditable) editExpense();
          else {
            setIsExpenseEditable((prev) => (!prev));
            setTimeout(() => 
              expenseRef.current?.focus(), 0);
          }
        }}
        onKeyDown={(e) => handleKeyDown(e,null)}
      >
        {isExpenseEditable ? 'Save' : 'Edit'}
      </button>
      <button
        className="px-4 py-2 rounded-md bg-red-500 text-white hover:bg-red-600 transition-colors duration-200 shadow-md disabled:opacity-50"
        onClick={deleteItem}
        disabled={isExpenseEditable}
      >
        Delete
      </button>
    </div>
  )
}

export default Item
