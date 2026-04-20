const numerosPares = [];
const numerosImpares =[];

for (let i = 1; i <= 100; i++) {
    if(i % 2=== 0){
        numerosPares.push(i);
    }else{
        numerosImpares.push(i);
    }

}
console.log(numerosPares);
console.log(numerosImpares);