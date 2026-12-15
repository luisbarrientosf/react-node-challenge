import { Plus } from 'lucide-react'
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
    <form
      className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs sm:p-6"
      onSubmit={(e) => void handleSubmit(e)}
    >
      <h3 className="text-base font-semibold tracking-tight">Nuevo post</h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] sm:items-end">
        <label className="grid gap-1.5">
          <span className="text-xs font-medium text-stone-600">Nombre</span>
          <input
            className="field"
            placeholder="Nombre"
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label className="grid gap-1.5">
          <span className="text-xs font-medium text-stone-600">Descripción</span>
          <input
            className="field"
            placeholder="Descripción"
            maxLength={500}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>
        <button
          type="submit"
          className="btn-primary mt-1 w-full sm:mt-0 sm:w-auto"
          disabled={!canSubmit}
        >
          <Plus className="size-4" aria-hidden="true" />
          {submitting ? 'Creando…' : 'Crear'}
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {error}
        </p>
      )}
    </form>
  )
}
