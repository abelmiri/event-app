# Demand-Driven Product Rules

These are product invariants. Preserve them unless the user explicitly changes
the business model.

## Core model

- This product is demand-driven, not a conventional catalog of already
  confirmed events.
- The primary flow is:
  `activity → service zone → waitlist → threshold → operator coordination → offer → payment → confirmed event`.
- Activities are exact choices beneath a category. For example, `Catan` is an
  activity under `board-games`, not a generic note attached to an event.
- Each activity defines its own minimum participants, maximum participants,
  duration, equipment, and venue requirements.

## Location and privacy

- Users select an admin-defined city zone polygon. Never require or persist
  their precise home address or GPS position for waitlist matching.
- A user may have only one active zone for a given activity. Selecting another
  zone must transfer or deactivate the previous membership so the same person
  cannot inflate demand.
- Public user views expose only qualitative states:
  `collecting`, `nearThreshold`, `coordinating`, `offerSent`, or `confirmed`.
- Never expose the real member count or identities before confirmation. Exact
  counts are restricted to authorized admin/operator views.

## Waitlist lifecycle

- Waitlist membership is free, can be left voluntarily, and expires after 30
  days unless renewed.
- Expired or inactive memberships do not count toward thresholds.
- Reaching the threshold creates at most one active coordination case for that
  waitlist. This operation must remain idempotent.
- Reaching the threshold does not mean the event is confirmed; it only starts
  operator coordination.

## Coordination, offers, and payment

- Venues do not have accounts in the current product. An operator records
  offline calls and coordination results.
- Rank venue candidates by activity support, capacity, zone proximity, and
  available equipment.
- The operator chooses the venue, time, price, capacity, and payment deadline.
- Joining a waitlist never charges the user. Payment is requested only after an
  offer exists.
- Send offers in waitlist order up to capacity. An expired or unpaid offer seat
  should become available to the next eligible member.
- Confirm an event only after successful payments reach the activity minimum.
  Failed payments must not reserve a seat.

## Roles

- `user` routes belong under `/app`; `admin` and `operator` routes belong under
  `/admin`.
- A signed-in user who opens a route for the wrong role must be redirected to
  their own dashboard, not to the public homepage.
- Keep the fast demo sign-in behavior working:
  - admin phone: `09120000000`
  - operator phone: `09121111111`
  - mock OTP: `12345`
- Demo sign-in buttons must perform authentication and navigation. They must
  never merely fill an input while being labeled as sign-in actions.
