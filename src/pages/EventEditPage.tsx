import { useNavigate, useParams } from 'react-router'
import { EventForm } from '../components/EventForm'
import { EventLoader } from '../components/EventLoader'
import { useToast } from '../contexts/toastContext'
import { updateEvent } from '../services/eventService'
import type { ClubEventInput } from '../types/event'
import { toFormValues } from '../utils/eventForm'

export function EventEditPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const showToast = useToast()

  async function handleSubmit(input: ClubEventInput) {
    const event = await updateEvent(id, input)
    showToast(`Đã lưu thay đổi của “${event.name}”`)
    await navigate(`/su-kien/${id}`)
  }

  return (
    <EventLoader id={id}>
      {(event) => (
        <div className="mx-auto max-w-2xl">
          <title>{`Sửa ${event.name} | Lịch CLB`}</title>
          <h1 className="mb-5 text-3xl font-bold">Sửa sự kiện</h1>
          <EventForm
            initialValues={toFormValues(event)}
            isCreate={false}
            submitLabel="Lưu thay đổi"
            cancelTo={`/su-kien/${id}`}
            onSubmit={handleSubmit}
          />
        </div>
      )}
    </EventLoader>
  )
}
