import { useState } from 'react'
import SecondaryButton from '../components/common/SecondaryButton';
import Table from '../components/expense-list/Table';
import AddExpenseForm from '../components/expense-list/AddExpenseForm';
import Search from '../components/expense-list/Search';

const ExpenseList = ({}) => {
    const [AddExpense, setAddExpense] = useState(false);
    
    return (
        <div className='mt-8 space-y-4'>
            <div className='flex justify-end md:w-9/12 w-[95%] mx-auto'>
                <SecondaryButton text="+ Add Expense" onClick={()=>setAddExpense(!AddExpense)} />
            </div>
            <Search/>
            <Table />
            {AddExpense && (
                <div className="fixed inset-0 bg-background/50 flex justify-center items-center z-50">
                    <AddExpenseForm
                        setAddExpense={setAddExpense}
                    />
                </div>
            )}
        </div>
    )
}

export default ExpenseList