import { useNavigate } from 'react-router'
import { EventForm } from '../components/EventForm'
import { useToast } from '../contexts/toastContext'
import { createEvent } from '../services/eventService'
import type { ClubEventInput } from '../types/event'
import { EMPTY_EVENT_FORM } from '../utils/eventForm'

export function EventCreatePage() {
  const navigate = useNavigate()
  const showToast = useToast()

  async function handleSubmit(input: ClubEventInput) {
    const event = await createEvent(input)
    showToast(`Đã thêm sự kiện “${event.name}”`)
    await navigate(`/su-kien/${event.id}`)
  }

  return (
    <div className="mx-auto max-w-2xl">
      <title>Thêm sự kiện | Lịch CLB</title>
      <h1 className="mb-5 text-3xl font-bold">Thêm sự kiện</h1>
      <EventForm
        initialValues={EMPTY_EVENT_FORM}
        isCreate
        submitLabel="Thêm sự kiện"
        cancelTo="/su-kien"
        onSubmit={handleSubmit}
      />
    </div>
  )
}
