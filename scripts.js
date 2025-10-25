// Library
// React JS is a Library used for creating UI
// Libraries are very custumizable.
// Seperate library for seperate thing


//Framework
//- NextJS
//-Angular 
// You get everything inbuilt
// Not much customization

/*************************************** */

// 1. IMPORT & EXPORT

//console.log(a); // we will get error as a is defined in app.js

import a from './app.js' //default import
import {arr} from './app.js' //named import

console.log(a);
console.log(arr);


//2. Real DOM vs Virtual DOM

// Real DOM is the actual HTML DOM 
// (Problem- everthing will be re render while updating an element)
// Virtual DOM (copy of Real DOM)
// (changes will be done to that element(img) and do not re-render the webpage)
// 
/*********************************************************************************** */


// 3. JSX (HTML+JS)
// 
function Hero(){
    console.log('Hello Guys');
}
//call- Hero()
//call- <Hero/> both calling mthod will work

//4. Creating Folder In React
// --npm create vite (bundle tool)


