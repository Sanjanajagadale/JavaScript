num1 = document.querySelector("#num1")
num2 = document.querySelector("#num2")
result = document.querySelector("#result")
addition = document.querySelector("#addition")
substraction = document.querySelector("#substraction")
multiplication = document.querySelector("#multiplication")
division = document.querySelector("#division")



const calculator={
    addition:function(n1,n2){
        console.log(n1,n2)
        return n1+n2

    },




    substraction: function(){
        return this.n1 - this.n2

    },



    multiplication:function(n1,n2){
        console.log(n1,n2)
        return n1*n2

    },



    division:function(){
return this.n1 / this.n2
    }
    
}

addition.addEventListener('click', ()=>{
    n1=Number(num1.value)
    n2=Number(num2.value)
    res = calculator.addition(n1,n2)
    result.innerHTML = res
})


substraction.addEventListener('click',()=>{

    calculator.n1 = Number(num1.value);
    calculator.n2 = Number(num2.value);

    res = calculator.subtract();
    result.innerHTML = res;
})

multiplication.addEventListener('click', ()=>{
    n1=Number(num1.value)
    n2=Number(num2.value)
    res = calculator.multiplication(n1,n2)
    result.innerHTML = res
})

division.addEventListener('click',()=>{

    calculator.n1 = Number(num1.value);
    calculator.n2 = Number(num2.value);

    res = calculator.division();
    result.innerHTML = res;
})