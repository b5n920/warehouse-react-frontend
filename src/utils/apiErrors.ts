import { isAxiosError } from 'axios'
import type { FieldValues, Path, UseFormSetError } from 'react-hook-form'

type ZodIssue = { path?: Array<string | number>; message?: string }

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function applyFieldErrors<T extends FieldValues>(
  fields: Record<string, unknown>,
  setError: UseFormSetError<T>,
) : boolean {
  let applied = false
  for (const [field, value] of Object.entries(fields)) {
    const message = Array.isArray(value) ? value[0] : value
    if (typeof message === 'string' && message.length > 0) {
      setError(field as Path<T>, { type: 'server', message })
      applied = true
    }
  }
  return applied
}

function applyIssues<T extends FieldValues>(issues: ZodIssue[], setError: UseFormSetError<T>) {
  let applied = false
  for (const issue of issues) {
    const field = issue.path?.[0]
    if (typeof field === 'string' && issue.message) {
      setError(field as Path<T>, { type: 'server', message: issue.message })
      applied = true
    }
  }
  return applied
}

export function setApiFormErrors<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
) {
  if (!isAxiosError(error)) {
    setError('root', { type: 'server', message: 'Something went wrong. Please try again.' })
    return
  }

  const data = error.response?.data

  if (!isRecord(data)) {
    setError('root', {
      type: 'server',
      message: error.message || 'Request failed. Please try again.',
    })
    return
  }

  let hasFieldError = false

  if (Array.isArray(data.issues)) {
    hasFieldError = applyIssues(data.issues as ZodIssue[], setError) || hasFieldError
  }

  if (isRecord(data.issues)) {
    const issues = data.issues as {
      fieldErrors?: Record<string, unknown>
      formErrors?: unknown[]
    }

    if (isRecord(issues.fieldErrors)) {
      hasFieldError = applyFieldErrors(issues.fieldErrors, setError) || hasFieldError
    }

    if (Array.isArray(issues.formErrors) && issues.formErrors.length > 0) {
      const firstFormError = issues.formErrors.find(
        (item): item is string => typeof item === 'string' && item.length > 0,
      )
      if (firstFormError) {
        setError('root', { type: 'server', message: firstFormError })
      }
    }
  }

  if (Array.isArray(data.errors)) {
    hasFieldError = applyIssues(data.errors as ZodIssue[], setError) || hasFieldError
  }

  if (isRecord(data.errors) && 'fieldErrors' in data.errors) {
    const fieldErrors = (data.errors as { fieldErrors?: Record<string, unknown> }).fieldErrors
    if (fieldErrors) {
      hasFieldError = applyFieldErrors(fieldErrors, setError) || hasFieldError
    }
  } else if (isRecord(data.errors) && !Array.isArray(data.errors)) {
    hasFieldError = applyFieldErrors(data.errors, setError) || hasFieldError
  }

  if (isRecord(data.details)) {
    hasFieldError = applyFieldErrors(data.details, setError) || hasFieldError
  }

  const rootMessage =
    typeof data.message === 'string'
      ? data.message
      : typeof data.error === 'string'
        ? data.error
        : null

  if (rootMessage && !hasFieldError) {
    setError('root', { type: 'server', message: rootMessage })
  }
}
