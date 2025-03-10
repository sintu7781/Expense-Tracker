import { useContext, createContext } from "react";

export const ExpenseContext = createContext({
    expenses: [
        {
            id: 1,
            title: "title",
            amount: 0,
            category: "food",
            date: "01-02-2005",
        }
    ],
    addExpense: (expense) => { },
    updateExpense: (id, expense) => { },
    deleteExpense: (id) => { },
    totalExpense: (amount) => {}
})

export const useExpense = () => {
    return useContext(ExpenseContext);
}

export const ExpenseProvider = ExpenseContext.Provider