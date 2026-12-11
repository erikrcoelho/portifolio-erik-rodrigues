var ficha = document.getElementById('ficha')
var btn = document.getElementById('btn')
btn?.addEventListener('click', clicar)
function clicar(event){
    event.preventDefault();
    if (!ficha) return;
    if (ficha.style.display === 'block'){
        ficha.style.display = 'none'
    } else{
        ficha.style.display = 'block'
    }
}

const botaoTema = document.getElementById("mudartema")
const corpo = document.body
if (localStorage.getItem("tema") === "claro"){
    corpo.classList.remove("escuro")
}

botaoTema.addEventListener("click", (e) => {
    e.preventDefault()
    corpo.classList.toggle("escuro")

    const temaAtual = corpo.classList.contains("escuro") ? "escuro" : "claro"
    localStorage.setitem("tema", temaAtual)
})