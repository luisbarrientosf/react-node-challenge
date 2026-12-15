import { useState, type FormEvent } from 'react'
import { useAppDispatch } from '../../app/hooks'
import { createPost } from './postsSlice'

export function PostForm() {
  const dispatch = useAppDispatch()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const canSubmit = name.trim() !== '' && description.trim() !== '' && !submitting

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!canSubmit) return
    setSubmitting(true)
    setError(null)
    try {
      await dispatch(
        createPost({ name: name.trim(), description: description.trim() }),
      ).unwrap()
      setName('')
      setDescription('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo crear el post')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <form className="toolbar" onSubmit={(e) => void handleSubmit(e)}>
        <input
          aria-label="Nombre"
          placeholder="Nombre"
          maxLength={100}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          aria-label="Descripción"
          placeholder="Descripción"
          maxLength={500}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit" disabled={!canSubmit}>
          Crear
        </button>
      </form>
      {error && <p className="status status--error">{error}</p>}
    </>
  )
}
