
import { useEffect } from 'react'

export default function PreviewAutoScroll() {
  useEffect(() => {
    let animationId = null
    let lastTime = 0

    const stop = () => {
      if (animationId) {
        cancelAnimationFrame(animationId)
        animationId = null
      }
    }

    const reset = () => {
      stop()
      window.scrollTo(0, 0)
    }

    // const start = () => {
    //   stop()
    //   window.scrollTo(0, 0)

    //   lastTime = 0

    //   const scroll = (time) => {
    //     if (!lastTime) lastTime = time

    //     const delta = time - lastTime
    //     lastTime = time

    //     const maxScroll =
    //       document.documentElement.scrollHeight -
    //       window.innerHeight

    //     if (window.scrollY >= maxScroll) {
    //       animationId = null
    //       return
    //     }

    //     window.scrollBy(0, delta * 0.045)

    //     animationId = requestAnimationFrame(scroll)
    //   }

    //   animationId = requestAnimationFrame(scroll)
    // }

    const start = () => {
  stop()
  window.scrollTo(0, 0)

  // استنى لحد ما الصفحة تاخد ارتفاعها الحقيقي
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      lastTime = 0

      const scroll = (time) => {
        if (!lastTime) lastTime = time
        const delta = time - lastTime
        lastTime = time

        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight

        if (window.scrollY >= maxScroll) {
          animationId = null
          return
        }

        window.scrollBy(0, delta * 0.045)
        animationId = requestAnimationFrame(scroll)
      }

      animationId = requestAnimationFrame(scroll)
    })
  })
}

    const handleMessage = (event) => {
      if (event.source !== window.parent) return

      switch (event.data?.type) {
        case 'WESAL_PREVIEW_START':
          start()
          break

        case 'WESAL_PREVIEW_STOP':
          stop()
          break

        case 'WESAL_PREVIEW_RESET':
          reset()
          break

        default:
          break
      }
    }

    window.addEventListener('message', handleMessage)

    return () => {
      stop()
      window.removeEventListener('message', handleMessage)
    }
  }, [])

  return null
}
