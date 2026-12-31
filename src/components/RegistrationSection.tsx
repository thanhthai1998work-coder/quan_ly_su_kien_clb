import { useCallback } from 'react'
import { useApi } from '../hooks/useApi'
import { getRegistrations } from '../services/registrationService'
import type { ClubEvent } from '../types/event'
import { isPastDate } from '../utils/date'
import { ErrorMessage } from './ErrorMessage'
import { LoadingMessage } from './LoadingMessage'
import { RegistrationForm } from './RegistrationForm'

interface RegistrationSectionProps {
  event: ClubEvent
}

/** Danh sách người đăng ký của một sự kiện và form đăng ký thêm */
export function RegistrationSection({ event }: RegistrationSectionProps) {
  const load = useCallback(() => getRegistrations(event.id), [event.id])
  const { state, reload } = useApi(load)

  if (state.status === 'loading') return <LoadingMessage label="Đang tải người đăng ký…" />
  if (state.status === 'error') return <ErrorMessage message={state.message} onRetry={reload} />

  const registrations = state.data
  const isFull = registrations.length >= event.maxSeats

  return (
    <section className="border-line grid gap-8 rounded-lg border bg-white p-4 sm:p-6 md:grid-cols-2">
      <div>
        <h2 className="mb-3 text-xl font-bold">
          Người đăng ký{' '}
          <span className="text-muted font-normal">
            ({registrations.length}/{event.maxSeats} chỗ)
          </span>
        </h2>
        {registrations.length === 0 ? (
          <p className="text-muted">Chưa có ai đăng ký sự kiện này.</p>
        ) : (
          <ul>
            {registrations.map((registration) => (
              <li key={registration.id} className="border-line border-t py-2.5 wrap-anywhere">
                <p className="font-medium">{registration.fullName}</p>
                <p className="text-muted text-sm">{registration.email}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div>
        <h2 className="mb-3 text-xl font-bold">Đăng ký tham gia</h2>
        {isPastDate(event.date) ? (
          <p className="text-muted">Sự kiện đã diễn ra nên không nhận đăng ký nữa.</p>
        ) : isFull ? (
          <p className="text-muted">Sự kiện đã đủ số chỗ tối đa.</p>
        ) : (
          <RegistrationForm
            eventId={event.id}
            registrations={registrations}
            onRegistered={reload}
          />
        )}
      </div>
    </section>
  )
}
