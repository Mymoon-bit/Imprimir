let datos = JSON.parse(localStorage.getItem("lista"));

let cont = document.getElementById("lista");

datos.forEach(a=>{
cont.innerHTML += `
<div class="tarjeta">
<img src="${a.imagen}">
<h3>${a.nombre}</h3>
<p>${a.planeta}</p>
</div>
`;
});
