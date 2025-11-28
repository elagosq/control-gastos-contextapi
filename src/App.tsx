import { useEffect, useMemo } from "react"
import BudgetForm from "./components/BudgetForm"
import { useBudget } from "./hooks/useBudget"
import BudgetTracker from "./components/BudgetTracker"
import FilterByCategory from "./components/FilterByCategory"
import ExpenseList from "./components/ExpenseList"
import ExpenseModal from "./components/ExpenseModal"

function App() {
  const { state } = useBudget()
  const isValidBudget = useMemo(() => state.budget > 0 ,[state.budget])

  useEffect(() => {
    localStorage.setItem('budget', state.budget.toString()) //Presupuesto
    localStorage.setItem('expenses', JSON.stringify(state.expenses)) //Gastos
  }, [state])

  return (
   <>
    <header className="bg-blue-600 py-8 max-h-72">
      <h1 className="uppercase text-center font-black text-4xl text-white">
        Planificador de Gastos
      </h1>
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg mt-10 p-10">
       {isValidBudget ? <BudgetTracker /> : <BudgetForm /> }
      </div>
       {isValidBudget && (
          <main className="max-w-3xl mx-auto py-10">
             <FilterByCategory />
             <ExpenseList />
             <ExpenseModal />
          </main>
        )
       }
    </header>
   </>
  )
}

export default App
