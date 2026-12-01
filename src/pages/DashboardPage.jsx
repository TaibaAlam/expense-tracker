import React, { useEffect, useState } from 'react'
import { useSelector } from "react-redux";;
import ExpenseTile from '../components/dashboard/ExpenseTile';
import PieChart from '../components/dashboard/PieChart';
import LineChart from '../components/dashboard/LineChart';
import BarChart from '../components/dashboard/BarChart';
import { category } from '../data';

const DashboardPage = () => {
  const newData = useSelector((state) => state.data);
  const [month, setMonth] = useState([{name: "January", amount: 0}, {name: "February", amount: 0}, {name: "March", amount: 0}, {name: "April", amount: 0}, {name: "May", amount: 0}, {name: "June", amount: 0}, {name: "July", amount: 0}, {name: "August", amount: 0}, {name: "September", amount: 0}, {name: "October", amount: 0}, {name: "November", amount: 0}, {name: "December", amount: 0}]);
  const [monthAmount, setMonthAmount] = useState([]);
  const [name, setName] = useState("");
  const [newArr, setNewArr] = useState([]);
  const [pieArr, setPieArr] = useState(category());
//useMemo, different maps for month category and yearly,
    const handlePie = () => {
      let My = category();
      console.log(My);

      newData.map((data) => {
       if(name != ""){
                let date = new Date(name).toLocaleDateString("en-GB",{ 
                  day: "2-digit", 
                  month: "long"
                });
                let date2 = new Date(data.Id).toLocaleString("en-GB",{
                  day: "2-digit",
                  month: "long"
                });
                let index = My.findIndex((cat) => data.category == cat.name && date == date2)
                if(index !== -1){
                      My[index].amount += parseInt(data.amount);
                }
        }
        else{
          let index = My.findIndex(
            (cat) => cat.name === data.category
        );

        if(index !== -1){
            My[index].amount += Number(data.amount);
        }
        }

      })
      if(name !== ""){
        setNewArr(My);
      }
      else{
        setPieArr(My);
      }
    }

    /*const handleDoughNut = () => {
      let MyArr = [];
      categories.map((cat) => {
          let amount = 0;
          newData.forEach((data) => {
            if(name != ""){
                let date = new Date(name).toLocaleDateString("en-GB",{ 
                  day: "2-digit", 
                  month: "long"
                });
                let date2 = new Date(data.Id).toLocaleString("en-GB",{
                  day: "2-digit",
                  month: "long"
                });
                
                if(data.category == cat.label && date == date2){
                      amount += parseInt(data.amount);
                }
            }
            else{
                if(data.category == cat.label){
                    amount += parseInt(data.amount);
                }
            }
          })
          MyArr.push({amount: amount}); 
      });

      if(name !== ""){
        setNewArr(MyArr);
      }
      else{
        setArr(MyArr);
      }
    }
*/
  useEffect(() => {
    handlePie();

    const months = month.map((mon) => ({
        name: mon.name,
        amount: 0
    }));

    newData.forEach((data) => {
    let date = new Date(data.Id).toLocaleString("en-GB", { month: "long"});
    let index = months.findIndex((mon) => mon.name === date);
    if(index !== -1){
        months[index].amount += Number(data.amount);
    }
    })
    console.log(month);
    setMonth(months);

    const total = months.reduce(
        (sum, mon) => sum + mon.amount, 0
    );

    const average = total / 12;

    setMonthAmount([average, total]);

  },[newData]);

  useEffect(() => {
    handlePie();
  },[name])


  return (
    <div className='flex flex-col gap-3 px-3 mx-5 my-10'>
      <div className='flex gap-3'>
        <PieChart arr={pieArr} />
        <div className='flex flex-col w-2/3 gap-2'>
            <div className='flex flex-row justify-between p-2'>
              <ExpenseTile title='Average Monthly Expense' expense={monthAmount[0]} />
              <ExpenseTile title='Total Yearly Expense' expense={monthAmount[1]} />
            </div>

            <LineChart month={month} monthAmount={monthAmount} />
        </div>
      </div>

      <div className='rounded-xl m-2 p-3 tile'>
        
        <div>
          <input type="date" value={name} onChange={(e) => setName(e.target.value)}
                className='
                    bg-white
                    text-gray-700
                    border border-gray-300
                    rounded-xl
                    px-3 py-2
                    text-sm
                    font-medium
                    shadow-sm
                    outline-none
                    cursor-pointer
                    hover:border-brand-300
                    focus:ring-2
                    focus:ring-brand-300/30
                    focus:border-brand-300
                    transition-all'
          />
          <p className='text-s text-gray-500 mt-2 ml-1'>
            Select a date to view your expense breakdown by category.
          </p>
        </div>
        <BarChart newArr={newArr}/>
      </div>
    </div>
  )
}

export default DashboardPage