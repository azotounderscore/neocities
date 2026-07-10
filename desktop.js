const container = document.getElementById("container")

const apps = [
    note = {
        nome: "Blocco Note",
        id: "note"
    }
]
var openWindows = []

function displayWindow(app) {
    console.log("displayWindow() chiamata")
    const finestra = document.createElement("div")
    finestra.classList.add("finestra")
    finestra.innerHTML = `
    <div style="background:#f5f5f5;text-align:center;padding:8px;display:flex;flex-flow:row nowrap">
        <span style="width:100%;">${app.nome}</span>
        <span style="padding:0 5px;aspect-ratio:1/1;display:flex;text-align:center;align-items:center;"><i class="fa-solid fa-trash"></i></span>
    </div>
    <div class="windowContent"></div>`
    openWindows.push(finestra)
    console.log(openWindows);
    container.appendChild(finestra)
}

let isDragging = false
let offsetx, offsety

openWindows.forEach(finestra => {
    finestra.addEventListener("mousedown", (e) => {
        isDragging = true
        finestra.style.opacity = "0.7"
    })
})