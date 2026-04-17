import React, { useEffect, useRef, useState } from 'react'

const Carousel = () => {
  const [slides, setSlides] = useState([])
  const [current, setCurrent] = useState(0)
  const timeoutRef = useRef(null)

  // fetch from DB
  useEffect(() => {
    fetch("http://localhost:5050/api/carousel")
      .then(res => res.json())
      .then(data => setSlides(data))
      .catch(err => console.error(err))
  }, [])

  // auto slide
  useEffect(() => {
    if (slides.length === 0) return

    timeoutRef.current = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 3500)

    return () => clearTimeout(timeoutRef.current)
  }, [current, slides])

  const goTo = (idx) => setCurrent(idx)

  return (
    <div className="flex flex-col justify-center items-center mt-8 w-full">
      <div className="flex align-center justify-center text-[#050a30] text-2xl sm:text-3xl font-bold my-4 text-center">
        <h2>MINDROID - Digital Magazine</h2>
      </div>

      <div className="carousel relative w-full mx-4 md:w-[75vw] max-w-6xl h-[50vh] md:h-[80vh] aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-2xl/30 ring-1 ring-primary/10 md:mx-auto flex justify-center items-center">

        {slides.map((slide, idx) => (
          <div
            key={slide.id || idx}
            className={`carousel-item absolute w-full h-full transition-opacity duration-700 flex justify-center items-center ${idx === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
          >
            <img
              src={slide.image_url}
              className="object-cover w-full h-full"
              alt={`Slide ${idx + 1}`}
              loading="lazy"
            />

            {/* Description overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-start pt-4 sm:pt-8 md:pt-12 lg:pt-20 p-4 bg-black/40 text-white">
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-center font-bold">
                {slide.description}
              </p>
            </div>

            {/* Buttons */}
            <div className="absolute left-4 right-4 bottom-4 flex justify-between">
              <button
                className="btn btn-circle bg-[#f89b54] btn-sm md:btn-md"
                onClick={() => goTo((current - 1 + slides.length) % slides.length)}
                type="button"
              >
                ❮
              </button>

              <button
                className="btn btn-circle bg-[#f89b54] btn-sm md:btn-md"
                onClick={() => goTo((current + 1) % slides.length)}
                type="button"
              >
                ❯
              </button>
            </div>
          </div>
        ))}

        {/* Dots */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full ${
                idx === current ? 'bg-accent' : 'bg-base-200'
              } border border-primary`}
              onClick={() => goTo(idx)}
              type="button"
            />
          ))}
        </div>

      </div>
    </div>
  )
}

export default Carousel