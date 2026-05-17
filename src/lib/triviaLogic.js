import chalk from 'chalk';
import { select } from '@inquirer/prompts';
import triviaScore from './state.js';

export async function showMainMenu(triviaScore) {
    const action = await select({
        message: "Main Menu",
        choices: [
            { name: "Start Game", value: "start" },
            { name: "See Score", value: "score" },
            { name: "Reset Score", value: "reset" },
            { name: "Quit", value: "quit" },
        ]
    });

    switch (action) {
        case "start":
            await startGame(triviaScore);
            break;
        case "stats":
            showStats(triviaScore);
            await select({
                message: 'Select "Back" to return to the main menu',
                choices: [{ name: "Back", value: "back" }],
            });
            await showMainMenu(gameState);
            break;
        case "reset":
            resetGame(gameState);
            console.log(chalk.blue("Stats have been reset."));
            await showMainMenu(triviaScore);
            break;
        case "quit":
            console.log("Goodbye!");
            process.exit(0);
    }
}

export async function startGame(triviaScore) {
    const choices = ["Mark-up Language", "Object-Oriented Programming Language", "Terminal Language"];

    const userChoice1 = await select({
        message: "HTML is a:",
        choices: choices.map((choice) => ({
            name: choice,
            value: choice,
        })),
    });

    const result1 = correctAnswer1(userChoice1);
    updateStats(triviaScore, result1);

    const userChoice2 = await select({
        message: "Python is a:",
        choices: choices.map((choice) => ({
            name: choice,
            value: choice,
        })),
    });

    const result2 = determineCorrectAnswer2(userChoice);
    updateStats(triviaScore, result);

    const userChoice3 = await select({
        message: "Bash is a:",
        choices: choices.map((choice) => ({
            name: choice,
            value: choice,
        })),
    });

    const result3 = determineCorrectAnswer3(userChoice);
    updateStats(triviaScore, result);


    if (result === "Correct") {
        console.log(chalk.green("Correct!"));
    } else if (result === "Incorrect") {
        console.log(chalk.red("Incorrect!"));
    } else {
        console.log(chalk.yellow("Unanswered!"));
    }

    await showMainMenu(triviaScore);
}

export function correctAnswer1(userChoice) {
    if (userChoice1 == "Mark-up Language") {
        return "Correct";
    }
    else if (userChoice1 === "Object-Oriented Programming Language" || userChoice1 === "Terminal Language") {
        return "Incorrect";
    }
    else {
        return "Unanswered";
    }
}

export function correctAnswer2(userChoice) {
    if (userChoice2 === "Object-Oriented Programming Language") {
        return "Correct";
    }
    else if (userChoice2 === "Mark-up Language" || userChoice2 === "Terminal Language") {
        return "Incorrect";
    }
    else {
        return "Unanswered";
    }
}

export function correctAnswer3(userChoice) {
    if (userChoice3 === "Terminal Language") {
        return "Correct";
    }
    else if (userChoice3 === "Object-Oriented Programming Language" || userChoice3 === "Mark-up Language") {
        return "Incorrect";
    }
    else {
        return "Unanswered";
    }
}

export function updateStat(result, triviaScore) {
    if(result1 === "Correct") {
        triviaScore.stats.correct += 1;
    }
    else if(result1 === "Incorrect"){
        triviaScore.stats.incorrect += 1;
    }
    else {        // No change to stats for unanswered
    }
    if(result2 === "Correct") {
        triviaScore.stats.correct += 1;
    }
    else if(result2 === "Incorrect"){
        triviaScore.stats.incorrect += 1;
    }
    else {        // No change to stats for unanswered
    }if(result3 === "Correct") {
        triviaScore.stats.correct += 1;
    }
    else if(result3 === "Incorrect"){
        triviaScore.stats.incorrect += 1;
    }
    else {        // No change to stats for unanswered
    }
    
    
}

export function showStats(triviaScore) {
    console.log(chalk.blue("Game Statistics:"));
    console.log(chalk.green(`Correct Answers: ${triviaScore.stats.correct}`));
    console.log(chalk.red(`Incorrect Answers: ${triviaScore.stats.incorrect}`));
}

export function resetGame(gameState) {
    gameState.stats = { 
        correct: 0, 
        incorrect: 0, 
    };
}