const cursor=document.querySelector(".cursor")

document.addEventListener("mousemove",(e)=>{

cursor.style.top=e.clientY+"px"
cursor.style.left=e.clientX+"px"

})

gsap.from(".hero-text h1",{
opacity:0,
y:50,
duration:1
})

gsap.from(".hero-text h2",{
opacity:0,
y:50,
delay:0.3,
duration:1
})

gsap.from(".hero-text p",{
opacity:0,
y:50,
delay:0.6,
duration:1
})

gsap.from(".hero-img",{
opacity:0,
x:100,
duration:1
})