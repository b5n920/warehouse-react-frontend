import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useAuth } from '../../hooks/useAuth'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import { setApiFormErrors } from '../../utils/apiErrors'

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

type RegisterFormValues = z.infer<typeof registerSchema>

export default function RegisterPage() {
  const navigate = useNavigate()
  const { register: registerUser } = useAuth()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = async (values: RegisterFormValues) => {
    try {
      await registerUser(values)
      navigate('/dashboard')
    } catch (error) {
      setApiFormErrors(error, setError)
    }
  }

  return (
    <section style={{ maxWidth: 420, margin: '3rem auto' }}>
      <h2>Create account</h2>
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'grid', gap: 12 }}>
        <Input placeholder="Email" {...register('email')} />
        {errors.email && <small style={{ color: '#b91c1c' }}>{errors.email.message}</small>}
        <Input type="password" placeholder="Password" {...register('password')} />
        {errors.password && <small style={{ color: '#b91c1c' }}>{errors.password.message}</small>}
        {errors.root && <small style={{ color: '#b91c1c' }}>{errors.root.message}</small>}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating...' : 'Register'}
        </Button>
      </form>
      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </section>
  )
}
