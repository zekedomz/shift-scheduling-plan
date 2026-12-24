# Process Map

## Today

```mermaid
flowchart TD
    A[Staff text their availability] --> B[Manager copies it onto paper]
    B --> C{Did everyone reply?}
    C -- No --> D[Manager chases people] --> B
    C -- Yes --> E[Manager builds the week by hand]
    E --> F[Photo posted in group chat]
    F --> G{Does it work for everyone?}
    G -- No --> H[Texts back and forth] --> E
    G -- Yes --> I[Week starts]
    I --> J[Staff swap by text] --> K[Manager may not know who is coming]
```

**Where it breaks:** availability is copied by hand, there's no check before posting, and swaps skip the manager.

## With the new system

```mermaid
flowchart TD
    A[Staff enter availability by the deadline] --> B{Missing anyone?}
    B -- Yes --> C[System sends a reminder] --> A
    B -- No --> D[System drafts the schedule]
    D --> E[Manager reviews open shifts and warnings]
    E --> F[Manager adjusts and publishes]
    F --> G[Staff get a notification]
    G --> H{Swap needed?}
    H -- Yes --> I[System checks the rules] --> J{Manager approves?}
    J -- Yes --> K[Schedule updates for everyone]
    J -- No --> L[Original shift stays]
    H -- No --> M[Week starts]
```

**What changes:** availability is entered once, rules are checked before posting, and there's one schedule everyone sees.
