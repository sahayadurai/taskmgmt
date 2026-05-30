import { useEffect, useState } from 'react'

export function useForm(initialValues, validate, onSubmit) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  useEffect(() => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
  }, [initialValues])

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const handleBlur = (event) => {
    const { name } = event.target
    setTouched((current) => ({
      ...current,
      [name]: true,
    }))
    setErrors(validate(values))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validate(values)
    setErrors(validationErrors)
    setTouched(Object.keys(values).reduce((acc, field) => ({ ...acc, [field]: true }), {}))

    if (Object.keys(validationErrors).length === 0) {
      onSubmit(values)
    }
  }

  const resetForm = (newValues = initialValues) => {
    setValues(newValues)
    setErrors({})
    setTouched({})
  }

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
  }
}
