const ListaTareas = document.getElementById('ListaTareas')
const input = document.getElementById('tareainput')
const mensajeError = document.getElementById('mensajeError')

document.getElementById('agregarBtn').addEventListener('click', agregarTarea)
input.addEventListener('keypress', function(e){
    if(e.key === "Enter"){
        agregarTarea();
    }
})

function agregarTarea(){
    console.log('Inicia funcion agregar tarea')

    const texArea = input.value.trim()

    if(texArea === ""){
        mensajeError.innerHTML = "Ingrese un texto para agregar la tarea"
        mensajeError.style.display = "block"
        return
    }else{
        mensajeError.style.display = "none"
    }

    crearTarea(texArea)
    input.value = ""

    //Uso del localStorage para guardar la tarea en el navegador
    guardarlocalStorage()

    console.log('Finaliza funcion agregar tarea')
}

function crearTarea(texto, completada = false){

    console.log('Inicia funcion crear tarea')

    const li = document.createElement('li')
    li.textContent = texto

    if(completada){
        li.classList.add('completada')
        guardarlocalStorage()
    }

    li.addEventListener('click', () => {
        li.classList.toggle()
    })

    const eliminar = document.createElement('span')
    eliminar.textContent = "X"
    eliminar.classList.add('eliminar')
    eliminar.addEventListener('click', (e) => {
        li.remove()
    })

    li.appendChild(eliminar)

    ListaTareas.appendChild(li)

    console.log('Finaliza funcion crear tarea')
}

function guardarlocalStorage(){
    const tareas = []

    ListaTareas.querySelectorAll('li').forEach(li => {
        tareas.push(
            {
                texto: li.firstChild.textContent,
                completada: li.classList.contains('completada')
            }
        )
    })
    localStorage.setItem('tareas', JSON.stringify(tareas))
}

function cargarDesdeLocalStorage(){
    const tareasguardadas = JSON.parse(localStorage.getItem('tareas'))
    tareasguardadas.forEach(tarea => crearTarea(tarea.texto, tarea.completada))

}

cargarDesdeLocalStorage()