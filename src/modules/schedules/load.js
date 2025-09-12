import { hoursLoad } from "../form/hours-load";

// Seleciona o input dedata
const selectedDate = document.getElementById("date")

export function schedulesDay() {
    const date = selectedDate.value

    hoursLoad({ date })
}