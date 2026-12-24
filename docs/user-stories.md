# User Stories

Priority: **Must** is needed for version 1, **Should** is next, **Could** is later. Points are rough size estimates.

| ID | Story | Priority | Points | Requirement |
|---|---|---|---|---|
| S1 | As a server, I want to enter my availability on my phone so I'm not scheduled during class. | Must | 5 | R1, R4 |
| S2 | As a manager, I want a draft schedule built for me so I only fix exceptions. | Must | 8 | R3, R5 |
| S3 | As a manager, I want to see open shifts right away so I can find cover early. | Must | 3 | R6 |
| S4 | As a manager, I want a warning when a change breaks a rule so I catch mistakes before posting. | Must | 5 | R7 |
| S5 | As a server, I want to be told when the schedule is posted or changed so I'm never surprised. | Must | 5 | R8 |
| S6 | As a manager, I want to set staff needed per shift so weekends get more people. | Must | 3 | R2 |
| S7 | As a server, I want to request a swap so I can handle a conflict without group texts. | Should | 8 | R9 |
| S8 | As an owner, I want weekly hours by person so I can see who's near their limit. | Could | 3 | R5 |

## Acceptance criteria for the first three

**S1: Enter availability**
- Given it's before the deadline, when I mark Tuesday dinner as unavailable, then I'm not assigned Tuesday dinner.
- Given I haven't changed anything, then last week's availability is used.
- Given the deadline has passed, then I see a message to contact the manager.

**S2: Draft a schedule**
- Given everyone's availability, when I build the schedule, then nobody is assigned outside it or over their hour limit.
- Given two people can work a shift, then the one with fewer hours so far is chosen.
- Given the same availability, then the draft comes out the same every time.

**S3: See open shifts**
- Given a shift needs 3 people and only 2 can work, then it shows 1 open spot.
- Given every shift is full, then I see that nothing is open.
