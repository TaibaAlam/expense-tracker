import { useEffect, useState } from "react"
import Navbar from "./components/common/Navbar";
import { Route, Routes } from "react-router-dom";
import ExpenseList from "./pages/ExpenseList";
import { useSelector,useDispatch } from "react-redux";
import { setData, setTotal } from "./features/Slice";
import DashboardPage from "./pages/DashboardPage";

function App() {
    const [theme, setTheme] = useState("light");

    useEffect(() => {
        document.documentElement.classList.toggle(
            "dark",
            theme === "dark"
        );

    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === "light" ? "dark" : "light");
    };

    /*const [data,setData] = useState([]);*/
    const data = useSelector((state) => state.data);
    //const [total,setTotal] = useState(0)
    const [all,setAll] = useState([]);
    const dispatch = useDispatch();

    let keys = Object.keys(localStorage);

    useEffect(()=>{

        let updatedData =[];
        let val = 0;
        keys.map((key)=>{
            updatedData = [...updatedData,JSON.parse(localStorage.getItem(key))];
            updatedData.sort((a,b)=> a.Id - b.Id);
            val = val + JSON.parse(localStorage.getItem(key)).amount;
        })
        dispatch(setData(updatedData));

        dispatch(setTotal(updatedData));
        
    },[])

    useEffect(()=>{
        let val = 0;
        for (let i = 0; i < data.length; i++){
            val = val + data[i]['amount'];
        }
        //setAll(data);
        dispatch(setTotal(data));
        //console.log(total)
    },[data])

    return (
        <div>
            <Navbar theme={theme} toggleTheme={toggleTheme}/>

            <Routes>
                <Route
                    path="/"
                    element={<DashboardPage />}
                />
                
                <Route
                    path="/expense-list"
                    element={<ExpenseList /*key={data.Id} data ={data} setData={setData}*//>}
                />
            </Routes>
        </div>
    )
}

export default App

