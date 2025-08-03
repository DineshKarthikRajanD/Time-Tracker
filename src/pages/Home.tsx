import React, { useState } from "react";
import TimeForm from "@/components/TimeForm";
import TimeChart from "@/components/TimeChart";

const Home = () => {
  const [data, setData] = useState<{ activity: string; hours: number }[]>([]);

  const handleAdd = (activity: string, hours: number) => {
    setData((prev) => [...prev, { activity, hours }]);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 rounded shadow bg-white space-y-6">
      <h2 className="text-2xl font-bold">⏳ Time Tracker</h2>
      <TimeForm onAdd={handleAdd} />
      <TimeChart data={data}/>
    </div>
  );
};

export default Home;
