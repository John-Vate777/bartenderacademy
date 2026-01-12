var xpFill = document.querySelector(".xp-fill")
var xpText = document.querySelector("#xp-text")
var xpTextContent = xpText.textContent

let btnLessons = document.querySelector("#btnLessons")
let btnRevenues = document.querySelector("#btnRevenues")
let btnCommunity = document.querySelector("#btnCommunity")
let btnIntro = document.querySelector("#btnIntro")
let btnWork = document.querySelector("#btnWork")
let btnSale = document.querySelector("#btnSale")

let cardWork = document.querySelector("#cardWork")
let cardLessons = document.querySelector(".lessons")
let cardSale =  document.querySelector("#cardSale")

let cardRevenue = document.querySelector(".revenues")

let cardCaipirinha = document.querySelector("#cardCaipirinha")
let cardMargarita = document.querySelector("#cardMargarita")
let cardWhiskeySour = document.querySelector("#cardWhiskeySour")


document.addEventListener('DOMContentLoaded', (event) => {
    xpFill.style.width = `${xpTextContent}%`
})



btnIntro.addEventListener("click", ()=>{
    cardWork.style.display = "none"
    cardLessons.style.display = "none"
    cardSale.style.display = "none"
})
btnSale.addEventListener("click", ()=>{
    cardWork.style.display = "none"
    cardLessons.style.display = "none"
    cardSale.style.display = "none"
})
btnWork.addEventListener("click", ()=>{
    cardWork.style.display = "none"
    cardLessons.style.display = "none"
    cardSale.style.display = "none"
})


btnLessons.addEventListener("click", ()=>{
    cardWork.style.display = "flex"
    cardLessons.style.display = "flex"
    cardSale.style.display = "flex"
    cardRevenue.style.display = "none"
})

btnRevenues.addEventListener("click", ()=>{
    cardRevenue.style.display = "flex"
    
    cardWork.style.display = "none"
    cardLessons.style.display = "none"
    cardSale.style.display = "none"
})


cardCaipirinha.addEventListener("click", ()=>{
    cardCaipirinha.classList.toggle("autoHeight")
    cardCaipirinha.classList.toggle("minHeight")
})
cardMargarita.addEventListener("click", ()=>{
    cardMargarita.classList.toggle("autoHeight")
    cardMargarita.classList.toggle("minHeight")
})

cardWhiskeySour.addEventListener("click", ()=>{
    cardWhiskeySour.classList.toggle("autoHeight")
    cardWhiskeySour.classList.toggle("minHeight")
})