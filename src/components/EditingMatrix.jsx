import { useEffect, useState, useMemo } from 'react';
import toast from 'react-hot-toast';
import Dot from './Dot';
import useHandleFrame from '../zustand/useHandleFrame';
import useFrameArray from '../zustand/useFrameArray';


const EditingMatrix = ({ containerRef }) => {
  const initArray = useMemo(() => [
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
  ], []);


  const {frameArray , setFrameArray ,selectedFrame , setSelectedFrame} = useFrameArray();

  const [nowArray, setNowArray] = useState(initArray);

  const [result] = useState("press Generate button!");
  
  const { setFrame } = useHandleFrame();

  const updateDotColor = (column, row) => {
    if (nowArray[column][row] === 0) {
      const newArray = [...nowArray];
      newArray[column][row] = 1;
      setNowArray(newArray);
    }
  };
  
  const [isChecked, setIsChecked] = useState(false);
  
  useEffect(() => {
    console.log("frameArray:", frameArray);
    console.log("selectedFrame:", selectedFrame);
    if (frameArray.length > 0 && selectedFrame !== null && frameArray[selectedFrame]) {
      setNowArray(frameArray[selectedFrame]);
    } else {
      setNowArray(initArray);
    }
    console.log("nowArray updated:", nowArray);
  }, [frameArray, selectedFrame, initArray, nowArray]);
  
  const handleToggle = () => {
    setIsChecked(!isChecked);
  };




  const clearArray = () => {
    const rows = nowArray.length;
    const columns = nowArray[0].length;
    setNowArray(
      Array.from({ length: rows }, () => Array(columns).fill(0))
    );
  };


  const SaveFrame = () => {
    const newArray = nowArray.map(row => [...row]);
    setFrame(newArray);
    if (frameArray.length > 0 && newArray.length !== frameArray[frameArray.length - 1].length) {
      toast.error("Frames should have same number of columns");
    }
    else {
      frameArray[selectedFrame] = newArray;
      setFrameArray(frameArray);
      console.log(frameArray);
    }
  }
  const DeleteFrame = () => {
    console.log("selectedFrame: " + selectedFrame);
    console.log(frameArray);
    console.log("frameArray length: " + frameArray.length);
    console.log("frameArray selected frame: " + frameArray[selectedFrame + 1]);
  
    if (frameArray[selectedFrame + 1] === undefined) {
      console.log("test");
    }
  
    if (frameArray.length > 1) {
      // Use splice to remove the selected frame and shrink the array
      frameArray.splice(selectedFrame, 1);
      setFrameArray([...frameArray]);  // Ensure state is updated by using a new array reference
  
      // Adjust the selected frame index based on the remaining frames
      if (frameArray[selectedFrame] !== undefined) {
        console.log("++");
        setSelectedFrame(selectedFrame);  // Stay at the same index if a valid frame exists
      } else {
        console.log("--");
        setSelectedFrame(selectedFrame - 1);  // Move to the previous frame if no frame exists at the same index
      }
    }
  }
  

  return (
    <div className='flex flex-col items-center'>
      <div className='flex m-3' style={{ touchAction: 'none' }}>
        {nowArray.map((column, columnIndex) => (
          <div key={columnIndex} className='flex flex-col'>
            {column.map((dot, rowIndex) => (
              <Dot key={rowIndex} row={rowIndex} column={columnIndex} Array={nowArray} isRounded={isChecked} updateDotColor={updateDotColor} />
            ))}
          </div>
        ))}
      </div>
      <div className='flex flex-col sm:flex-row justify-center'>
        <button className='w-32 sm:w-40 h-10 bg-blue-400 rounded-md m-2 hover:bg-blue-600' onClick={SaveFrame}>Save</button>
        <button className='w-32 sm:w-40 h-10 bg-red-400 rounded-md m-2 hover:bg-red-600' onClick={() => { clearArray() }}>Clear</button>
        <button className='w-32 sm:w-40 h-10 bg-red-400 rounded-md m-2 hover:bg-red-600' onClick={DeleteFrame}>Delete</button>
        <button className='w-32 sm:w-40 h-10 bg-green-400 rounded-md m-2 hover:bg-green-600' onClick={() => {setSelectedFrame("")}}>Done</button>
        <div className='flex justify-center'>
          <label className="inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              value=""
              className="sr-only peer"
              checked={isChecked}
              onChange={handleToggle}
            />
            <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none 
              peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800
                rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full
                rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white
                after:content-[''] after:absolute after:top-[2px] after:start-[2px]
              after:bg-white after:border-gray-300 after:border after:rounded-full
                after:h-5 after:w-5 after:transition-all dark:border-gray-600
              peer-checked:bg-blue-600">
             </div>
          </label>
        </div>
      </div>
      <div className='p-4 m-4 min-w-20 max-w-sm sm:max-w-lg text-wrap text-xl break-all  border-2 border-black rounded-md'>
        {result}
      </div>
    </div>
  );
};
export default EditingMatrix;
