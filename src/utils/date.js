// Everything is shown in Singapore time, the same timezone the API filters by.
const timeZone = 'Asia/Singapore'

const dayFormat = new Intl.DateTimeFormat('en-SG', { timeZone, day: 'numeric', month: 'short' })
const dateTimeFormat = new Intl.DateTimeFormat('en-SG', { timeZone, dateStyle: 'medium', timeStyle: 'short' })

// "2026-12-02" -> "2 Dec"
export const formatDay = (date) => dayFormat.format(new Date(`${date}T00:00:00+08:00`))
export const formatDateTime = (iso) => dateTimeFormat.format(new Date(iso))
