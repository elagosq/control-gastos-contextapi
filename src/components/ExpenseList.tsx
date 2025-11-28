import { useMemo } from "react"
import { useBudget } from "../hooks/useBudget"
import ExpenseDetail from "./ExpenseDetail"

export default function ExpenseList() {
  const { state: {expenses, currentCategory}} = useBudget()

  const filteredExpenses = currentCategory ? expenses.filter(expense => expense.category === currentCategory) : expenses
  
  const isEmpty = useMemo(() => filteredExpenses.length === 0,[filteredExpenses])
  
  return (
    <div className="mt-10">
      {isEmpty ? <p className="text-gray-600 text-2xl font-bold">No hay Gastos </p> : (
       <>
         <p className="text-gray-600 text-2xl font-bold">Listado de Gastos</p>
         {filteredExpenses.map(expense => (
            <ExpenseDetail 
              key={expense.id}
              expense={expense}
            />
         ))}
       </>
      )} 
    </div>
  )
}
