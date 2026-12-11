# MVP Spec – Running Group App

The MVP replaces the WhatsApp group: a group admin publishes a workout with pace groups,
members sign up as runners or pacers, and the admin sees who is coming and which pace
groups still have no pacer.

## Roles and permissions
The group admin role belongs to the membership (user ↔ group), not to the user.
Pacer is not a role: it is a type of workout registration that needs admin approval.

| Action | Member | Group admin | System admin |
| --- | --- | --- | --- |
| Sign up, log in | ✓ | ✓ | ✓ |
| Create a group (creator becomes its admin) | ✓ | ✓ | ✓ |
| Request to join a group | ✓ | ✓ | ✓ |
| Approve join requests | | ✓ | |
| Create and edit workouts and pace groups | | ✓ | |
| View upcoming and past workouts of the group | ✓ | ✓ | |
| Sign up for a workout as runner | ✓ | ✓ | |
| Request to be a pacer | ✓ | ✓ | |
| Approve or reject pacer requests | | ✓ | |
| View all groups and users, deactivate them | | | ✓ |

## User stories

### Auth
**US-01: Sign up** – As a runner, I want to create an account, so that I can join groups and sign up for workouts.
- Sign up requires first name, last name, email and password
- Email must be unique; a duplicate shows a clear error
- A new user is a regular member with no groups

**US-02: Log in and out** – As a user, I want to log in and out, so that my data is protected.
- Wrong email or password shows one generic error (no hint which one)
- After login, the user lands on "My workouts"
- Logout ends the session on the server

### Groups
**US-03: Create a group** – As a runner, I want to open a new group, so that I can manage my running group in the app.
- A group requires name and location
- The creator becomes the group admin automatically
- The group gets a unique invite link

**US-04: Join a group** – As a runner, I want to request to join a group via its invite link, so that I can see its workouts.
- Opening the invite link while logged in sends a join request
- The request is pending until the group admin approves it
- A user can belong to several groups

**US-05: Approve members** – As a group admin, I want to approve or reject join requests, so that only real members see the group.
- The admin sees a list of pending requests
- Approve makes the user a member; reject removes the request
- Only the admin of that group can do this

### Workouts
**US-06: Create a workout** – As a group admin, I want to publish a workout with its content and pace groups, so that members know the plan.
- Required: date, time, location, description; at least one pace group
- Each pace group has a pace (for example 5:30 min/km) and an optional distance
- After saving, the workout appears in the group's upcoming workouts

**US-07: View workouts** – As a member, I want to see upcoming and past workouts of my groups, so that I can plan and look back.
- Upcoming: sorted by date, nearest first
- Past: newest first, read-only
- Each workout shows pace groups, number of runners per pace group, and the approved pacer

### Registration
**US-08: Sign up as a runner** – As a member, I want to sign up for a workout in a chosen pace group, so that the admin knows I am coming.
- A member can sign up once per workout, in one pace group
- A member can cancel or switch pace group until the workout starts
- Sign up is closed for past workouts

**US-09: Request to be a pacer** – As a member, I want to volunteer as pacer for a pace group, so that I can lead it.
- The request is pending until the admin approves it
- A pace group has at most one approved pacer
- A pacer request also counts as attending the workout

**US-10: Approve pacers** – As a group admin, I want to approve or reject pacer requests, so that every pace group has a reliable leader.
- The admin sees pending pacer requests per workout
- Approving one pacer for a pace group rejects the other pending requests for it
- The workout page marks pace groups that still have no pacer

### System admin
**US-11: Manage the system** – As a system admin, I want to see all groups and users and deactivate them, so that I can handle abuse.
- The system admin role is set in the DB, not through the UI
- Deactivated users cannot log in
- Deactivated groups are hidden from members

## Data model

```mermaid
erDiagram
    USER ||--o{ MEMBERSHIP : has
    GROUP ||--o{ MEMBERSHIP : has
    GROUP ||--o{ WORKOUT : publishes
    WORKOUT ||--|{ PACE_GROUP : contains
    WORKOUT ||--o{ REGISTRATION : receives
    PACE_GROUP ||--o{ REGISTRATION : receives
    USER ||--o{ REGISTRATION : makes

    USER {
        int id PK
        string first_name
        string last_name
        string email UK
        string password_hash
        boolean is_system_admin
        boolean is_active
        datetime created_at
    }
    GROUP {
        int id PK
        string name
        string location
        string invite_code UK
        boolean is_active
        datetime created_at
    }
    MEMBERSHIP {
        int id PK
        int user_id FK
        int group_id FK
        enum role "admin | member"
        enum status "pending | approved"
        datetime created_at
    }
    WORKOUT {
        int id PK
        int group_id FK
        int created_by FK
        datetime starts_at
        string location
        text description
    }
    PACE_GROUP {
        int id PK
        int workout_id FK
        int pace_sec_per_km
        decimal distance_km
    }
    REGISTRATION {
        int id PK
        int workout_id FK
        int pace_group_id FK
        int user_id FK
        enum type "runner | pacer"
        enum status "pending | approved | rejected"
        datetime created_at
    }
```

Design decisions:
- Role lives on Membership, so a user can be admin in one group and member in another. Only `is_system_admin` is global.
- Unique constraints: `(user_id, group_id)` on Membership, `(user_id, workout_id)` on Registration.
- `workout_id` on Registration is intentional denormalization, to enforce the unique constraint per workout.
- Pace is stored as `pace_sec_per_km` (5:30 → 330): easy to sort and compare; formatted for display.
- Runner registrations are created `approved`; only pacer registrations start `pending`.
- A past workout is one whose `starts_at` is in the past; no separate status field.

## Screens (mobile-first, bottom nav: My workouts · My groups · Profile)
| Screen | Who | What | Stories |
| --- | --- | --- | --- |
| Sign up / Log in | Everyone | Register and log in | US-01, US-02 |
| My workouts (home) | Member | Upcoming workouts from all groups, with my registration status | US-07 |
| My groups | Member | List of groups, button to create a group | US-03 |
| Group page | Member, admin | Upcoming and past workouts (tabs), invite link for admin | US-03, US-07 |
| Join group | Anyone with the invite link | Group name and "Request to join" | US-04 |
| Workout details | Member, admin | Content, pace groups, who is registered, sign up as runner or pacer | US-07, US-08, US-09 |
| Create / edit workout | Admin | Workout form with dynamic pace groups | US-06 |
| Pending requests | Admin | Join requests and pacer requests, approve or reject | US-05, US-10 |
| System admin | System admin | Groups and users list, deactivate | US-11 |

## Out of scope (v1)
- AI running-partner matching by pace and time (planned for a later stage)
- Personal run offers ("who runs with me tomorrow")
- Group discovery and public search
- Profile photo, birth date, private/public profile
- Notifications (push, email)
- Attendance tracking and weekly coach summary
- Password reset and OAuth

## Decisions (defaults)
| Topic | Decision | Why |
| --- | --- | --- |
| Auth | Email + password, session in an httpOnly cookie, password hashed (argon2 or bcrypt) | Simple, secure, teaches the basics. Library chosen in stage 1 |
| Joining a group | Invite link + admin approval | An amateur group wants to know who joins |
| Pacers per pace group | At most one | Simpler logic and display |
| Admins per group | Possible in the model, no UI to add a second admin in the MVP | Role on Membership already supports it |
| Time zone | Store UTC, display Asia/Jerusalem | Avoids daylight-saving bugs |
