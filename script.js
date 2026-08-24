const prevbutton = document.getElementById('prev');
const nextbutton = document.getElementById('next');
const items = document.querySelectorAll('.item');
const dots = document.querySelectorAll('.ponto');
const numberindicator = document.querySelector('.numeros');
const list = document.querySelector('lista'); 

let ativo = 0;
const total = items.length;
let timer;

function update(direction) {
    document.querySelector('.item.ativo').classList.remove('ativo')
    document.querySelector('.ponto.ativo').classList.remove('ativo')

    if(direction > 0){
        ativo = ativo + 1

        if(ativo === total) {
            ativo = 0
        }
    }

    else if(direction < 0){
        ativo = ativo -1

        if(ativo < 0){
            ativo = total - 1
        }

    }

items[ativo].classList.add('ativo')
    dots[ativo].classList.add('ativo')

    numberindicator.textContent = String (ativo + 1).padStart(2,'0')
}

    clearInterval(timer)
    time = setInterval(() => {
        update(1)
    }, 5000);



prevbutton.addEventListener('click', () => {
    update(-1)
})
nextbutton.addEventListener('click', () => {
    update(1)
})