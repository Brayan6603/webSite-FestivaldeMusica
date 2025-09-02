document.addEventListener('DOMContentLoaded', () => {
    crearGaleria();
    fijarNavegacion();
    resaltarEnlace();
    scrollNav();
});

scrollNav = () => {
    const navLinks = document.querySelectorAll(".navegacion-principal a");
    navLinks.forEach(link =>{
        document.addEventListener("click", (e) =>{
            e.preventDefault();
            const sectionScroll = e.target.getAttribute("href");
            const section = document.querySelector(sectionScroll);
            section.scrollIntoView({behavior: "smooth"});
        })
    })
}

resaltarEnlace = () =>{
    document.addEventListener("scroll", () =>{
        const sections = document.querySelectorAll("section");
        const navLinks = document.querySelectorAll(".navegacion-principal a");

        let actual = " ";
        sections.forEach(section => {
            if(window.scrollY >= (section.offsetTop - section.clientHeight/3)){
                actual = section.id;
        }
        })

        navLinks.forEach(link =>{
            link.classList.remove("active");
            if(link.getAttribute("href") === "#" + actual){
                link.classList.add("active");
            }
        })
        
    })

}

fijarNavegacion = () => {
    const header = document.querySelector(".header");
    const sobreFestival = document.querySelector(".sobre-festival");
    
    document.addEventListener("scroll", function(){
        if(sobreFestival.getBoundingClientRect().bottom < 1){
            header.classList.add("fixed");
        } else{
            header.classList.remove("fixed");
        }

    })
}

crearGaleria = () =>{
    const CANTIDAD_IMAGENES = 16;
    const galeria = document.querySelector(".galeria-imagenes");

    for(let i = 1; i<=CANTIDAD_IMAGENES; i++){
        const img = document.createElement('PICTURE')
        img.innerHTML = `
            <source srcset="build/img/gallery/thumb/${i}.avif" type="image/avif">
            <source srcset="build/img/gallery/thumb/${i}.webp" type="image/webp">
            <img loading="lazy" width="200" height="300" src="build/img/gallery/thumb/${i}.jpg" alt="imagen galeria">
        `;
        img.addEventListener("click", () => mostrarImagen(i));
        
        galeria.appendChild(img);
    }
}

function mostrarImagen(j){
    //console.log(j);
   const img = document.createElement('PICTURE')
        img.innerHTML = `
            <source srcset="build/img/gallery/full/${j}.avif" type="image/avif">
            <source srcset="build/img/gallery/full/${j}.webp" type="image/webp">
            <img loading="lazy" width="200" height="300" src="build/img/gallery/full/${j}.jpg" alt="imagen galeria">
        `;
    //generar modal
    const modal = document.createElement("DIV");
    modal.classList.add("modal");
    //llamar f cerrarModal
    modal.onclick = cerrarModal; 
    modal.appendChild(img);
    //boton cerrar
    const botonCerrar = document.createElement("BUTTON");
    botonCerrar.classList.add("boton-cerrar");
    botonCerrar.textContent = "X";
    botonCerrar.onclick = cerrarModal;
    modal.appendChild(botonCerrar);
    //agregar al html
    const body = document.querySelector('body');
    body.classList.add("overflow-hidden")
    body.appendChild(modal);
    
}

cerrarModal = () =>{
    const modal = document.querySelector(".modal");
    modal.classList.add("fade-out");
    setTimeout(() => {
        modal?.remove()
        const body = document.querySelector('body');
        body.classList.remove("overflow-hidden")
    }, 700);;
}