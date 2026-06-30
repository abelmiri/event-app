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
              ".hero__signal",
              {
                autoAlpha: 0,
                scale: 0.7,
                duration: 0.55,
                stagger: 0.1,
              },
              0.55
            )

          gsap.to(".hero__orbit", {
            rotation: 360,
            duration: 34,
            ease: "none",
            repeat: -1,
          })
          gsap.to(".hero__visual-core", {
            y: -8,
            duration: 2.4,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          })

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

          if (desktop) {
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
        }
      )

      return () => media.revert()
    },
    { scope, dependencies: [isReady], revertOnUpdate: true }
  )

  return scope
}
