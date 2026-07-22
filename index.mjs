import express from "express";
import { faker } from "@faker-js/faker";

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");

app.use(express.static("public"));

app.get("/", (req, res) => {
    res.render("index");
});

app.get("/python", (req, res) => {
    res.render("python");
});

app.get("/cpp", (req, res) => {
    res.render("cpp");
});

app.get("/javascript", (req, res) => {
    res.render("javascript");
});

app.get("/resources", async (req, res) => {
    try {
        const response = await fetch(
            "https://official-joke-api.appspot.com/jokes/programming/random"
        );

        const jokeData = await response.json();

        const developer = {
            name: faker.person.fullName(),
            job: faker.person.jobTitle(),
            email: faker.internet.email(),
            city: faker.location.city()
        };

        res.render("resources", {
            joke: jokeData[0],
            developer: developer
        });
    } catch (error) {
        console.log(error);

        res.render("resources", {
            joke: {
                setup: "The programming joke could not be loaded.",
                punchline: "Please refresh the page and try again."
            },
            developer: {
                name: faker.person.fullName(),
                job: faker.person.jobTitle(),
                email: faker.internet.email(),
                city: faker.location.city()
            }
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});