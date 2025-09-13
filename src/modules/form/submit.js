import dayjs from "dayjs"
import { scheduleNew } from "../../services/schedule-new"
import { schedulesDay } from "../schedules/load.js"

const form = document.querySelector("form")
const clientName = document.getElementById("client")
const selectedDate = document.getElementById("date")

// Data atual para formatar o input
const inputToday = dayjs(new Date()).format("YYYY-MM-DD")

// Carrega a data atual
selectedDate.value = inputToday

// Definir data mínima
selectedDate.min = inputToday

form.onsubmit = async (event) => {
    event.preventDefault()

    try {
        // Recuperando o nome do cliente
        const name = clientName.value.trim()

        if (!name) {
            return alert("Informe o nome do cliente!")
        }

        // Recupera o horário selecionado
        const hourSelected = document.querySelector(".hour-selected")

        if (!hourSelected) {
            return alert("Selecione a hora")
        }
        
        // Recupera somente a hora
        const [hour] = hourSelected.innerText.split(":")
        
        const when = dayjs(selectedDate.value).add(hour, "hour")

        // Gerar um ID
        const id = new Date().getTime().toString()

        await scheduleNew({ id, name, when })

        // Recarrega os agendamentos
        await schedulesDay()

        // limpa o input de nome para o cliente
        clientName.value = ""
    }catch (error) {
        alert("Não foi possível realizar o agendamento")
        console.log(error)
    }
}