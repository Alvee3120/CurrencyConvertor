import React, {useId} from 'react'

function Input({
    label,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions =[],
    selectCurrency = 'usd',
    amountDisable = false ,
    currencyDisable = false,
    classname ='',

}) {

    const amountInputId = useId()

    return (
    <>
    
    <div className={`bg-white p-3 rounded-lg text-sm flex ${classname}`}>
        <div className="w-1/2">
            <label htmlFor={amountInputId} className='text-black/40 mb-2 inline-block'>
                {label}
            </label>

            <input 
            id = {amountInputId}
            className='outline-none w-full bg-transparent py-1.5'
            type="number"
            placeholder='Amount'
            disabled = {amountDisable}
            value={amount}
            onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
            />
        </div>
        <div className='w-1/2 flex flex-wrap justify-end text-right '>

            <p className='text-black/40 mb-2 w-full '>Currency Type</p>

            <select 
            className='w-1/2 rounded-md px-3 py-2 bg-white border border-gray-300 text-sm text-gray-700 shadow-sm hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition disabled:cursor-not-allowed disabled:opacity-60'
            value={selectCurrency}
            onChange={(e)=> onCurrencyChange && onCurrencyChange(e.target.value)}
            disabled={currencyDisable}
            >
                 {

                    currencyOptions.map((currencyOption) => (
                        <option key = {currencyOption} value={currencyOption}>{currencyOption.toUpperCase()}</option>
                    ))

                 }


            </select>

           
        </div>
    </div>
    
    </>
  )
}

export default Input