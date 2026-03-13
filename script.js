let allProjects = []

async function loadProjects(){

const res = await fetch("projects.json")
allProjects = await res.json()

renderProjects(allProjects)

}

function renderProjects(projects){

const container = document.getElementById("projects")
container.innerHTML=""

projects.forEach(project=>{

const card = document.createElement("div")
card.className="card"

let stackHTML=""

if(project.stack){

project.stack.forEach(s=>{
stackHTML += `<span class="badge">${s}</span>`
})

}

card.innerHTML = `

<img src="${project.image}" class="project-img">

<div class="card-body">

<h3>${project.title}</h3>

<p>${project.description}</p>

<div class="stack">
${stackHTML}
</div>

<div class="links">
<a href="${project.github}" target="_blank">GitHub</a>
${project.demo ? `<a href="${project.demo}" target="_blank">Live Demo</a>` : ""}
</div>

</div>

`

container.appendChild(card)

})

}

loadProjects()