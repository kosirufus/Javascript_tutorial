# JavaScript Variables Tutorial

This beginner-friendly tutorial demonstrates how to create and update JavaScript variables, understand `const` and `let`, and work with basic data types.

## Tutorial File

- `javascript_variable.js`

## Topics Covered

### 1. Creating Variables

- `const` creates a variable that cannot be reassigned.
- `let` creates a variable that can be reassigned.
- Variable names must follow JavaScript naming rules.

```javascript
const studentName = "Kosi";
let studentAge = 33;
```

### 2. Reassigning Variables

Use `let` for values that change. When updating a variable, do not use `let` again.

```javascript
studentAge = 34;
studentHeight = studentHeight + 0.1;
```

### 3. Basic Data Types

The tutorial includes these JavaScript data types:

| Example | Data type | Description |
| --- | --- | --- |
| `"Hello, Hudson!"` | String | Text enclosed in quotes |
| `6` | Number | A whole number |
| `19.99` | Number | A decimal number |
| `true` | Boolean | `true` or `false` |

### 4. Viewing Output

The `console.log()` function displays values in the terminal or browser console.

```javascript
console.log("Student Name: " + studentName);
```

## Running the Tutorial

### Option 1: Run with Node.js

1. Install [Node.js](https://nodejs.org/) if it is not already available.
2. Open a terminal in this directory.
3. Run:

```bash
node javascript_variable.js
```

### Option 2: Run in a Browser

1. Create an HTML file that loads the script:

```html
<script src="javascript_variable.js"></script>
```

2. Open the HTML file in a browser.
3. Open the browser developer tools and select the **Console** tab.

## Practice Exercises

### Exercise 1: Fix the Bugs

The first exercise contains intentionally invalid variable declarations.

- Use a valid variable name. JavaScript identifiers cannot contain spaces.
- Assign `"Enugu"` as a string by enclosing it in quotes.
- Do not reassign a variable declared with `const`.

### Exercise 2: Ride-Hailing Trip

Create variables for:

- Pickup location
- Drop-off location
- Trip distance
- Trip cost
- Trip completion status
- Current location

Use `const` for values that should not change and `let` for values that should change.

### Exercise 3: Update the Trip

Update the current location with a new string value.

```javascript
currentLocation = "Airport";
```

## Learning Summary

- Use `const` by default.
- Use `let` when a variable needs to be reassigned.
- Do not declare a variable more than once unless a new variable is intended.
- Match string values with quotes.
- Use `console.log()` to inspect values.
