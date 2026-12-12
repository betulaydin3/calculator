# Calculator 🧮

A calculator application built with HTML, CSS and JavaScript as the final project of The Odin Project's Foundations course.

**Live demo:** [add your GitHub Pages link here]

**Project status: Completed ✅** (extra credit features still planned)

## About the project

The goal of this project is to build a fully functional calculator using vanilla JavaScript, without using `eval()` or external libraries.

This project combines the knowledge I have gained throughout the Foundations course, including JavaScript fundamentals, DOM manipulation, event handling and CSS layouts.

## Features

- [x] Addition, subtraction, multiplication and division
- [x] `operate()` function that picks the right calculation
- [x] Digit buttons that build up a number on the display
- [x] Consecutive calculations (`12 + 7 - 1 =` gives `18`)
- [x] Pressing a second operator replaces the first one
- [x] Pressing `=` before a complete calculation does nothing
- [x] Results are rounded to 3 decimals
- [x] Typing a digit after a result starts a new calculation
- [x] Division-by-zero message without crashing
- [x] Clear button that resets everything
- [x] Responsive layout using CSS Grid and Flexbox

## Known issues

- Dividing by zero in a chain of operations (for example `5 / 0 +`) is not handled yet.

## Planned improvements

- [ ] Support decimal input
- [ ] Add a backspace button
- [ ] Add keyboard support
- [ ] Refactor the calculation logic into one reusable function

## Technologies used

- HTML
- CSS
- JavaScript

## What I have learned

- Creating reusable functions with parameters and return values.
- Keeping track of application state with variables (`currentInput` as a string, `showingResult` as a boolean).
- Why `=` and `===` are different, and why a missing `return` or an ignored result causes bugs.
- Avoiding repeated code by moving it into a function (`resetCalculator()`).
- Handling edge cases: incomplete input, repeated operators, division by zero.
- Breaking down a larger problem into smaller tasks.

## Learning goals

Through this project, I wanted to improve my problem-solving skills, understand how to manage application state and become more confident in building interactive applications independently.

## Acknowledgements

This project is part of [The Odin Project — Calculator](https://www.theodinproject.com/lessons/foundations-calculator).

## Live Demo

[Try Calculator](https://betulaydin3.github.io/calculator/)