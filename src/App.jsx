import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
// component adalah, potongan potongan kecil user interface buat membangun sebuah tampilan aplikasi
function App() {
  const [count, setCount] = useState(0);

  // props = properties
  function Heading ({ isi, subtitle}){
    return (
      <div style={{textAlign: "left"}}>
          <h1>{isi}</h1>
        <p>{subtitle}</p>
      </div>
    )
  }

// function App(){



  return (
  <>
  <h1>Tes</h1>
  <h1>Tes</h1>
  <Heading isi="Ini heading di react" subtitle="React dengan vite"/>
  <Heading isi="React Enak" subtitle="React idolaku"/>
  <Heading isi="Javascript tidak bisa membeli lambo" subtitle="Chum is FUM"/>
  </>  
    
    // <>
    //   {/* <div>
    //     <a href="https://vite.dev" target="_blank">
    //       <img src={viteLogo} className="logo" alt="Vite logo" />
    //     </a>
    //     <a href="https://react.dev" target="_blank">
    //       <img src={reactLogo} className="logo react" alt="React logo" />
    //     </a>
    //   </div>
    //   <h1>Vite + React</h1>
    //   <div className="card">
    //     <button onClick={() => setCount((count) => count + 1)}>
    //       count is {count}
    //     </button>
    //     <p>
    //       Edit <code>src/App.jsx</code> and save to test HMR
    //     </p>
    //   </div>
    //   <p className="read-the-docs">
    //     Click on the Vite and React logos to learn more
    //   </p> */}
    // </>
  )
}

export default App
