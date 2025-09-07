let display = document.getElementById("input")





// function calculate(){
//     if(display.value===""){
//         alert("Please enter a value")
//     }else{
//         let result=eval(display.value)
//         display.value=result
//     }
//     console.log(eval(display.value));

// }

function calculate(){
if (display.value === "") {
        alert("Please enter a value");
        
    }else{
        
            let result = Function(`use strict; return ( ${display.value } )`)();

            display.value = result;
            // Function('"use strict"; return (7*8+2)')();
        
    }
        display.value=display.value;
 
}








