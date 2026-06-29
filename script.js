let calculations = localStorage.getItem('calculation') || '';
displayCalculation();
function updateCalculation(value) {
    calculations += value;
    sync();
}

function displayCalculation(){
    document.querySelector('.js-ans').innerHTML=calculations;
}

function sync(){
    displayCalculation();
    localStorage.setItem('calculation', calculations);
}

function handleKeyboard(event){
    const key=event.key;
    if(!isNaN(key) || key==='+' || key==='-' || key==='/' || key==='*') updateCalculation(key);
    else if(key==='Enter'){
        try{
            calculations=eval(calculations);
            sync();
        }catch{
            calculations='Error';
            sync();
        }
    }else if(key==='Backspace') {
        calculations=calculations.slice(0,-1);
        sync();
    }
    else if(key==='Escape') {
        calculations="";
        sync();
        localStorage.removeItem('calculation');
    }
}

document.addEventListener("keydown",handleKeyboard);