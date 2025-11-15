import { useEffect, useState } from 'react'
import { BsFillStopFill ,BsFillPlayFill } from "react-icons/bs";
import Frame from './Frame'
import useFrameArray from '../zustand/useFrameArray'

const FramesContainer = () => {
  const { setSelectedFrame, frameArray, setFrameArray } = useFrameArray();
  const [number, setNumber] = useState(0);
  const [startCounting, setStartCounting] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(100);

  useEffect(() => {
    let interval;
    if (startCounting) {
      interval = setInterval(() => {
        setNumber(prevCount => {
          if (prevCount < frameArray.length - 1) {
            return prevCount + 1;
          } else {
            return 0; // Reset to 0 when the end is reached
          }
        });
      }, animationSpeed);
    } 

    // Cleanup the interval on component unmount or when the animationSpeed changes
    return () => clearInterval(interval);
  }, [startCounting, animationSpeed, frameArray.length]);

  useEffect(() => {
    if (startCounting) {
      setSelectedFrame(number);
    }
  }, [number, startCounting, setSelectedFrame]);

  const Play = () => {
    setNumber(0); // Reset the count before starting
    setStartCounting(true);
  };

  const Stop = () => {
    setSelectedFrame("");
    setNumber(0);
    setStartCounting(false);
  };

  return (
    <div>
      <div className='ml-8 flex flex-col sm:flex-row items-center'>
        <button className='w-32 sm:w-40 h-10 bg-green-400 rounded-md m-2 hover:bg-green-600' onClick={() => setFrameArray([])}>Clear</button>
        <BsFillPlayFill className='w-10 h-10 m-2  hover:border-green-400 border-4 rounded-md' onClick={Play}/>
        <BsFillStopFill className='w-10 h-10 m-2  hover:border-red-400 border-4 rounded-md' onClick={Stop}/>
        <label className='m-2 text-lg  border-black border-4 p-2 rounded-lg'>
          Speed:
          <input className='ml-2 w-20' type="number" min="0" max="1000" value={animationSpeed} onChange={(e) => setAnimationSpeed(parseInt(e.target.value, 10))}/>
        </label>
      </div>
      <div className='p-4 mr-10 ml-10 min-w-20 min-h-56 border-4 border-black rounded-md overflow-auto'>
        <div className='flex flex-row items-center'>
          {frameArray.map((frame, index) => (
            <Frame key={index} frame={frame} index={index} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default FramesContainer;
