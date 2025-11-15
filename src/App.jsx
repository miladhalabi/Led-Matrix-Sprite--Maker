import { Toaster } from 'react-hot-toast';
import './App.css'
import Matrix from './components/Matrix'
import EditingMatrix from './components/EditingMatrix'
import useHandleMouse from './zustand/useHandleMouse'
import useFrameArray from './zustand/useFrameArray'
import FramesContainer from './components/FramesContainer'
function App() {

  const {setIsDown} = useHandleMouse()
  const {selectedFrame} = useFrameArray();
  return (
    <>
      <div 
        className='flex flex-col items-center w-full' 
        onMouseDown={async () => await setIsDown("yes")}
        onMouseUp={async () => await setIsDown("no")}
        onTouchStart={async () => await setIsDown("yes")}
        onTouchEnd={async () => await setIsDown("no")}
      >
        {selectedFrame === "" ? <Matrix /> : <EditingMatrix />}
      </div>
      <div>
        <FramesContainer />
      </div>
      <Toaster />
    </>
  );
};

export default App