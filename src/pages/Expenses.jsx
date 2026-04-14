

const Expenses=({list,handleDelete})=>{

    return(
        <>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 max-w-md mx-auto mt-2 flex justify-between items-center text-white"><span >Total:</span><span className="text-teal-400">{list.reduce((total,expense)=> total+Number(expense.amount),0)}</span></div>
      {list.map((expense, index) => (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 max-w-md mx-auto mt-2 flex justify-between items-center" key={index}>
          <div className="list-left flex flex-col gap-1">
            <p className="expense-name text-sm font-medium text-gray-100">{expense.name}</p>
            <p className="expense-cat text-xs text-gray-500">{expense.category}</p>
          </div>
          <div className="list-right flex items-center flex-col gap-1">
            <p className="amount text-sm font-medium text-red-400">-₹{expense.amount}</p>
          <button  className="text-xs text-red-400 border border-red-900 rounded-lg px-3 py-1 cursor-pointer hover:bg-red-900" onClick={()=>handleDelete(index)}>delete</button>
          </div>
        </div>
      ))}
        </>
    )
}
export default Expenses;