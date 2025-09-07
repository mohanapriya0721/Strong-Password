import React, { useState } from 'react'

const PasswordGenerator = () => {
    const [length,setLength] = useState(8);
    const [includeUppercase, setIncludeUppercase] = useState(true);
    const [includeLowercase, setIncludeLowercase] = useState(true);
    const [includeNumbers, setIncludeNumbers] = useState(true);
    const [includeSymbols, setIncludeSymbols] = useState(true);
    const [password, setPassword] = useState("");

    const generatePassword = () => {
      let charset = "";
      if (includeUppercase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      if (includeLowercase) charset += "abcdefghijklmnopqrstuvwxyz";
      if (includeNumbers) charset += "0123456789";
      if (includeSymbols) charset += "!@#$%^&*()_+=-";
      let generatePassword = "";
      for (let i=0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charset.length);
        generatePassword += charset[randomIndex];  
     }
     setPassword(generatePassword);
    };
     
    const copyToClipboard = () => {
        navigator.clipboard.writeText(password);
    }


  return (
    <div className='p-3 max-w-xl rounded-2xl bg-white shadow-xl '>
      <h2 className='text-xl font-bold ml-3 mb-5 text-blue-400 uppercase text-center '>Strong Password Generator</h2>
      <div className="m-2">
        <label htmlFor='num'className='font-bold'>Password Length:</label>
        <input type='number' id='num' value={length} onChange={(e) => setLength(parseInt(e.target.value))} className='block w-full p-1 border-1 border-gray-300 rounded-lg mr-2'/>
      </div>
      <div className="flex m-2 ml-3">
        <input type='checkbox' id='upper' checked={includeUppercase} onChange={(e) => setIncludeUppercase(e.target.checked)} className='mr-2'/>
        <label htmlFor='upper'>Include Uppercase</label>
      </div>
      <div className="flex m-2 ml-3">
        <input type='checkbox' id='lower' checked={includeLowercase} onChange={(e) => setIncludeLowercase(e.target.checked)} className='mr-2'/>
        <label htmlFor='lower'>Include Lowercase</label>
      </div>
      <div className="flex m-2 ml-3">
        <input type='checkbox' id='numbers' checked={includeNumbers} onChange={(e) => setIncludeNumbers(e.target.checked)} className='mr-2'/>
        <label htmlFor='numbers'>Include Numbers</label>
      </div>
      <div className="flex m-2 ml-3">
        <input type='checkbox' id='symbol' checked={includeSymbols} onChange={(e) => setIncludeSymbols(e.target.checked)} className='mr-2'/>
        <label htmlFor='symbol'>Include Symbol</label>
      </div>
      <button onClick={generatePassword} className='px-2 py-1 m-2 ml-3 border-none rounded-lg bg-blue-500 hover:bg-blue-600 text-white cursor-pointer'>Generate Password</button>
      <div className="flex m-2 mt-3 ml-3 ">
        <input type='text' readOnly value={password} className='flex-1 border-1 outline-none border-gray-300 mr-2 rounded-lg'/>
        <button onClick={copyToClipboard} className='px-2 py-1 border-1 bg-green-700 rounded-lg text-white'>Copy</button>
      </div>
    </div>
  )
}

export default PasswordGenerator
