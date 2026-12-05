import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronsDown } from 'lucide-react'
import roboarm from '../Images/WhyUs/roboarm.png'
import arm from '../Images/WhyUs/arm.png'

gsap.registerPlugin(ScrollTrigger)

function WhyUs({ className }) {
  const sectionRef = useRef(null)
  const roboRef = useRef(null)
  const armRef = useRef(null)
  const whyRef = useRef(null)
  const titleRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          toggleActions: 'play reverse play reverse',
        },
      })

      // Title fades down
      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
      )

      // Robo arm slides in from left
      tl.fromTo(
        roboRef.current,
        { x: '-100%', opacity: 0 },
        { x: '0%', opacity: 1, duration: 2, ease: 'power3.out' },
        '-=0.4'
      )

      // Human arm slides in from right
      tl.fromTo(
        armRef.current,
        { x: '100%', opacity: 0 },
        { x: '0%', opacity: 1, duration: 2, ease: 'power3.out' },
        '<' // same time as robo arm
      )

      // Center image emerges from middle (scale + fade)
    //   tl.fromTo(
    //     whyRef.current,
    //     { opacity: 0, scale: 0.6, y: 40 },
    //     { opacity: 0.8, scale: 1, y: 0, duration: 2, ease: 'back.out(1.4)' },
    //     '<'
    //   )
     }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={sectionRef}
      className={`rounded-b-4xl   relative z-10 h-screen bg-black w-full overflow-hidden ${className || ''}`}
    >
      <div className='flex items-center justify-center w-full'>
        <h1
          ref={titleRef}
          className='text-white text-7xl uppercase font-bold w-full text-center pt-10 max-w-3xl'
          style={{ fontFamily: 'Orbitron, sans-serif' }}
        >
          Let Our <span className='text-cyan-300'>Agent</span> Do{' '}
          <span className='text-cyan-300'>Your Work</span>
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
          {/* Ambient cyan aura */}
        

          {/* Horizontal light flare */}
          <div className='pointer-events-none absolute top-1/2 -left-16 -right-16 h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent blur-[1px]' />

          {/* Outer glowing ring */}
          <div className='relative flex h-full w-full items-center justify-center rounded-full border-2 border-cyan-400/60 bg-black/70 shadow-[0_0_50px_rgba(34,211,238,0.35),inset_0_0_30px_rgba(34,211,238,0.2)] backdrop-blur-md'>
            {/* Rotating dashed tech ring */}
            <div className='pointer-events-none absolute inset-3 rounded-full border border-dashed border-cyan-300/45 animate-[spin_35s_linear_infinite]' />

            {/* Secondary solid inner ring */}
            <div className='pointer-events-none absolute inset-6 rounded-full border border-cyan-200/35 bg-[radial-gradient(circle_at_50%_28%,rgba(34,211,238,0.22)_0%,rgba(6,24,38,0.88)_55%,rgba(0,0,0,0.96)_100%)] shadow-[inset_0_0_35px_rgba(34,211,238,0.2)]' />

            {/* Core content */}
            <div className='relative z-10 flex flex-col items-center justify-center px-8 text-center'>
              <ChevronsDown
                size={28}
                className='mb-3 text-cyan-300 drop-shadow-[0_0_10px_rgba(103,232,249,0.8)]'
              />

              <span
                className='text-2xl md:text-3xl font-bold uppercase tracking-[0.18em] text-white drop-shadow-[0_0_14px_rgba(103,232,249,0.5)]'
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                One Input
              </span>

              {/* Center divider with glowing diamond */}
              <div className='my-3 flex w-48 items-center justify-center'>
                <div className='h-px flex-1 bg-gradient-to-r from-transparent to-cyan-300/80' />
                <div className='mx-2 h-2 w-2 rotate-45 bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.95)]' />
                <div className='h-px flex-1 bg-gradient-to-l from-transparent to-cyan-300/80' />
              </div>

              <span
                className='text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300'
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                Verified Requirements
              </span>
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

export default WhyUs