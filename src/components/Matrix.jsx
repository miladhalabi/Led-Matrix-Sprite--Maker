import { useState } from 'react';
import toast from 'react-hot-toast';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { BsCopy } from "react-icons/bs";
import Dot from './Dot';
import mdParolaParser from '../utils/mdParolaParser';
import useHandleFrame from '../zustand/useHandleFrame';
import useFrameArray from '../zustand/useFrameArray';


const Matrix = ({ containerRef }) => {
  const initArray = [
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
  ]


  const [nowArray, setNowArray] = useState(initArray);

  const [result, setResult] = useState("press Generate button!");

  const { setFrame } = useHandleFrame();

  const [isChecked, setIsChecked] = useState(false);

  const { frameArray, setFrameArray } = useFrameArray();

  const updateDotColor = (column, row) => {
    if (nowArray[column][row] === 0) {
      const newArray = [...nowArray];
      newArray[column][row] = 1;
      setNowArray(newArray);
    }
  };


  const handleToggle = () => {
    setIsChecked(!isChecked);
  };


  const addColumn = () => {
    const newArray = nowArray.concat([Array(nowArray[0].length).fill(0)]);
    setNowArray(newArray);
  };



  const removeColumn = () => {
    if (nowArray.length > 1) {
      const newArray = nowArray.slice(0, nowArray.length - 1);
      setNowArray(newArray);
    }
  }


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
    if (frameArray.length > 0 && newArray.length !== frameArray[0].length) {
      toast.error("Frames should have same number of columns");
    }
    else {
      frameArray.push(newArray);
      setFrameArray(frameArray);
      console.log(frameArray);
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
        <button className='w-32 sm:w-40 h-10 bg-green-400 rounded-md m-2 hover:bg-green-600' onClick={addColumn}>Add Column</button>
        <button className='w-32 sm:w-40 h-10 bg-green-400 rounded-md m-2 hover:bg-green-600' onClick={removeColumn}>Remove Column</button>
        <button className='w-32 sm:w-40 h-10 bg-blue-400 rounded-md m-2 hover:bg-blue-600' onClick={() => { setResult(mdParolaParser(frameArray)) }}>Generate</button>
        <button className='w-32 sm:w-40 h-10 bg-blue-400 rounded-md m-2 hover:bg-blue-600' onClick={SaveFrame}>Save</button>
        <button className='w-32 sm:w-40 h-10 bg-red-400 rounded-md m-2 hover:bg-red-600' onClick={() => { clearArray() }}>Clear</button>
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
      <div className='flex flex-row items-center'>
        <div className='p-4 m-4 min-w-20 max-w-sm sm:max-w-6xl text-wrap text-xl break-all overflow-auto  border-2 border-black rounded-md'>
          {result}
        </div>
        <CopyToClipboard text={result}>
          <BsCopy className='w-10 h-10 cursor-pointer' onClick={() => toast.success("Copied to clipboard")} />
        </CopyToClipboard>
      </div>


    </div>
  );
};
export default Matrix;
