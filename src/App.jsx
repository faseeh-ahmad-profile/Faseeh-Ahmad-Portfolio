import './App.css'
import { useTypewriter ,Cursor } from 'react-simple-typewriter'

export default function App() {
  
  const [effectText] = useTypewriter({
    words: ['C.E.O RTX Web Developer','Software Engeenier', 'Web Developer', 'Freelancer', 'Wordpress Developer', 'Leet-Coder','Student'],
    loop: {},
    typespeed:100,
    onLoopDone: () => console.log(`loop completed after 3 runs.`)
  })
return (
<div className="h-screen bg-[url('./img/hero.jpg')] bg-cover flex custom-cursor">
  
  <div className="w-1/2 h-screen m-0 border-spacing-0">
    <div className="h-1/2 w-2/3 mx-16 my-16">
      <h1 className="text-6xl text-white font-semibold mt-1">Hi!</h1>
      <h1 className="text-5xl text-white font-semibold mt-6 ">I'm Faseeh Ahmad</h1>
      <h2 className="text-3xl text-cyan-200 font-bold mt-1">{effectText}</h2>
    </div>
    <div className="cursor-dot w-1/4 pt-2">
    <div className="flex flex-row justify-start items-center mt-3">
      <div class="bg-white h-6 animate-by-out-in animate-by-out-in-L"></div>
      <div
        className="bg-blue-600 h-11 w-12 rounded-full relative right-1 flex justify-center align-middle LinkedIn overflow-hidden ">
        <img
          src="https://th.bing.com/th?id=ODLS.c1b94e26-52d8-4d85-8faf-a367583929ce&w=32&h=32&qlt=90&pcl=fffffc&o=6&pid=1.2"
          alt="" /> </div>
    </div>

    <div className="flex flex-row justify-start items-center mt-3">
      <div class="bg-white h-6 w-1 animate-by-out-in animate-by-out-in-U"></div>
      <div
        className="bg-slate-800 h-11 w-12 rounded-full relative right-1 flex justify-center align-middle Upwork overflow-hidden ">
        <img
          src="https://th.bing.com/th?id=ODLS.98480459-91d7-461f-b5c7-7bff17c9b4d7&w=32&h=32&qlt=92&pcl=fffffa&o=6&pid=1.2"
          alt="" /> </div>
    </div>
    <div className="flex flex-row justify-start items-center mt-3">
      <div class="bg-white h-6 w-1 animate-by-out-in animate-by-out-in-G"></div>
      <div
        className="bg-slate-800 h-11 w-12 rounded-full relative right-1 flex justify-center align-middle Gmail overflow-hidden ">
        <img
          src="https://th.bing.com/th?id=ODLS.112e55dc-4008-476c-bb39-88b4f8adb808&w=32&h=32&qlt=90&pcl=fffffc&o=6&pid=1.2"
          alt="" /> </div>
    </div>
  </div>
  </div>
  <div className="w-1/2 h-screen m-0 border-spacing-0">
    <div className="flex justify-center items-center h-screen flex-col">
      <img className="rounded-full w-64 h-64 text- cursor-none" src="src\img\1 (5).jpg" alt="profile_image" />
      <h1 className="text-white font-bold text-5xl mt-10"> Faseeh Ahmad</h1>
      <p className="text-white text-lg font-normal mt-2">CEO RTX Web Solutions</p>
    </div>
  </div>
</div>
)
}