let tareas = [];

document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("tareas")) {
    tareas = JSON.parse(localStorage.getItem("tareas"));
  }
  renderizarTareas();
});

document.getElementById("formulario-tarea").addEventListener("submit", function (e) {
  e.preventDefault();

  const titulo = document.getElementById("titulo").value;
  const fecha = document.getElementById("fecha").value;

  if (titulo.trim() === "" || fecha.trim() === "") return;

  const nuevaTarea = {
    id: Date.now(),
    titulo,
    fecha,
    completada: false
  };

  tareas.push(nuevaTarea);
  guardarTareas();
  renderizarTareas();
  this.reset();
});

document.getElementById("filtro").addEventListener("change", renderizarTareas);

function renderizarTareas() {
  const lista = document.getElementById("lista-tareas");
  const filtro = document.getElementById("filtro").value;
  lista.innerHTML = "";

  const tareasFiltradas = tareas.filter(t => {
    if (filtro === "ejecucion") return !t.completada;
    if (filtro === "finalizadas") return t.completada;
    return true;
  });

  tareasFiltradas.forEach(tarea => {
    const li = document.createElement("li");
    li.classList.add("tarea");
    if (tarea.completada) li.classList.add("completada");

    li.innerHTML = `
      <div>
        <span>${tarea.titulo}</span> - <small>${tarea.fecha}</small>
      </div>
      <div>
        <button class="estado">${tarea.completada ? "Finalizada" : "En ejecución"}</button>
        <button class="eliminar">Eliminar</button>
      </div>
    `;

    // Botón cambiar estado
    li.querySelector(".estado").addEventListener("click", () => {
      tarea.completada = !tarea.completada;
      guardarTareas();
      renderizarTareas();
    });

    // Botón eliminar
    li.querySelector(".eliminar").addEventListener("click", () => {
      tareas = tareas.filter(t => t.id !== tarea.id);
      guardarTareas();
      renderizarTareas();
    });

    lista.appendChild(li);
  });

  actualizarContador();
}

function guardarTareas() {
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

function actualizarContador() {
  const total = tareas.length;
  const completadas = tareas.filter(t => t.completada).length;
  const pendientes = total - completadas;

  document.getElementById("contador").textContent = `
    Total: ${total} | En ejecución: ${pendientes} | Finalizadas: ${completadas}
  `;
}