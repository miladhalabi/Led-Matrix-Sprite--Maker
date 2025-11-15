import { useState, useEffect } from 'react';
import useHandleMouse from '../zustand/useHandleMouse';
import PropTypes from 'prop-types';

const Dot = (props) => {

  
  const [color, setColor] = useState("bg-black");
  
  const { isDown } = useHandleMouse();

  useEffect(() => {
    const handleTouchMove = (e) => {
      if (isDown === 'yes') {
        const touch = e.touches[0];
        const element = document.elementFromPoint(touch.clientX, touch.clientY);
        if (element && element.classList.contains('dot')) {
          const column = parseInt(element.getAttribute('data-column'), 10);
          const row = parseInt(element.getAttribute('data-row'), 10);
          props.updateDotColor(column, row);
        }
      }
    };

    window.addEventListener('touchmove', handleTouchMove);

    return () => {
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [isDown, props]);


  useEffect(() => {
    if (props.Array[props.column][props.row] === 1) {
      setColor("bg-red-500");
    } else {
      setColor("bg-black");
    }  
  }, [props.Array, props.column, props.row]);

  
  
  const colorHandling = () => {
    if (isDown === "yes" && color === "bg-black") {
      props.updateDotColor(props.column, props.row);
    }
  };

 
 
  const colorHandlingClick = () => {
    props.updateDotColor(props.column, props.row);
  };

  
  return (
    <div
      className={`dot w-8 h-8 sm:w-10 sm:h-10 ${color} ${props.isRounded ? "rounded-full" : "rounded-none"} transition-all duration-100  m-[1px]`}
      onMouseMove={colorHandling}
      onClick={colorHandlingClick}
      data-column={props.column}
      data-row={props.row}
    ></div>
  );

};

Dot.propTypes = {
  Array: PropTypes.array.isRequired,
  column: PropTypes.number.isRequired,
  row: PropTypes.number.isRequired,
  isRounded: PropTypes.bool.isRequired,
  updateDotColor: PropTypes.func.isRequired
};

export default Dot;
