import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useLocation } from "react-router-dom"

gsap.registerPlugin(useGSAP, ScrollTrigger)

const COLLECTION_SELECTOR = [
  '[class*="-grid"]',
  '[class*="-list"]',
  ".chips",
  ".zone-options",
  ".facts",
  ".demo-logins",
  ".admin-table",
  ".stats-grid",
].join(", ")

// Pure layout wrappers that carry no motion meaning of their own; unwrap
// through them so the real content blocks (heading, grid, panel, form...)
// are what gets revealed, without requiring every page to add data-attrs.
const TRANSPARENT_WRAPPER_SELECTOR = ".section, .container, .detail-layout"

const DONE_ATTR = "data-motion-done"

function findBlockHost(node: HTMLElement): HTMLElement {
  for (let depth = 0; depth < 5; depth += 1) {
    const children = node.children
    if (children.length !== 1) return node
    const onlyChild = children[0]
    if (!(onlyChild instanceof HTMLElement)) return node
    if (!onlyChild.matches(TRANSPARENT_WRAPPER_SELECTOR)) return node
    node = onlyChild
  }
  return node
}

/**
 * Generic scroll/entrance reveal for route content that does not already own
 * bespoke motion (see useHomePageMotion). Wrap a layout's outlet container
 * with the returned ref; every direct content block reveals as it appears,
 * and an internal MutationObserver re-triggers reveal when async data
 * replaces a loading/empty block. Mobile gets one quick, non-scroll-bound
 * fade so low-power devices never pay for scrubbed/staggered timelines.
 */
export function usePageMotion() {
  const scope = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()

  useGSAP(
    () => {
      const root = scope.current
      if (!root) return
      if (root.querySelector("[data-reveal-section], [data-motion]")) return

      const host = findBlockHost(root)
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

          const reveal = () => {
            const blocks = Array.from(host.children).filter(
              (child) => !child.hasAttribute(DONE_ATTR)
            ) as HTMLElement[]
            if (!blocks.length) return

            blocks.forEach((block) => block.setAttribute(DONE_ATTR, ""))

            if (!motionAllowed) {
              gsap.set(blocks, { clearProps: "all" })
              return
            }

            if (!desktop) {
              gsap.from(blocks, {
                autoAlpha: 0,
                y: 14,
                duration: 0.4,
                ease: "power2.out",
                stagger: 0.04,
              })
              return
            }

            blocks.forEach((block) => {
              const items = block.matches(COLLECTION_SELECTOR)
                ? (Array.from(block.children) as HTMLElement[])
                : []
              const targets = items.length > 1 ? items : [block]

              gsap.from(targets, {
                autoAlpha: 0,
                y: 30,
                duration: 0.7,
                ease: "power3.out",
                stagger: targets.length > 1 ? 0.08 : 0,
                scrollTrigger: {
                  trigger: block,
                  start: "top 88%",
                  once: true,
                },
              })
            })
          }

          reveal()

          const observer = new MutationObserver(reveal)
          observer.observe(host, { childList: true })

          return () => observer.disconnect()
        }
      )

      return () => media.revert()
    },
    { scope, dependencies: [pathname], revertOnUpdate: true }
  )

  return scope
}
