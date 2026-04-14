import { Link } from "react-router-dom"
const Navbar=()=>{
   return(
    <>
    <nav className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex gap-6 items-center">
      <span className="text-white font-medium text-lg mr-auto">💸 Expense Tracker</span>
      <Link to="/" className="text-gray-400 hover:text-white text-sm">Dashboard</Link>
      <Link to="/expenses" className="text-gray-400 hover:text-white text-sm">Expenses</Link>
      <Link to="/AddExpenses" className="text-teal-400 hover:text-teal-300 text-sm border border-teal-800 px-3 py-1 rounded-lg">Add Expense</Link>
    </nav>
</>
   )
}
export default Navbar;