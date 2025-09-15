

let slideindex=0;
function showslides() {
    let slides=document.getElementsByClassName("mySlides");
    let dots=document.getElementsByClassName("dot")
    for (let i=0;i<slides.length;i++){
        slides[i].style.display="none";
    }
    slideindex++;
    if(slideindex>slides.length){
        slideindex=1;
    }
    for(let i=0;i<dots.length;i++){
        dots[i].classList.remove("active");
    }
    slides[slideindex-1].style.display="block";
    dots[slideindex-1].classList.add("active");
    setTimeout(showslides,3000);

}
showslides();



function goToSection(sectionId) {
  if(sectionId) {
    const element = document.getElementById(sectionId);
    if(element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}





