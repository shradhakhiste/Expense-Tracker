import { useState } from "react";

const Form = ({ handleList }) => {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  return (
    <>
      <h1 className="text-2xl font-medium text-white text-center mt-8 mb-4">Expense traker</h1>
      <div id="form-container" className="bg-gray-900 border border-gray-800 rounded-xl p-5 max-w-md mx-auto mt-8 flex flex-col gap-3">
      <label className="text-xs text-gray-500 font-medium">Expense Name</label>
      <input
        type="text"
        name="name"
        className="bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-white w-full outline-none"
        placeholder="Expense name"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
        }}
      />
      <label className="text-xs text-gray-500 font-medium">Amount($)</label>
      <input
        type="text"
        name="amount"
        placeholder="Expense Amount"
        className="bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-white w-full outline-none"
        value={amount}
        onChange={(e) => {
          setAmount(e.target.value);
        }}
      />
      <label className="text-xs text-gray-500 font-medium">Catergory</label>
      <select
        className="bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-white w-full outline-none"
        value={category}
        onChange={(e) => {
          setCategory(e.target.value);
        }}
      >
        <option value="">Category</option>
        <option value="Food">Food</option>
        <option value="Transport">Transport</option>
        <option value="Other">Other</option>
      </select>
      <button
        className="bg-teal-600 text-white rounded-lg py-2 w-full font-medium cursor-pointer mt-2 "
        onClick={() => {
          handleList({ name, amount, category });
          setName("");
          setAmount("");
          setCategory("");
        }}
      >
        Add Expense
      </button>
      </div>
    </>
  );
};

export default Form;
