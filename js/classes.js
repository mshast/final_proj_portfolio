document.querySelector("#details280").addEventListener("click", function(){
    document.querySelector("#eecs280").showModal();
})

document.querySelector("#details203").addEventListener("click", function(){
    document.querySelector("#eecs203").showModal();
})

document.querySelector("#details281").addEventListener("click", function(){
    document.querySelector("#eecs281").showModal();
})

document.querySelector("#details370").addEventListener("click", function(){
    document.querySelector("#eecs370").showModal();
})

document.querySelector("#details100").addEventListener("click", function(){
    document.querySelector("#engr100").showModal();
})

document.querySelector("#details338").addEventListener("click", function(){
    document.querySelector("#si338").showModal();
})

/* The code above was written with the help of the following resource: https://www.w3schools.com/html/html5_dialog.asp 
The resources provides a function that opens up the dialog box, which I modified slightly in order to fit the specific needs of this project.*/

let i = 0;
let title = "Favorite Classes"
function typewriter(){
    if(i < title.length){
        document.querySelector("#title2").innerHTML += title.charAt(i);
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