import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import { InputBox } from './components'
import { useCurrencyInfo } from './hooks/useCurrencyInfo';

function App() {

  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("INR")
  const [to, setTo] = useState("USD")
  const [convertedAmount, setConvertedAmount] = useState(0)
  const currencyInfo = useCurrencyInfo(from)

  const options = currencyInfo ? Object.keys(currencyInfo) : []


  const swap = () =>{
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }

  const convert = () => {
    const rate = currencyInfo?.[to] ?? 0
    setConvertedAmount(amount * rate)
  }
  return (  
    <div style={{backgroundImage: `url('https://images.pexels.com/photos/7293788/pexels-photo-7293788.jpeg?_gl=1*1qe0tb7*_ga*MTMzMDc4ODMyNS4xNzcwNjA5NjQw*_ga_8JE65Q40S6*czE3NzA2MDk2MzkkbzEkZzEkdDE3NzA2MTAwMjYkajQyJGwwJGgw')`,}} className=' w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat'>
      <div className='w-full'>
        <div className='w-full max-w-md  mx-auto border border-gray-50 rounded-lg p-5 backdrop:blur-sm bg-white/30 '>
        <div className='bg-blue-600 rounded-lg mb-3 py-3'>
          <p className='text-4xl font-bold text-gray-300 text-center' >Currency Converter</p>
        </div>
          <form onSubmit={(e) => {e.preventDefault(); convert()}}>
            <div className='w-full mb-1'>
              <InputBox className='text-gray-900' label={from} amount={amount} currencyOptions={options} onCurrencyChange={(currency) => setFrom(currency)} selectCurrency={from} onAmountChange={(amount) => setAmount(amount)}/>

            </div>
            <div className='relative w-full h-0.5'>
              <button type='button' onClick={swap} className='absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5'>
                Swap 
              </button>
            </div>
            <div className='w-full mt-1 mb-4'>
              <InputBox label={to} amount={convertedAmount} currencyOptions={options} onCurrencyChange={(currency) => setTo(currency)} selectCurrency={to} amountDisable/>
            </div>
            <button type='submit' className='w-full bg-blue-600 text-white px-4 py-3 rounded-lg' >
              Convert {from.toUpperCase()} To {to.toUpperCase()}

            </button>
          </form>
        
        </div>

      </div>
      
    </div>
  )
}

export default App
