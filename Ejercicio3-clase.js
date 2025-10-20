const btnAgregar = document.getElementById("agregar");
console.log(btnAgregar);
btnAgregar.addEventListener("click", agregarTarea);

function agregarTarea(e) {
  e.preventDefault();
  const padre = document.querySelector("form");
  let input = document.querySelector("input");
  let dato = input.value;
  if (dato) {
    let tarea = document.createElement("li");
    tarea.innerHTML = `${dato} <button type="button" class="btn btn-danger borrar" >Eliminar tarea</button>`;
    padre.appendChild(tarea);
    borrarTarea();
    input.value = ""; //te limpia la celda
  } else {
    alert("Usted no ingreso una tarea");
  }
}

function borrarTarea() {
  const tareas = document.querySelectorAll(".borrar");
  tareas.forEach((borrar) =>
    borrar.addEventListener("click", (tarea) =>
      tarea.currentTarget.parentElement.remove()
    )
  );
}