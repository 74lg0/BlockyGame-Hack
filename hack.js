var maxTimeoutId = setTimeout(";");
for (var i = 0 ; i < maxTimeoutId ; i++) {
    clearTimeout(i);
}

var gamesList = ["puzzle", "maze", "bird", "turtle", "movie", "music", "pond-tutor", "pond-duck"];

gamesList.forEach(function(game) {
    for (var n = 0; n <= 12; n++) {
        // Almacenar '1' para asegurar que el estado sea 'completado'
        window.localStorage.setItem(game + n, "1");
    }
});

window.K = function(gameId) {
    var gauge = document.getElementById("gauge-" + gameId);
    if (gauge) {
        gauge.setAttribute("d", "M 112.92 97.28 A 52.75 52.75 0 1 1 187.07 97.28");
        gauge.style.animation = "none";
    }
};

var originalC = window.C;
window.C = function() {
    originalC();
    
    gamesList.forEach(function(game) {
        window.K(game);
    });
};

// Paso 6: Ejecutar la actualización visual final
window.C();

console.log("¡Todo desbloqueado, estático y sincronizado!");
