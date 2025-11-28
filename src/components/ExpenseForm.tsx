import { useEffect, useState, type ChangeEvent, type FormEvent } from "react"
import type { DraftExpense,Value } from "../types"
import { categories } from "../data/categories"
import DatePicker from 'react-date-picker';
import 'react-calendar/dist/Calendar.css'
import 'react-date-picker/dist/DatePicker.css'
import { useBudget } from "../hooks/useBudget";
import ErrorMessage from "./ErrorMessage";


export default function ExpenseForm() {
  const [expense,setExpense] = useState<DraftExpense>({
    amount:0,
    expenseName:'',
    category:'',
    date: new Date()
  })
  const [error,setError] = useState('')
  const [previusAmount,setPreviousAmount] = useState(0)
  const {dispatch,state:{editingId,expenses},remainingBudget} = useBudget()

  useEffect(() => {
     if(editingId){
       const editingExpense = expenses.filter(expense => expense.id === editingId)[0]
       setExpense(editingExpense)
       setPreviousAmount(editingExpense.amount)
     }
  },[editingId])

 
  const handleChange = (e:ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLSelectElement>) => {
    const {name, value} = e.target
    const isAmountField = ['amount'].includes(name)

    setExpense({
      ...expense,
      [name] : isAmountField ? Number(value) : value
    })
  }

  const handleChangeDate = (value: Value) => {
    setExpense({
      ...expense,
      date: value
    })
  }

  const handleSubmit = (e:FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if(Object.values(expense).includes('')){
      setError('Todos los campos son obligatorios')
      return
    }

    //Validar que no me pase del limite del presupuesto
    if((expense.amount - previusAmount) > remainingBudget){
       setError("Ese gasto se sale del presupuesto")
       return 
    } 
    
    if(editingId){
       dispatch({type:'update-expense', payload:{expense:{ id: editingId, ...expense}}})
    } else {
       dispatch({type:'add-expense', payload:{expense}})
    }

    //Reiniciar state
    setExpense({
      amount:0,
      expenseName:'',
      category:'',
      date: new Date()
    })

    setPreviousAmount(0)
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <legend className="uppercase text-center text-2xl font-black border-b-4 border-blue-500 py-2">
        {editingId ? 'Guardar Cambios': 'Nuevo Gasto'}
      </legend>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <div className="flex flex-col gap-2">
        <label
         htmlFor="expenseName"
         className="text-xl"
        >
         Nombre Gasto:</label>
         <input 
           id="expenseName"
           type="text"
           placeholder="Añade el nombre del gasto"
           className="bg-slate-100 p-2"
           name="expenseName"
           value={expense.expenseName}
           onChange={handleChange}
         />
      </div>
      <div className="flex flex-col gap-2">
         <label
          htmlFor="amount"
          className="text-xl"
         >
          Cantidad:</label>
        <input 
          id="amount"
          type="number"
          placeholder="Añade la cantidad del gasto: ej. 300"
          className="bg-slate-100 p-2"
          name="amount"
          value={expense.amount}
          onChange={handleChange}        
          />  
      </div>
      <div className="flex flex-col gap-2">
        <label 
        htmlFor="category"
        className="text-xl"
        >
        Categoría
        </label>
        <select
         id="category"
         className="bg-slate-200 p-2"
         name="category"
         value={expense.category}
         onChange={handleChange}
        >
          <option value="">-- Seleccione --</option>
          {categories.map(category => (
            <option
             key={category.id}
             value={category.id}
            >
             {category.name}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label
         htmlFor="date"
         className="text-xl"
        >
          Fecha Gasto: </label>
        <DatePicker 
          className="bg-slate-100 p-2 border-0"
          value={expense.date}
          onChange={handleChangeDate}
        />  
      </div>
      <input 
        type="submit"
        className="bg-blue-600 cursor-pointer w-full p-2 text-white uppercase font-bold rounded-lg"
        value={editingId ? 'Guardar Cambios' : 'Nuevo Gasto'}
      />
    </form>
  )
}
