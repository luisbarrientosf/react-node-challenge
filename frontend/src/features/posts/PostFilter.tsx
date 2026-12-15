import { Search, X } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useAppDispatch } from '../../app/hooks'
import { nameFilterChanged } from './postsSlice'

export function PostFilter() {
  const dispatch = useAppDispatch()
  const [value, setValue] = useState('')

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    dispatch(nameFilterChanged(value))
  }

  const clear = () => {
    setValue('')
    dispatch(nameFilterChanged(''))
  }

  return (
    <form className="flex gap-2" onSubmit={handleSubmit} role="search">
      <div className="relative flex-1">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-stone-400"
          aria-hidden="true"
        />
        <input
          className="field pr-9 pl-9"
          aria-label="Filtrar por nombre"
          placeholder="Filtrar por nombre"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        {value && (
          <button
            type="button"
            onClick={clear}
            aria-label="Limpiar filtro"
            className="absolute top-1/2 right-1.5 grid size-7 -translate-y-1/2 cursor-pointer place-items-center rounded-md text-stone-400 transition hover:bg-stone-100 hover:text-stone-700"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>
      <button type="submit" className="btn-primary">
        Buscar
      </button>
    </form>
  )
}
