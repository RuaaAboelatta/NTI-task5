var passInput = document.getElementById('pwd')
var lenghtVal = document.getElementById('length')
var symbolVal = document.getElementById('symbol')
var submitBtn = document.getElementById('btn')

passInput.addEventListener('input', function(){
    if(passInput.value.length >= 10){
        lenghtVal.className = 'text-success'

    }else{
        lenghtVal.className = 'text-danger'
    }
    let symbols = ['_','=','+','*','%']
    if(symbols.some(symbol => passInput.value.includes(symbol))){
        symbolVal.className = 'text-success'

    }else{
        symbolVal.className = 'text-danger'
    }
})

submitBtn.addEventListener('click', function(){
    if( lenghtVal.className === 'text-success' &&
        symbolVal.className === 'text-success' ){
        alert('signed in successfully')
    }else{
        alert('password is not valid')
    }
})

setTimeout(function(){
    document.body.className = 'bg-dark'
    
}, 10000)