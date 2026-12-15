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

  return (
    <form className="toolbar" onSubmit={handleSubmit} role="search">
      <input
        aria-label="Filtro de nombre"
        placeholder="Filtro de nombre"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit">Buscar</button>
    </form>
  )
}
