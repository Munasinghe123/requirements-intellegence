import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { UserRound, ArrowUpRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import toast from 'react-hot-toast'
import { authApi } from '../../api/api'
import { loginSuccess } from '../../Redux/UserSlice'
import { decideRoute } from '../../components/DecideRoute'
import roboarm from '../../Images/WhyUs/roboarm.png'
import arm from '../../Images/WhyUs/arm.png'

gsap.registerPlugin(ScrollTrigger)

function JoinUs({ className }) {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [guestLoading, setGuestLoading] = useState(false)

  const isAuthenticated = useSelector((state) => state.user.isAuthenticated)
  const user = useSelector((state) => state.user.userInfo)

  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const roboRef = useRef(null)
  const armRef = useRef(null)
  const whyRef = useRef(null)

  const handleGuestLogin = async () => {
    if (guestLoading) return
    try {
      setGuestLoading(true)
      const response = await authApi.post('/auth/guest')
      dispatch(loginSuccess(response.data))
      toast.success('Signed in as Guest!')
      navigate(decideRoute(response.data.user))
    } catch (error) {
      const message =
        error.response?.data?.detail ||
        error.response?.data?.error ||
        'Unable to start guest session'
      toast.error(message)
    } finally {
      setGuestLoading(false)
    }
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading smooth scroll-scrubbed rise (same motion as Problem Statement)
      gsap.fromTo(
        headingRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 92%',
            end: 'top 35%',
            scrub: 1.2,
            refreshPriority: 5,
          },
        }
      )

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=1100',
          pin: true,
          scrub: 1,
          refreshPriority: 4,
          anticipatePin: 1,
        },
      })

      // Robo arm slides in from left
      tl.fromTo(
        roboRef.current,
        { x: '-100%', opacity: 0 },
        { x: '0%', opacity: 1, duration: 1.4, ease: 'power2.out' }
      )

      // Human arm slides in from right at the same time
      tl.fromTo(
        armRef.current,
        { x: '100%', opacity: 0 },
        { x: '0%', opacity: 1, duration: 1.4, ease: 'power2.out' },
        '<'
      )

      // Center HUD ring emerges as the hands meet
      tl.fromTo(
        whyRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' },
        '-=0.8'
      )

      // Brief hold before unpinning to reveal the Footer curtain
      tl.to({}, { duration: 0.3 })
    }, sectionRef)

    // Refresh in page order (not creation order) so pin spacing stacks correctly
    ScrollTrigger.sort()
    ScrollTrigger.refresh()

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={sectionRef}
      className={`rounded-b-4xl border-b border-white/30 shadow-[0_24px_60px_rgba(0,0,0,0.85)] relative z-10 h-screen bg-[linear-gradient(to_bottom,#04070E_0%,#020408_30%,#000000_65%,#000000_100%)] w-full overflow-hidden ${className || ''}`}
    >
      <div className='flex items-center justify-center w-full'>
        <h1
          ref={headingRef}
          className='text-white text-6xl uppercase font-bold w-full text-center pt-10 max-w-3xl will-change-transform'
          style={{ fontFamily: 'Orbitron, sans-serif' }}
        >
          Team Up With <span className='text-cyan-300'>ReqIntel</span> Today
        </h1>
      </div>

      <div className='flex items-center justify-center w-full h-full'>

        <img
          ref={roboRef}
          src={roboarm}
          className='absolute z-0 left-0 -bottom-20 h-full object-cover'
        />

        <div
          ref={whyRef}
          className='absolute z-10 bottom-16 left-1/2 -translate-x-1/2 flex h-80 w-80 md:h-96 md:w-96 items-center justify-center rounded-full'
        >
        
       
          <div className='relative flex h-full w-full items-center justify-center rounded-full border-2 border-cyan-400/60 bg-black/70  backdrop-blur-md'>
            <div className='pointer-events-none absolute inset-3 rounded-full border border-dashed border-cyan-300/45 animate-[spin_35s_linear_infinite]' />

            <div className='pointer-events-none absolute inset-6 rounded-full border border-cyan-200/35 bg-[radial-gradient(circle_at_50%_28%,rgba(34,211,238,0.22)_0%,rgba(6,24,38,0.88)_55%,rgba(0,0,0,0.96)_100%)] shadow-[inset_0_0_35px_rgba(34,211,238,0.2)]' />

            <div className='relative z-10 flex flex-col items-center justify-center px-8 text-center'>
              <span
                className='text-[10px] font-semibold uppercase tracking-[0.24em] text-white'
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                One Input
              </span>

              <span
                className='mt-1.5 text-base md:text-lg font-bold uppercase tracking-[0.12em] text-white drop-shadow-[0_0_14px_rgba(103,232,249,0.45)]'
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                Ship Clear Specs
              </span>

              <div className='my-3 flex w-40 items-center justify-center'>
                <div className='h-px flex-1 bg-gradient-to-r from-transparent to-cyan-300/80' />
                <div className='mx-2 h-2 w-2 rotate-45 bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.95)]' />
                <div className='h-px flex-1 bg-gradient-to-l from-transparent to-cyan-300/80' />
              </div>

              <div className='mt-1 flex flex-col items-center gap-2.5'>
                {isAuthenticated ? (
                  <button
                    onClick={() => navigate(decideRoute(user))}
                    className='w-52 inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-xs sm:text-sm font-semibold uppercase tracking-wide text-black transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_24px_rgba(34,211,238,0.55)] active:scale-95 cursor-pointer'
                    style={{
                      background:
                        'linear-gradient(90deg, #FFFFFF 0%, #B8F6FF 20%, #2DDCFF 50%, #139DAF 80%)',
                    }}
                  >
                    <UserRound size={16} strokeWidth={2.5} />
                    <span>Dashboard</span>
                  </button>
                ) : (
                  <button
                    onClick={handleGuestLogin}
                    disabled={guestLoading}
                    className='w-52 inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-xs sm:text-sm font-semibold uppercase tracking-wide text-black transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_24px_rgba(34,211,238,0.55)] active:scale-95 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed'
                    style={{
                      background:
                        'linear-gradient(90deg, #FFFFFF 0%, #B8F6FF 20%, #2DDCFF 50%, #139DAF 80%)',
                    }}
                  >
                    <UserRound size={16} strokeWidth={2.5} />
                    <span>{guestLoading ? 'Entering...' : 'Try as Guest'}</span>
                  </button>
                )}

                <button
                  onClick={() =>
                    navigate('/get-started', { state: { mode: 'signup' } })
                  }
                  className='group relative w-52 overflow-hidden inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-[#040912]/90 px-6 py-2.5 text-xs sm:text-sm font-semibold uppercase tracking-wide text-white/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_12px_28px_rgba(0,0,0,0.75)] transition-all duration-300 hover:border-cyan-300/60 hover:bg-[#071624] hover:text-cyan-100 hover:shadow-[inset_0_1px_0_rgba(103,232,249,0.45),0_0_24px_rgba(34,211,238,0.25)] active:scale-95 cursor-pointer'
                >
                  <span
                    aria-hidden='true'
                    className='pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100'
                  />
                  <span>Sign Up</span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={2.2}
                    className='text-cyan-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        <img
          ref={armRef}
          src={arm}
          className='absolute z-0 -right-5 -bottom-20 h-full object-cover'
        />
      </div>
    </div>
  )
}

export default JoinUs