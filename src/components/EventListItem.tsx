import { Link } from 'react-router'
import type { ClubEvent } from '../types/event'
import { DateLeaf } from './DateLeaf'
import { DeleteEventButton } from './DeleteEventButton'

interface EventListItemProps {
  event: ClubEvent
  onDeleted: () => void
}

export function EventListItem({ event, onDeleted }: EventListItemProps) {
  return (
    <li className="border-line grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 border-t p-4 first:border-t-0 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-x-5 sm:p-5">
      <DateLeaf date={event.date} />
      <div className="min-w-0">
        <h3 className="text-lg leading-snug font-bold wrap-anywhere">
          <Link to={`/su-kien/${event.id}`} className="hover:text-leaf hover:underline">
            {event.name}
          </Link>
        </h3>
        <p className="mt-1">
          {event.startTime} – {event.endTime}
        </p>
        <p className="text-muted wrap-anywhere">
          {event.mode === 'offline' ? event.location : 'Trực tuyến'}
        </p>
      </div>
      <div className="col-span-2 flex gap-2 sm:col-span-1">
        <Link
          to={`/su-kien/${event.id}/sua`}
          className="btn btn-secondary"
          aria-label={`Sửa sự kiện ${event.name}`}
        >
          Sửa
        </Link>
        <DeleteEventButton event={event} onDeleted={onDeleted} />
      </div>
    </li>
  )
}
