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


let i = 0;
let title = "Hi, I'm Mihir!"
function typewriter(){
    if(i < title.length){
        document.querySelector("#title1").innerHTML += title.charAt(i);
        ++i;
        setTimeout(typewriter, 100);
    }    
}

window.addEventListener("load", typewriter);



/* 
The code above was written with the help of the following resources: https://www.w3schools.com/howto/howto_js_typewriter.asp, https://developer.mozilla.org/en-US/docs/Web/API/Window/load_event
This tutorial from W3Schools shows how to create a typewriter-like effect on text, which I used anc modified to fit the needs of this project.
The second tutorial was to help with determining what event was needed for an eventListener to toggle the animation whenever a page loads.
*/