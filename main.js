var x=document.getElementById("btn")
var t=document.getElementById("ko")
x.addEventListener("click",function(){
    t.style.display="block"
})
x.addEventListener("dblclick",function(){
    t.style.display="none"
})
let bt=document.getElementById("btn")
let c=document.getElementById("con")
bt.addEventListener("click",function(){
let pss=document.getElementById("pass").value
let cpss=document.getElementById("cpass").value
if(pss===cpss)
{

    c.innerHTML="created"
    c.style.color="green"
}
else{
    c.innerHTML="password doesnot match"
    c.style.color="red"
}
})
