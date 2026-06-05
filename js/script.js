
const themeBtn=document.getElementById('themeBtn');
if(themeBtn){themeBtn.onclick=()=>document.body.classList.toggle('dark');}
window.onscroll=()=>{
 const b=document.getElementById('topBtn');
 if(b)b.style.display=window.scrollY>300?'block':'none';
};
function topPage(){window.scrollTo({top:0,behavior:'smooth'});}
function validateForm(){
 const n=document.getElementById('name').value.trim();
 const e=document.getElementById('email').value.trim();
 const m=document.getElementById('message').value.trim();
 if(!n||!e||!m){alert('Please complete all fields');return false;}
 alert('Message submitted successfully!');
 return false;
}
