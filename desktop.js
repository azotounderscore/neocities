const container = document.getElementById("container")

const apps = [
    about = {
        id: "about",
        nome: "Infos",
        content: `
        <h2><i>--- About me ---</i></h2>
        <h3>yooo wassup????</h3>
        <p>I'm Alessandro, got not that much to tell about me. I'm 18 from Rome. Lowkey I might disappear somewhere in china</p>
        <!-- socials -->
        <div>
            <a href="https://www.instagram.com/ale.cres_/">Instagram</a>
        </div>
        <img style="width:350px" src="DSC_0529.JPG"><br>
        <span>Me and my friend Matteo on Apennines btw</span>`
    },
    work = {
        id: "work",
        nome: "Work",
        content: `
        <h2><i>--- Stuff I made ---</i></h2>
        <div>
            <h3>Centralcano</h3>
            <p>Centralcano is a stupid ass website I made because I wanted to have something on the internet before I discovered neocities. Basically is a hub with some dumbass apps, feel free to ddos it</p>
            <a href="https://canostazione.netlify.app/">Visit Centralcano</a>
        </div>`
    },
    music = {
        id: "music",
        nome: "Music Sender",
        content: `
        <h2><i>--- Send me music ---</i></h2>
        <p>sorry man, still working on this</p>
        <img src="JackhanmerConstructionWorkerGIF-JackhanmerConstructionWorkerConstruction-DiscoverShareGIFs-ezgif.com-gif-maker.gif" alt="">`
    },
    terminal = {
        id: "terminal",
        nome: "Console",
        content: `
        <div style="background:black;color:white">
            <p>sorry man, still working on this</p>
            <img src="JackhanmerConstructionWorkerGIF-JackhanmerConstructionWorkerConstruction-DiscoverShareGIFs-ezgif.com-gif-maker.gif" alt="">
        </div>`
    }
]
var openWindows = []

function displayWindow(app) {
    console.log("displayWindow() chiamata")
    const finestra = document.createElement("div")
    finestra.classList.add("finestra")
    finestra.innerHTML = `
    <div style="background:#f5f5f5;text-align:center;padding:8px;display:flex;flex-flow:row nowrap;user-select:none">
        <span style="width:100%;">${app.nome}</span>
        <span style="padding:0 5px;aspect-ratio:1/1;display:flex;text-align:center;align-items:center;"><i class="fa-solid fa-trash"></i></span>
    </div>
    <div class="windowContent">${app.content}</div>`
    openWindows.push(finestra)
    console.log(openWindows);
    container.appendChild(finestra)

    const titolo = finestra.querySelector('div')
    const closeBtn = titolo.querySelector('span:nth-child(2)')
    closeBtn.classList.add('closeBtn')

    closeBtn.addEventListener('click', () => {
        finestra.remove()
        const index = openWindows.indexOf(finestra)
        if (index !== -1) {
            openWindows.splice(index, 1)
        }
    })

    titolo.addEventListener('mousedown', (e) => {
        isDragging = true
        dragTarget = finestra
        offsetx = e.clientX - finestra.offsetLeft
        offsety = e.clientY - finestra.offsetTop
        finestra.style.opacity = "0.7"
        e.preventDefault()
    })
}
document.addEventListener("mousemove", (e) => {
    if (!isDragging || !dragTarget) return
    dragTarget.style.left = (e.clientX - offsetx) + "px"
    dragTarget.style.top = (e.clientY - offsety) + "px"
})
document.addEventListener("mouseup", () => {
    if (dragTarget) {
        dragTarget.style.opacity = 1
    }
    isDragging = false
    dragTarget = null
})

let isDragging = false
let offsetx, offsety
let dragTarget = null




var appLaunchers = document.querySelectorAll('.appLauncher')
appLaunchers.forEach(appLauncher => {
    appLauncher.addEventListener('click', () => {
        const appId = appLauncher.dataset.app
        const app = apps.find(a => a.id === appId)
        if (app) {displayWindow(app)}
    })
})