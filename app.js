//for loop
for(let h =1; h<=10; h++){
    console.log(h);
}

//

for(let c =2; c<=20; c+=2){
    console.log(c);
}

//
total = 0;
for(let a =1; a<=100; a++){
    total = total+a;
}
console.log(total);

//

const num = prompt("یک عدد بنویس تا ضرب زبانی ان را ببینید");
for(let g = 1; g<=10; g++){
    console.log(g + "*" +num + "=" + g*num);
}
const number = 7;
for(let e =1; e<=10; e++){
    console.log(e + "*" + number + "=" + e*number);
}

//

for(let t = 20; t>= 1; t--){
    console.log(t);
}


//

for(let z =1; z<= 50; z++){
    if(z % 5 ===0){
        console.log(z);
    }
}

let rows = 5;
let stars = "";
for(let f = 1; f<=rows; f++){
    stars += "*";
    console.log(stars);
}