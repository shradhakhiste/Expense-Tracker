import { PieChart, Pie, Cell, Tooltip ,Legend} from "recharts";

const Dashboard = ({ list }) => {
  let Data = [
    {
      name: "Food",
      value: list
        .filter((expense) => expense.category === "Food")
        .reduce((total, expense) => total + Number(expense.amount), 0),
    },
    {
      name: "Transport",
      value: list
        .filter((expense) => expense.category === "Transport")
        .reduce((total, expense) => total + Number(expense.amount), 0),
    },
    {
      name: "Other",
      value: list
        .filter((expense) => expense.category === "Other")
        .reduce((total, expense) => total + Number(expense.amount), 0),
    },
  ];
  return (
    <>
    <div className="flex flex-col items-center mt-8 gap-6">
      <PieChart width={500} height={400} outerRadius={150}>
        <Pie
          data={Data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
        >
          <Cell fill="#1D9E75" />
          <Cell fill="#534AB7" />
          <Cell fill="#D85A30" />
        </Pie>
        <Tooltip />
        <Legend/>
      </PieChart>
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 max-w-md mx-auto mt-2 flex justify-between items-center text-white">
        <span>Total:</span>
        <span className="text-teal-400">
          {list.reduce((total, expense) => total + Number(expense.amount), 0)}
        </span>
      </div>
      </div>
    </>
  );
};
export default Dashboard;
