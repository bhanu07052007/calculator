const theme = document.getElementById("scales");
const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".buttons button");
let expression = "";
theme.addEventListener("change", () => {
    document.body.classList.toggle("dark");
});
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.id;

        switch (value) {

            case "AC":
                expression = "";
                break;

            case "C":
            case "BS":
                expression = expression.slice(0, -1);
                break;

            case "=":
                try {
                    expression = eval(expression).toString();
                } catch {
                    expression = "Error";
                }
                break;

            case "*":
                expression += "*";
                break;

            case "/":
                expression += "/";
                break;

            case "+":
                expression += "+";
                break;

            case "-":
                expression += "-";
                break;

            default:
                expression += value;
        }

        display.innerText = expression || "0";

    });

});