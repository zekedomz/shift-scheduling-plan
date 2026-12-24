# Requirements

## Problem

The manager collects availability by text, builds the week by hand and posts a photo of it. Late texts get missed, people are scheduled when they can't work, and swaps happen without the manager knowing.

## Goals

- Build a week's schedule in less time.
- Stop scheduling people when they're unavailable.
- Give everyone one current schedule to check.

## Who uses it

| Role | Needs |
|---|---|
| Manager | Build, adjust and publish the schedule; approve swaps |
| Staff | Submit availability, see shifts, request swaps |
| Owner | See scheduled hours |

## Must do

| ID | Requirement | In prototype? |
|---|---|---|
| R1 | Staff can say which shifts they can work each day | Yes |
| R2 | The manager can set how many people each shift needs | No, fixed |
| R3 | The system drafts a schedule from availability | Yes |
| R4 | Nobody is assigned a shift they said they can't work | Yes |
| R5 | Nobody goes over their weekly hour limit | Yes |
| R6 | Shifts that can't be filled are clearly shown | Yes |
| R7 | The manager can change any assignment and is warned about broken rules | Yes |
| R8 | Published schedules are visible to all staff, and changes send a notification | No |
| R9 | A swap needs manager approval | No |

## Other requirements

- Works on a phone, since that's how staff would check it.
- A new employee can submit availability without training.
- Staff can see the schedule but not each other's reasons for being off.

## Out of scope for version 1

Payroll, time clock, tip tracking and demand forecasting.

## Assumptions to confirm

- Lunch is 6 hours and dinner is 7.
- One person can work both shifts in a day if their hours allow it.
- A 40-hour weekly limit is the default. Real limits would need checking against company policy and labor law.

## Questions I'd ask a real client

1. What goes wrong most often with the schedule today?
2. Which shifts are hardest to fill?
3. Are some people required on certain shifts, such as a bartender or a closer?
4. How far ahead must the schedule be posted?
5. Who can approve a swap when the manager is off?
