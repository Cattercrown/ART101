let voteCount = 0;

function askPokemon(correctPokemon) {
    let userGuess = prompt("Guess the Pokémon!");

    if (userGuess && userGuess.trim().toLowerCase() === correctPokemon.toLowerCase()) {
        let imageUrl = "https://assets.pokestats.gg/pokeapi/v1/pokemon/versions/generation-v/black-white/animated/358.gif";

        $("#output").html(`
            <p>You got it! It's ${correctPokemon}!</p>
            <p>${correctPokemon} is #0358 in the Pokédex, originally found in the Hoenn region! 
            Chimecho typically tend to spend their time near the oceans of Santa Cruz to gain the best wind to show off their sound.</p>
            <img class="guess-reward-img" src="${imageUrl}" alt="${correctPokemon}">
        `);
    } else {
        $("#output").html("Wrong Pokémon! (Hint: It's found to make lots of musical chimes near the winds.)");
    }
}

$("#needy-button").click(function () {
    voteCount++;
    let buttonText = "You have voted " + voteCount + " time(s)";
    $(this).html(buttonText);
});

$("#good-button").click(function () {
    askPokemon("Chimecho");
});
