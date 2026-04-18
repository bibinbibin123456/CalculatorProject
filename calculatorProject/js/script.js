function add(){
    let number1= Number(document.getElementById('num1').value)
    let number2= Number(document.getElementById('num2').value)
    let Result =number1+number2
    document.getElementById('result').innerText='Result ='+Result;
}

function sub(){
    let number1= Number(document.getElementById('num1').value)
    let number2=Number(document.getElementById('num2').value)
    let Result=number1-number2
    document.getElementById('result').innerText='Result= '+Result
}
function multiply(){
    let number1= Number(document.getElementById('num1').value)
    let number2=Number(document.getElementById('num2').value)
    let Result=number1*number2
    document.getElementById('result').innerText='Result= '+Result
}
function division(){
    let number1= Number(document.getElementById('num1').value)
    let number2=Number(document.getElementById('num2').value)
    if(number2==0){
        document.getElementById('result').innerText='Cannot divide by zero'
    }
    let Result=number1/number2
    document.getElementById('result').innerText='Result= '+Result
}
function square(){
    let number1= Number(document.getElementById('num1').value)
    let Result=number1*number1
      document.getElementById('result').innerText='Result= '+Result

   
}
function cube(){
    let number1= Number(document.getElementById('num1').value)
    let Result=number1*number1*number1
      document.getElementById('result').innerText='Result= '+Result

   
}
