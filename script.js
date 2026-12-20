let contatti = [
    { nome: "Mario Rossi", telefono: "3331234567" }, 
    { nome: "Luca Bianchi", telefono: "3459876543" },
    { nome: "Anna Verdi", telefono: "3201112233" },
];
let corpoTabella = document.getElementById("corpoTabella");
let tabella = document.getElementById("tabella");
function  mostraContatti() {
    corpoTabella.innerHTML = "";
    contatti.forEach(function (contatto, indice) {
        corpoTabella.innerHTML +=
        "<tr>" +
        "<td>" + contatto.nome + "</td>" +
        "<td>" + contatto.telefono + "</td>" +
        "<td><button class='btn btn-danger btn-sm' onclick='eliminaContatto(" + indice + ")'>Elimina</button></td>" +
        "</tr>";
    });
}
function eliminaContatto(indice) {
    contatti.splice(indice, 1);
    mostraContatti();
}
document.getElementById("formContatto").addEventListener("submit", function (evento) {
    evento.preventDefault();
    let nome = document.getElementById("nome").value;
    let telefono = document.getElementById("telefono").value;
    contatti.push({ nome: nome, telefono: telefono });
    mostraContatti();
});
document.getElementById("btnMostra").addEventListener("click", function() {
    tabella.classList.toggle("d-none");
});
mostraContatti();