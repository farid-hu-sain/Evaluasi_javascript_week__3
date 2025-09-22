function bagi(a,b) {
try {
    if (b !== 0){
         console.log(a / b)
    } else {
        console.error("tidak bisa dibagi nol");        
    }
} catch (e) {
    console.log(e);
    
}}

bagi(10,0)
bagi(10,2)