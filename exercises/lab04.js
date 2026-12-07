let count = 0;

let buttonCreature = {
    name: "Talking Ben",
    species: "digital dog",
    favoriteFood: "telephones",
    moods: ["Ben?", "ho ho ho", "no", "yeas", "eugh", "*hangs up*"]
};

$("#needy-button").click(function () {
     count = count + 1;

    let arrayPosition = (count - 1) % buttonCreature.moods.length;
    let currentMood = buttonCreature.moods[arrayPosition];

    let message = `
        <p>You clicked me ${count} times.</p>
        <p>My name is ${buttonCreature.name}.</p>
        <p>Right now I'm saying: ${currentMood}.</p>
        <p>I am a ${buttonCreature.species}.</p>
        <p>My favorite food is ${buttonCreature.favoriteFood}.</p>
    `;


    $("#output").html(message);

    console.log({ count, arrayPosition, currentMood });
});
