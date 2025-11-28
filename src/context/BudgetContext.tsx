import { createContext, useMemo, useReducer, type Dispatch, type ReactNode } from "react"
import { budgetReducer, initialState, type budgetActions, type BudgetState } from "../reducers/budget-reducer"

type BudgetContextProps = {
   state: BudgetState,
   dispatch: Dispatch<budgetActions>,
   totalExpenses: number
   remainingBudget: number
}

type BudgetProviderProps = {
    children: ReactNode
}

export const BudgetContext = createContext<BudgetContextProps>(null!)

//Provider son los datos que va dejar disponible para los componentes del arbol y el context es la acción de tener el estado global
export const BudgetProvider = ({children} : BudgetProviderProps) => {
    const [state,dispatch] = useReducer(budgetReducer,initialState)
    
    //state derivado
    const totalExpenses = useMemo(() => state.expenses.reduce((total, expense) => expense.amount + total,0),[state.expenses]) //Total gastos
    const remainingBudget = state.budget - totalExpenses //Presupuesto restante

    return (
        <BudgetContext.Provider
         value={{
            state,
            dispatch,
            totalExpenses,
            remainingBudget
         }}
        >
         {children}
        </BudgetContext.Provider>
    )
}