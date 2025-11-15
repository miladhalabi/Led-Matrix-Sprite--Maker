import { useState , useEffect }  from 'react'
import PropTypes from 'prop-types';

const FrameDot = (props) => {

  
    const [color, setColor] = useState("bg-black");  
  
  
    useEffect(() => {
      if (props.Array[props.column][props.row] === 1) {
        setColor("bg-red-500");
      } else {
        setColor("bg-black");
      }  
    }, [props.Array, props.column, props.row]);
    
    return (
      <div
        className={`w-4 h-4 sm:w-5 sm:h-5 ${color}  m-[1px]`}
      ></div>
    );
 
  };

  FrameDot.propTypes = {
    Array: PropTypes.array.isRequired,
    column: PropTypes.number.isRequired,
    row: PropTypes.number.isRequired
  };

  export default FrameDot
