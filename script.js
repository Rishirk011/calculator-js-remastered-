let x=document.querySelector(".input");
let one=document.querySelector(".one");
let btn=document.querySelectorAll("button");
let result=document.querySelector(".equal");
let keys=["1","2","3","4","5","6","7","8","9","0","+","-","*","/",".","%"];
let keyRes="=";
btn.forEach(bn=>{
    bn.addEventListener("click",()=>{
        x.value+=bn.innerText;  
    })
    result.addEventListener("click",()=>{
        evalFn();
    })
});
let del=document.querySelector(".del");

del.addEventListener("click",delChar);

let clear=document.querySelector(".clear");

clear.addEventListener("click",()=>{
    x.value="";
});
function evalFn(){
    x.value=eval(x.value);
}
function delChar(){
    x.value=x.value.slice(0,x.value.length-1);
}
document.addEventListener("keydown",()=>{
    keys.forEach(ele=>{
        if(event.key==ele){
            x.value+=ele;
        }
    })
    if(event.key=="Delete"){
        delChar();
    }
    if(event.key==="Enter"){
        x.value=eval(x.value);
    }
    if(event.key==keyRes){
        x.value=eval(x.value);
    }
});