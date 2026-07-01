import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function useHomePageMotion(isReady: boolean) {
  const scope = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!isReady) return

      const media = gsap.matchMedia()

      media.add(
        {
          motionAllowed: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 721px)",
        },
        (context) => {
          const { motionAllowed, desktop } = context.conditions as {
            motionAllowed: boolean
            desktop: boolean
          }

          if (!motionAllowed) {
            gsap.set("[data-motion]", { clearProps: "all" })
            return
          }

          const heroTimeline = gsap.timeline({
            defaults: { ease: "power3.out" },
          })

          heroTimeline
            .from(".hero__copy > *", {
              autoAlpha: 0,
              y: 32,
              duration: 0.75,
              stagger: 0.09,
            })
            .from(
              ".hero__visual",
              {
                autoAlpha: 0,
                scale: 0.88,
                rotation: desktop ? 4 : 0,
                duration: 1.05,
              },
              0.12
            )
            .from(
              ".hero__card",
              {
                autoAlpha: 0,
                y: 26,
                duration: 0.7,
                stagger: 0.08,
              },
              0.3
            )
            .from(
              ".hero__pill",
              {
                autoAlpha: 0,
                scale: 0.7,
                duration: 0.55,
                stagger: 0.1,
              },
              0.6
            )
            .from(
              ".hero__scroll-cue",
              { autoAlpha: 0, y: -8, duration: 0.5 },
              0.9
            )

          let cleanupTilt: (() => void) | undefined

          if (desktop) {
            gsap.to(".hero__card--main", {
              y: -8,
              duration: 2.4,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            })
            gsap.to(".hero__pill", {
              y: -6,
              duration: 2.2,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
              stagger: { each: 0.4, from: "random" },
            })
            gsap.to(".hero__scroll-cue", {
              y: 6,
              duration: 1.1,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            })
            gsap.to(".hero__blob--a", {
              x: -60,
              y: 40,
              duration: 16,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            })
            gsap.to(".hero__blob--b", {
              x: 50,
              y: -30,
              duration: 19,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            })

            const stack = document.querySelector<HTMLElement>(".hero__stack")
            const heroSection = document.querySelector<HTMLElement>(".hero")
            if (stack && heroSection) {
              const rotateX = gsap.quickTo(stack, "rotationX", {
                duration: 0.6,
                ease: "power3.out",
              })
              const rotateY = gsap.quickTo(stack, "rotationY", {
                duration: 0.6,
                ease: "power3.out",
              })

              const handlePointerMove = (event: PointerEvent) => {
                const bounds = heroSection.getBoundingClientRect()
                const relativeX = (event.clientX - bounds.left) / bounds.width
                const relativeY = (event.clientY - bounds.top) / bounds.height
                rotateY((relativeX - 0.5) * 16)
                rotateX((0.5 - relativeY) * 16)
              }
              const resetTilt = () => {
                rotateX(0)
                rotateY(0)
              }

              heroSection.addEventListener("pointermove", handlePointerMove)
              heroSection.addEventListener("pointerleave", resetTilt)

              cleanupTilt = () => {
                heroSection.removeEventListener(
                  "pointermove",
                  handlePointerMove
                )
                heroSection.removeEventListener("pointerleave", resetTilt)
              }
            }

            gsap.to(".hero__visual", {
              yPercent: 12,
              ease: "none",
              scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: 0.8,
              },
            })
          }

          gsap.utils
            .toArray<HTMLElement>("[data-reveal-section]")
            .forEach((section) => {
              const heading = section.querySelector("[data-reveal-heading]")
              const items = section.querySelectorAll("[data-reveal-item]")

              if (heading) {
                gsap.from(heading, {
                  autoAlpha: 0,
                  y: 28,
                  duration: 0.7,
                  ease: "power3.out",
                  scrollTrigger: {
                    trigger: section,
                    start: "top 82%",
                    once: true,
                  },
                })
              }

              if (items.length) {
                gsap.from(items, {
                  autoAlpha: 0,
                  y: 34,
                  duration: 0.7,
                  ease: "power3.out",
                  stagger: 0.1,
                  scrollTrigger: {
                    trigger: items[0],
                    start: "top 86%",
                    once: true,
                  },
                })
              }
            })

          gsap.fromTo(
            ".steps-grid__progress",
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: ".steps-grid",
                start: "top 75%",
                end: "bottom 55%",
                scrub: 0.5,
              },
            }
          )

          return cleanupTilt
        }
      )

      return () => media.revert()
    },
    { scope, dependencies: [isReady], revertOnUpdate: true }
  )

  return scope
}
