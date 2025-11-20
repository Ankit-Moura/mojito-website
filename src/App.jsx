
import './App.css'
import { gsap } from "gsap";

import { ScrollTrigger,  SplitText} from 'gsap/all'

gsap.registerPlugin(ScrollTrigger, SplitText)

function App() {


  return (
    <div className='h-screen flex-center'>
      <div className='text-3xl text-indigo-300 '>HELLO GSAP</div>
    </div>
  )
}

export default App
