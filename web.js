const ti=gsap.timeline()
ti.from("#left",{
    y:-20,
    durastion:2,

    opacity:0,
})
ti.from("#rigth a",{
    y:-20,
    durastion:2,

    opacity:0,
    stagger:0.4,
})
ti.from("#ferst",{
    x:-100,
    durastion:1.5,
    opacity:0,
})
ti.from("#second",{
    x:100,
    durastion:2,
    opacity:0,
},2.2)
ti.from(".rigth",{
    y:-100,
    durastion:1.5,
    opacity:0,
})
gsap.from('#projectname',{
    y:-20,
    durastion:1.5,
    opacity:0,
    scrollTrigger:{
       
        trigger:"#projectpage",
        start:"top 50%",
        scroller:"body"
    }
})
gsap.from('#boxtitel',{
    y:100,
    durastion:1.5,
    opacity:0,
    stagger:0.5,
     scrollTrigger:{
      
        trigger:"#projectpage",
        start:"top 50%",
        scroller:"body"
    }

})
gsap.from('.red',{
    x:-50,
    durastion:2,
    opacity:0,
    stagger:0.5,
     scrollTrigger:{
        trigger:"#servis #hade",
        start:"top 50%",
        scroller:"body"
    }
})
gsap.from('#sectionfrst1',{
    x:-100,
    durastion:2,
    opacity:0,
 stagger:0.2,
   scrollTrigger:{
      
        trigger:"#servis #sectionfrst1",
        start:"top 50%",
        scroller:"body"
    }
})
gsap.from('#sectionsacond2',{
    x:100,
    durastion:2,
    opacity:0,
  stagger:0.1,
    scrollTrigger:{
      
        trigger:"#servis #sectionsacond2",
        start:"top 60%",
        scroller:"body"
    }
})
gsap.from('#textbox .re1',{
    x:-50,
    opacity:0,
    stagger:0.1,
      scrollTrigger:{
    
        trigger:"#servis #sectionfrst1",
        start:"top 50%",
        scroller:"body"
    }
})
gsap.from('#textbox .rev1',{
    x:50,
    opacity:0,
    stagger:0.1,
      scrollTrigger:{
    
        trigger:"#servis #sectionsacond2",
        start:"top 60%",
        scroller:"body"
    }
})
gsap.from('#sectionfrst3',{
    x:-100,
    durastion:2,
    opacity:0,
 stagger:0.2,
   scrollTrigger:{
       
        trigger:"#servis #sectionfrst3",
        start:"top 50%",
        scroller:"body"
    }
})
gsap.from('#sectionsacond4',{
    x:100,
    durastion:2,
    opacity:0,
  stagger:0.1,
   scrollTrigger:{
   
        trigger:"#servis #sectionsacond4",
        start:"top 50%",
        scroller:"body"
    }
})
gsap.from('#textbox .re2',{
    x:-50,
    opacity:0,
    stagger:0.1,
      scrollTrigger:{
      
        trigger:"#servis #sectionfrst3",
        start:"top 50%",
        scroller:"body"
    }
})
gsap.from('#textbox .rev2',{
    x:50,
    opacity:0,
    stagger:0.1,
     scrollTrigger:{
    
        trigger:"#servis #sectionsacond4",
        start:"top 50%",
        scroller:"body"
    }
})
gsap.from('#secstionthard',{
    y:-50,
    opacity:0,
    stagger:0.1,
     scrollTrigger:{
  
        trigger:"#servis #secstionthard ",
        start:"top -5%",
        scroller:"body"
    }
})
gsap.from('#secstionthard .re',{
    x:-50,
    opacity:0,
    durastion:1,
    stagger:0.1,
      scrollTrigger:{
   
        trigger:"#servis #secstionthard ",
        start:"top -5%",
        scroller:"body"
    }
})
gsap.from('#log .re',{
    x:-50,
    opacity:0,
    durastion:1,
   stagger:0.2,
      scrollTrigger:{
  
        trigger:"#servis #log",
        start:"top 30%",
        scroller:"body"
    }
    
})


const lenis = new Lenis();
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);








