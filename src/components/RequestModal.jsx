import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import Modal from './ui/Modal'
import Button from './ui/Button'
import { Field, Select, Textarea } from './ui/Field'

export default function RequestModal({ open, onClose, target, preselectedSkill = '' }) {
  const { currentUser, sendRequest } = useApp()
  const { toast } = useToast()
  const [skill, setSkill] = useState(preselectedSkill || (target?.offers?.[0]?.skill ?? ''))
  const [offerSkill, setOfferSkill] = useState(currentUser?.offers?.[0]?.skill ?? '')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!target) return null

  const reset = () => {
    setSkill(preselectedSkill || target?.offers?.[0]?.skill || '')
    setOfferSkill(currentUser?.offers?.[0]?.skill || '')
    setMessage('')
    setError('')
  }

  const handleClose = () => {
    reset()
    onClose()
  }

  const submit = (e) => {
    e.preventDefault()
    setError('')
    if (!skill) {
      setError('Choose a skill you would like to learn from them.')
      return
    }
    setSubmitting(true)
    const res = sendRequest({ toId: target.id, skill, offerSkill, message })
    setSubmitting(false)
    if (!res.ok) {
      setError(res.error)
      return
    }
    toast(`Exchange request sent to ${target.name.split(' ')[0]}.`, 'success')
    handleClose()
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={`Start an exchange with ${target.name.split(' ')[0]}`}
      description="Propose a skill swap. They can accept, decline, or suggest another time."
      footer={
        <>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button form="request-form" type="submit" loading={submitting}>
            Send request
          </Button>
        </>
      }
    >
      <form id="request-form" onSubmit={submit} className="space-y-4">
        <Field label="What do you want to learn?" htmlFor="req-skill" required>
          <Select id="req-skill" value={skill} onChange={(e) => setSkill(e.target.value)}>
            <option value="">Select one of their skills…</option>
            {(target.offers || []).map((o) => (
              <option key={o.id} value={o.skill}>
                {o.skill} · {o.level}
              </option>
            ))}
          </Select>
        </Field>

        <Field
          label="What can you offer in return?"
          htmlFor="req-offer"
          hint={
            (currentUser?.offers || []).length
              ? 'Reciprocal swaps are accepted far more often.'
              : 'You have not listed any skills yet — you can still send a request.'
          }
        >
          <Select id="req-offer" value={offerSkill} onChange={(e) => setOfferSkill(e.target.value)}>
            <option value="">No specific skill — happy to discuss</option>
            {(currentUser?.offers || []).map((o) => (
              <option key={o.id} value={o.skill}>
                {o.skill} · {o.level}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Message" htmlFor="req-message">
          <Textarea
            id="req-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Introduce yourself and suggest a format or time that works for you."
          />
        </Field>

        {error && (
          <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>
        )}
      </form>
    </Modal>
  )
}
