import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useAuth } from '../../hooks/useAuth'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import { setApiFormErrors } from '../../utils/apiErrors'

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, 'Password is required'),
})

type LoginFormValues = z.infer<typeof loginSchema>

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = async (values: LoginFormValues) => {
    try {
      await login(values)
      navigate('/dashboard')
    } catch (error) {
      setApiFormErrors(error, setError)
    }
  }

  return (
    <section style={{ maxWidth: 420, margin: '3rem auto' }}>
      <h2>Sign in</h2>
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'grid', gap: 12 }}>
        <Input placeholder="Email" {...register('email')} />
        {errors.email && <small style={{ color: '#b91c1c' }}>{errors.email.message}</small>}
        <Input type="password" placeholder="Password" {...register('password')} />
        {errors.password && <small style={{ color: '#b91c1c' }}>{errors.password.message}</small>}
        {errors.root && <small style={{ color: '#b91c1c' }}>{errors.root.message}</small>}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Signing in...' : 'Login'}
        </Button>
      </form>
      <p>
        Need an account? <Link to="/register">Register</Link>
      </p>
    </section>
  )
}
