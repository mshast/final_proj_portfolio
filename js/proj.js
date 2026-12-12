let i = 0;
let title = "Projects"
function typewriter(){
    if(i < title.length){
        document.querySelector("#title3").innerHTML += title.charAt(i);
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


document.querySelector("#detailsGuard").addEventListener("click", function(){
    document.querySelector("#guard").showModal();
})

document.querySelector("#detailsDocs").addEventListener("click", function(){
    document.querySelector("#docs").showModal();
})

document.querySelector("#detailsNBA").addEventListener("click", function(){
    document.querySelector("#nba").showModal();
})


/* The code above was written with the help of the following resource: https://www.w3schools.com/html/html5_dialog.asp 
The resources provides a function that opens up the dialog box, which I modified slightly in order to fit the specific needs of this project.*/