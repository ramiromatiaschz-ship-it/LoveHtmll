document.querySelectorAll('.card').forEach(c=>{
c.addEventListener('mousemove',e=>{
const r=c.getBoundingClientRect();
const x=(e.clientX-r.left)/r.width-.5;
const y=(e.clientY-r.top)/r.height-.5;
c.style.transform=`perspective(900px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-8px)`;
});
c.addEventListener('mouseleave',()=>c.style.transform='translateY(0)');
});