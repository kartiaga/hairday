import dayjs from "dayjs";

import { openingHours } from "../../utils/opening-hours";

export function hoursLoad({ date }) {
    const opening = openingHours.map((hour) => {
        // Recupera somente a hora
        const [scheduleHour] = hour.split(":")
        console.log(scheduleHour)

        // Adiciona a hora na date e verificar se está no passado
        const isHourPast = dayjs(date).add(scheduleHour, "hour").isAfter(dayjs())
        
        // Define se o horário está disponível
        return {
            hour,
            available: isHourPast
        }
    })
}

