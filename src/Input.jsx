import React, { useState, useRef, useEffect } from 'react';
import { useExpense } from './context/index';

function Input() {
    const [expense, setExpense] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");
    const [date, setDate] = useState("");
    const { addExpense } = useExpense();

    const expenseRef = useRef(null);
    const amountRef = useRef(null);
    const categoryRef = useRef(null);
    const dateRef = useRef(null);
    const addRef = useRef(null);

    useEffect(() => {
        expenseRef.current.focus();
    }, [addExpense]);

    const handleKeyDown = (e, nextRef) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            nextRef ? nextRef.current?.focus() : addRef.current.click();
        }
    };
  
    const add = (e) => {
        e.preventDefault();
        addExpense({ expense, amount, category, date });
        setExpense("");
        setAmount("");
        setCategory("");
        setDate("");
    };

    useEffect(() => {
        const today = new Date();
        const localDate = today.getFullYear() + "-" + 
                          String(today.getMonth() + 1).padStart(2, "0") + "-" + 
                          String(today.getDate()).padStart(2, "0");
    
        setDate(localDate);
    }, [add]);

    return (
        <form onSubmit={add} className="flex flex-wrap gap-4 p-4 bg-white shadow-md rounded-lg border border-gray-300">
            <input 
                className="w-full md:w-1/3 border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400" 
                type='text'
                placeholder='Enter your expense'
                value={expense}
                required
                ref={expenseRef}    
                onChange={(e) => setExpense(e.target.value)}
                onKeyDown={(e) => handleKeyDown(e, amountRef)}
            />
            <input
                type='text'
                value={amount}
                required
                ref={amountRef}
                placeholder='Enter your amount'
                onChange={(e) => (/^[0-9]*\.?[0-9]*$/.test(e.target.value)) ? setAmount(e.target.value) : setAmount("")}
                onKeyDown={(e) => handleKeyDown(e, categoryRef)}
                className="w-full md:w-1/4 border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
            <select
                value={category} 
                required
                onChange={(e) => setCategory(e.target.value)}
                ref={categoryRef}
                onKeyDown={(e) => handleKeyDown(e, dateRef)}
                className="w-full md:w-1/4 border p-2 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-gray-400"
            >
                <option value="" disabled>select category</option>
                <option value="Food">Food</option>
                <option value="Transport">Transport</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Other">Other</option>
            </select>
            <input
                type='date' 
                value={date} 
                ref={dateRef}
                onChange={(e) => setDate(e.target.value)}
                onKeyDown={(e) => handleKeyDown(e, null)}
                className="w-full md:w-1/4 border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
            <button
                ref={addRef}
                className="w-full md:w-auto px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors duration-200"
            >
                Add Expense
            </button>
        </form>
    );
}

export default Input;
