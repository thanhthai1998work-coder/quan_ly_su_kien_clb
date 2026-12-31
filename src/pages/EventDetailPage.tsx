import type { ReactNode } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { DateLeaf } from '../components/DateLeaf'
import { DeleteEventButton } from '../components/DeleteEventButton'
import { EventLoader } from '../components/EventLoader'
import { RegistrationSection } from '../components/RegistrationSection'
import { formatDate, isPastDate } from '../utils/date'

export function EventDetailPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()

  return (
    <EventLoader id={id}>
      {(event) => (
        <>
          <title>{`${event.name} | Lịch CLB`}</title>
          <Link to="/su-kien" className="text-leaf font-semibold underline-offset-4 hover:underline">
            Về danh sách
          </Link>

          <article className="border-line mt-4 mb-6 flex flex-col gap-6 rounded-lg border bg-white p-4 sm:flex-row sm:gap-8 sm:p-6">
            <DateLeaf date={event.date} size="large" />
            <div className="min-w-0 flex-1">
              <h1 className="text-2xl leading-tight font-bold wrap-anywhere sm:text-3xl">
                {event.name}
              </h1>
              <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2.5">
                <DetailRow label="Tình trạng">
                  {isPastDate(event.date) ? 'Đã diễn ra' : 'Sắp diễn ra'}
                </DetailRow>
                <DetailRow label="Ngày">{formatDate(event.date)}</DetailRow>
                <DetailRow label="Thời gian">
                  {event.startTime} – {event.endTime}
                </DetailRow>
                <DetailRow label="Hình thức">
                  {event.mode === 'offline' ? 'Trực tiếp' : 'Trực tuyến'}
                </DetailRow>
                {event.mode === 'offline' ? (
                  <DetailRow label="Địa điểm">{event.location}</DetailRow>
                ) : (
                  <DetailRow label="Đường dẫn">
                    <a
                      href={event.meetingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-leaf underline underline-offset-4"
                    >
                      {event.meetingUrl}
                    </a>
                  </DetailRow>
                )}
                <DetailRow label="Số chỗ">{event.maxSeats}</DetailRow>
              </dl>
              <div className="mt-6 flex gap-3">
                <Link to={`/su-kien/${event.id}/sua`} className="btn btn-primary">
                  Sửa sự kiện
                </Link>
                <DeleteEventButton event={event} onDeleted={() => navigate('/su-kien')} />
              </div>
            </div>
          </article>

          <RegistrationSection event={event} />
        </>
      )}
    </EventLoader>
  )
}

interface DetailRowProps {
  label: string
  children: ReactNode
}

function DetailRow({ label, children }: DetailRowProps) {
  return (
    <>
      <dt className="text-muted">{label}</dt>
      <dd className="font-medium wrap-anywhere">{children}</dd>
    </>
  )
}
