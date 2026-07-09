import { useSelector } from 'react-redux'
import { Link,useNavigate } from 'react-router'

const Protected = ({ children }) => {
  const user = useSelector((state) => state.auth.user)
  const loading = useSelector((state) => state.auth.loading)
  const navigate = useNavigate()

  if (loading) {
    return (
      <main className='flex min-h-screen items-center justify-center bg-[#07090f] px-4 text-white'>
        <div className='rounded-3xl border border-white/10 bg-white/10 px-8 py-6 shadow-2xl shadow-cyan-500/10 backdrop-blur'>
          <div className='mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent' />
          <p className='text-lg font-medium text-zinc-200'>Loading your workspace...</p>
        </div>
      </main>
    )
  }

  if (!user) {
    return (
      <main className='flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(49,184,198,0.2),_transparent_50%),linear-gradient(135deg,_#07090f_0%,_#111827_100%)] px-4 py-10 text-white'>
        <section className='w-full max-w-md rounded-3xl border border-white/10 bg-[#0f172a]/80 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl'>
          <div className='mb-6 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm font-medium text-cyan-300'>
            Welcome back
          </div>
          <h1 className='mb-3 text-3xl font-semibold tracking-tight'>Access your AI workspace</h1>
          <p className='mb-8 text-sm leading-6 text-zinc-300'>Sign in to continue chatting, manage your conversations, and get smart answers instantly.</p>

          <div className='flex flex-col gap-3'>
            <Link
              to='/login'
              className='rounded-2xl bg-cyan-500 px-4 py-3 text-center font-semibold text-slate-950 transition hover:bg-cyan-400'
            >
              Login
            </Link>
            <Link
              to='/register'
              className='rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-center font-semibold text-white transition hover:bg-white/10'
            >
              Create account
            </Link>
          </div>

          <p className='mt-6 text-center text-sm text-zinc-400'>
            New here?{' '}
            <Link to='/register' className='font-semibold text-cyan-300 transition hover:text-cyan-200'>
              Register now
            </Link>
          </p>
        </section>
      </main>
    )
  }

  return <div>{children}</div>
}

export default Protected