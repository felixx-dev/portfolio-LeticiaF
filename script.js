// alternar ícone da barra de navegação
let iconemenu = document.querySelector('#icone-menu');
let navegacao = document.querySelector('.navegacao');

iconemenu.onclick = () => {
    iconemenu.classList.toggle('fa-xmark');
    navegacao.classList.toggle('active');
};

// link ativo das seções de rolagem
let sections = document.querySelectorAll('section');
let navlinks = document.querySelectorAll('header nav a');

window.onscroll = () =>{
    sections.forEach(sec =>{
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height){
            navlinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active')
            });
        };
    });


// cabeçalho fixo ao rolar
let header = document.querySelector('header');

header.classList.toggle('sticky', window.scrollY > 100);

// remova a barra de navegação ao clicar em algum link
    iconemenu.classList.remove('fa-xmark');
    navegacao.classList.remove('active');
};

// scroll de imagens
ScrollReveal({
    // reset: true,
    distance: '80px',
    duration: 2000,
    delay: 200
});

ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
ScrollReveal().reveal('.home-img, .servicos-container, .portfolio-box', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1, .sobre-img', { origin: 'left' });
ScrollReveal().reveal('.home-content p, .sobre-content', { origin: 'right' });

// animaçao digitando
const typed = new Typed('.multiple-text',{
    strings: ['Desenvolvimento FrontEnd','Cloud Computing (AWS)','UI/UX Design'],
    typeSpeed: 70,
    backSpeed: 45,
    backDelay: 400,
    loop: true
});