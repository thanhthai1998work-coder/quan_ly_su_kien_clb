import { useState, type SubmitEvent } from 'react'

interface SearchFormProps {
  initialKeyword: string
  onSearch: (keyword: string) => void
}

export function SearchForm({ initialKeyword, onSearch }: SearchFormProps) {
  const [keyword, setKeyword] = useState(initialKeyword)

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    onSearch(keyword.trim())
  }

  return (
    <form role="search" onSubmit={handleSubmit} className="flex flex-wrap gap-2">
      <input
        type="search"
        aria-label="Tìm theo tên sự kiện"
        placeholder="Tìm theo tên sự kiện"
        value={keyword}
        onChange={(event) => setKeyword(event.target.value)}
        className="border-line placeholder:text-muted h-11 min-w-0 flex-1 rounded-md border bg-white px-3 sm:w-72"
      />
      <button type="submit" className="btn btn-secondary">
        Tìm
      </button>
      {initialKeyword && (
        <button type="button" className="btn btn-secondary" onClick={() => onSearch('')}>
          Bỏ tìm
        </button>
      )}
    </form>
  )
}
