window.alert("Bem-Vindo ao portal da seleção de Portugal!")
function mudar_texto(){
window.document.getElementById("titulo_copa").innerText= "Vai Portugal!"
}
function mudar_cor() {
    window.document.getElementById("titulo_copa").style.color="darkgoldenrod";
}
function restaurar_cor() {
    window.document.getElementById("titulo_copa").style.color="darkgreen";
}
function mudar_curiosidade() {
    window.document.getElementById("curiosidade_copa").innerText = "Cristiano Ronaldo é o maior artilheiro da história das seleções nacionais de futebol, superando a marca de 130 gols marcados por Portugal!";
}