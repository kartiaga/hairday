import { hoursLoad } from "../form/hours-load.js";
import { scheduleFetchByDay } from "../../services/schedule-fetch-by-day.js";

// Seleciona o input da data
const selectedDate = document.getElementById("date")

export async function schedulesDay() {
    const date = selectedDate.value

    // Buscar na api os agendamentos
    const dailySchedules = await scheduleFetchByDay({ date })

    console.log(dailySchedules)

    // Renderiza as horas disponíveis
    hoursLoad({ date })
}