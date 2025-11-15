import FrameDot from './FrameDot';
import useFrameArray from '../zustand/useFrameArray';
import PropTypes from 'prop-types';

const Frame = (props) => {

    const {selectedFrame , setSelectedFrame} = useFrameArray()

      const handleClickFrame = () => {
        setSelectedFrame(props.index)
        console.log("clicked " + selectedFrame);
      }
  return (
    <div className={`flex hover:border-blue-500  border-8 rounded-lg p-3 ${selectedFrame === props.index ? "border-blue-500" : "border-transparent"}`} onClick={handleClickFrame}>
      {props.frame.map((column, columnIndex) => (
      <div key={columnIndex} className='flex flex-col'>
        {column.map((dot, rowIndex) => (
          <FrameDot key={rowIndex} row={rowIndex}  column={columnIndex} Array={props.frame}/>
        ))}
      </div>
    ))}
  </div>
  )

}

Frame.propTypes = {
  frame: PropTypes.array.isRequired,
  index: PropTypes.number.isRequired
};

export default Frame
