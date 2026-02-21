import { useState } from "react"
import StartPage from "./startPage"
import Popup from "./Popup"
import letters  from "./lettersText"


function App() {
  const [showStart, setShowStart]=useState(true)
  const[selectedLetter,setSelectedLetter] =useState(null)

  if(showStart){
    return <StartPage onEnter={()=>setShowStart(false)}/>
  }
  return (
    <div className="container">
      <h1 className="title">For my love birdss❤️</h1>

      <Popup
        selectedLetter={selectedLetter}
        onClose={()=>setSelectedLetter(null)}
      />

      <div className="envelope-grid">
        {letters.map((letter) => (
          <div
            key={letter.id}
            className="envelope"
            onClick={() => setSelectedLetter(letter.id)}
          >
          <span className="envelope-text">
            {letter.label}
          </span>            
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
