// import Form from "./component/Form";
import "./App.css";
import { useState } from "react";
import { Routes,Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import AddExpenses from "./pages/AddExpenses";
import Navbar from "./component/Navbar";



function App() {

  const [list, setList] = useState([]);

  const handleList = (newExpense) => {
    setList([...list, newExpense]);
  };

  const handleDelete = (index)=>{
    setList(list.filter((_,i)=>
      i !== index
    ));
  }
  console.log(list);
  return(
    <>
    <Navbar></Navbar>
    <Routes>
      <Route path="/" element={<Dashboard list={list}/>}/>
      <Route path="/expenses" element={ <Expenses list={list} handleDelete={handleDelete}/>}/>
      <Route path="/AddExpenses" element={<AddExpenses handleList={handleList}/>}/>
    </Routes>
    </>
  )
 
}

export default App;
