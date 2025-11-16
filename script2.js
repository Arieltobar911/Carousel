export function addDots (index, elements){ // exports "addDots" function. needs index and elements parameters
  elements.forEach(() => { // for each elements inside index
    index.innerHTML += `<li class="dots"></li>`; // adds a li element with dots class
  })
};

export function sliding(elements, actualPosition, index){ // exports "sliding" function. needs elements, actual position and index parameters
  elements.forEach(element =>{ // for each elements
    element.style.transform = `translateX(-${actualPosition * e.offsetWidth}px)`; // translate horizontal by this source = actual position * element width  * -1(turns negative)
  })

  const dots = [...index.children]; // get dots elements (index's children)
  dots.forEach((dot, index) => { // for each dots 
    dot.style.backgroundColor = (index === actualPosition) ?  'blueviolet' : 'transparent'; // if index and actual position are same...
  }); // sets blueviolet background, else make it transparent background
};

// sorry for my bad english guys.