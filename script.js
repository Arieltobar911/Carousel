import { addDots, sliding } from "./script2.js"; // never forget te .js , please
const carousels = document.querySelectorAll(".carousel"); // get all elements with carousel class

carousels.forEach(carousel => {
  const index = carousel.querySelector(".index"); // get all index class elements inside, for each carousels
  const elements = [...carousel.querySelector(".container").children]; // get children elements of all container class inside, for each carousels
  const [left, right] = [...carousel.querySelector(".controls").children]; // get left and right classes inside control class, for each carousels

  let actualPosition = 0; // the actual position

  addDots(index, elements); // call "addDots" function with index and elements lists as parameters
  sliding(elements, actualPosition, index); // call "sliding" function with elements, actualPosition and index as parameters

  right.addEventListener("click", ()=> { // adds click function to right
    if(actualPosition < elements.length - 1){ // if actual position is inferior to elements length - 1 (better reference of array elements by index)
      // source = position < elements length - 1
      actualPosition++; // adds 1 to actual position
      sliding(elements, actualPosition, index); // call "sliding" again
    }
  });

  left.addEventListener("click", ()=>{ // adds click function to left
    if(actualPosition > 0){ // if actual position is superior to 0...
      actualPosition--; // removes 1 to actual position
      sliding(elements, actualPosition, index); // call "sliding" again
    }
  });
});
