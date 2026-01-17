const minus = document.querySelector(".micon")

console.log(minus)

const plus = document.querySelector(".picon")

console.log(plus)

const body = document.querySelector("body")

console.log(body)

minus.addEventListener("click", () => {
    body.style.backgroundImage = "url(lebanana.jpg)"
})

plus.addEventListener("click", () => {
    body.style.backgroundImage = "url(lebronnnn.webp)"
})