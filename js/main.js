document.querySelector("#scroll").addEventListener("click", function(){
    console.log("Hello!");
    document.querySelector("#content").style.display = "flex";
    document.querySelector("#content").style.flexDirection = "column";
    
});
/* The code above, utilizing addEventListener was written with the help of the following resource: https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener
The resource served primarily as a reference which I used to write the function.
The code use style display was written with help from the following resource: https://www.w3schools.com/jsref/prop_style_display.asp. This was again for syntax for .style.display.
Code for flex-direction was written with help from the following resource: https://www.w3schools.com/jsref/prop_style_flexdirection.asp. This was used for syntax, as I didn't know what the keyword was for changing flex direction.
*/
