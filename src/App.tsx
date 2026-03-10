import { useState } from 'react'
import './App.css'

function GenerateMeme() {
  const [input, setInput] = useState("")

  function postNumber(){
    const validInput = input.trim();
    if (["1", "2", "3", "4"].includes(validInput)){
      setInput(validInput);
    } else {
      alert("Type a number from 1 to 4");
    }
  }

  function receiveMeme(){
    console.log("Your meme is:");
    switch(input){
      case "1":
        return <img src="/images/1.jpeg" alt="meme sobre TI" ></img>;
      case "2":
        return <img src="/images/2.jpg" alt="meme sobre TI"></img>;
      case "3":
        return <img src="/images/3.jpg" alt="meme sobre TI"></img>;
      case "4":
        return <img src="/images/cloud.jpg"></img>;
    }
  }

  function receiveMessage(){
    switch(input){
      case "1":
        return <p className="text-white flex items-center justify-center">Always good to remember clouds aren't just for rain...</p>;
      case "2":
        return <p className="text-white flex items-center justify-center">Just call Amazon and save you the trouble</p>;
      case "3":
        return <p className="text-white flex items-center justify-center">Weekends for relaxing are for amateurs</p>;
      case "4":
        return <p className="text-white flex items-center justify-center">I swear AWS isn't sponsoring us</p>;
    }
  }

  return (
    <>
      <div  className="flex gap-2 mb-4">
        <input
          className="p-2 border text-gray-200 bg-gray-600"
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />
             
        <div className="mx-auto mx-width-sm">
            {receiveMeme()}
        </div>
        <div className="text-lg">
           {receiveMessage()}
        </div>
      
      </div>
    </>
  )
}

export default function App(){
  return(
    
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      
      <h1 className="text-4xl font-bold">IT Meme generator</h1>
      
      <p>Being a software developer sometimes sucks. Click to find out the reason your code will break the next time</p>
      <GenerateMeme/>
    </div>
  
  );
}
