document.addEventListener("DOMContentLoaded", () => {
  const lista = document.getElementById("listaTareas");
  const input = document.getElementById("nuevaTarea");
  const boton = document.getElementById("agregarBtn");

  const tareasGuardadas = localStorage.getItem("tareas");
  if (tareasGuardadas) {
    lista.innerHTML = tareasGuardadas;
  }

  boton.addEventListener("click", () => {
    const texto = input.value.trim();
    if (texto === "") return;

    const li = document.createElement("li");
    li.textContent = texto;
    lista.appendChild(li);
    guardarTareas();
    input.value = "";
  });
  lista.addEventListener("click", (e) => {
    if (e.target.tagName === "LI") {
      e.target.style.textDecoration =
        e.target.style.textDecoration === "line-through" ? "none" : "line-through";
      guardarTareas();
    }
  });

  function guardarTareas() {
    localStorage.setItem("tareas", lista.innerHTML);
  }
});
