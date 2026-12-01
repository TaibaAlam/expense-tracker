import React from 'react'
import { FaRupeeSign, FaWallet } from 'react-icons/fa'
import { FiTrendingUp } from 'react-icons/fi'

const ExpenseTile = ({ title, expense }) => {
  return (
    <div className="
        relative overflow-hidden w-[49%]
        flex flex-col justify-between
        rounded-2xl p-5 tile">

      {/* Decorative circle */}
      <div className="absolute -right-8 -top-8
                      w-32 h-32 rounded-full
                      bg-brand-300/40" />

      {/* Icon */}
      <div className="relative flex justify-between items-center">
        <div className="bg-muted/50 p-3 border border-border-theme/30 rounded-xl shadow-sm">
          <FaWallet className="text-brand-300" size={24} />
        </div>

        <FiTrendingUp className="text-green-600" size={20} />
      </div>

      {/* Expense Details */}
      <div className="relative">
        <p className="text-card-foreground text-sm font-medium my-2">
          {title}
        </p>

        <div className="flex items-center text-brand-300
                        font-bold text-3xl">
          <FaRupeeSign size={23} className="mr-1" />
          {Number(expense || 0).toLocaleString('en-IN')}
        </div>

        <p className="text-card-foreground text-xs mt-3">
          Your spending overview
        </p>
      </div>

    </div>
  )
}

export default ExpenseTile