/* contador namoro */

const inicioNamoro = new Date("2021-12-18T00:00:00") // ALTERE AQUI

function atualizarContador(){

const agora = new Date()
const diff = agora - inicioNamoro

const dias = Math.floor(diff/(1000*60*60*24))

const anos = Math.floor(dias/365)
const meses = Math.floor((dias%365)/30)
const diasRestantes = (dias%365)%30

const horas = agora.getHours()
const minutos = agora.getMinutes()

const texto = `${anos} anos, ${meses} meses e ${diasRestantes} dias`+
`\n${horas}h ${minutos}min`


document.getElementById("contador").innerText = texto

}

setInterval(atualizarContador,60000)

atualizarContador()


/* compartilhar whatsapp */

function compartilhar(){

const texto="Olha esse site especial que fiz para você ❤️"
const url=window.location.href

window.open(`https://wa.me/?text=${encodeURIComponent(texto+' '+url)}`,'_blank')

}


/* corações */

function criarCoracao(){

const heart=document.createElement('div')
heart.classList.add('heart')
heart.innerHTML='❤'

heart.style.left=Math.random()*100+'vw'
heart.style.animationDuration=(Math.random()*3+2)+'s'


document.body.appendChild(heart)

setTimeout(()=>{heart.remove()},5000)

}

setInterval(criarCoracao,350)
