import { beforeEach, describe, expect, it } from "vitest"
import {
  authService,
  coordinationService,
  offerService,
  paymentService,
  waitlistService,
} from "./mockApi"
import { resetDb } from "./mockDb"

describe("demand lifecycle", () => {
  beforeEach(() => {
    resetDb()
  })

  async function createUser() {
    return authService.verifyOtp("09123334455", "12345")
  }

  it("keeps only one active zone for each user and activity", async () => {
    const user = await createUser()
    await waitlistService.join(user.id, "catan", "center")
    await waitlistService.join(user.id, "catan", "west")

    const memberships = await waitlistService.listMine(user.id)
    expect(memberships).toHaveLength(1)
    expect(memberships[0].zoneId).toBe("west")
  })

  it("creates one coordination case when the activity reaches threshold", async () => {
    const user = await createUser()
    await waitlistService.join(user.id, "catan", "center")
    await waitlistService.join(user.id, "catan", "center")

    const cases = await coordinationService.list()
    expect(cases).toHaveLength(1)
    expect(cases[0].status).toBe("open")
  })

  it("confirms an event only after the minimum successful payments", async () => {
    const user = await createUser()
    await waitlistService.join(user.id, "catan", "center")
    const [coordinationCase] = await coordinationService.list()
    const offer = await offerService.publish({
      caseId: coordinationCase.id,
      venueId: "didar-cafe",
      startsAt: new Date(Date.now() + 86_400_000).toISOString(),
      price: 320_000,
    })

    expect(offer.status).toBe("paymentPending")
    const result = await paymentService.pay(offer.id, user.id, true)
    const confirmed = await offerService.get(offer.id)

    expect(result.confirmed).toBe(true)
    expect(confirmed?.status).toBe("confirmed")
  })

  it("does not expose the real demand count in the user waitlist response", async () => {
    const user = await createUser()
    await waitlistService.join(user.id, "catan", "center")
    const [waitlist] = await waitlistService.listMine(user.id)

    expect(waitlist).not.toHaveProperty("activeCount")
    expect(waitlist.status).toBe("coordinating")
  })
})
