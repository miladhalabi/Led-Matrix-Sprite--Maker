const mdParolaParser = (ArrayOfbinaryArray) => {
  // Process each frame in ArrayOfbinaryArray
  const hexStrings = ArrayOfbinaryArray.map(binaryArray => {
    // Process each row in the frame
    const hexRows = binaryArray.map(row => {
      const reversedRow = row.reverse();
      const binaryString = reversedRow.join('');
      const temp = parseInt(binaryString, 2);
      const decimalValue = temp.toString(16).toLowerCase().padStart(2, '0');
      reversedRow.reverse();
      return decimalValue;
    });
    // Join all rows for a single frame and return as a single string
    return hexRows.join(',');
  });

  // Join all frames with a comma separator
  const hexString = hexStrings.join(',');

  // Construct the final output string
  const fullstring = "anim," + ArrayOfbinaryArray.length  + ',' + ArrayOfbinaryArray[0].length  + "," + hexString;
  console.log(fullstring);
  return fullstring;
}

export default mdParolaParser;
