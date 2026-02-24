# Farmer's Test Plan for Sheeply

## Context

We are testing "Sheeply" as **Moshe**, a sheep farmer from the Negev who just got this app on his phone. Moshe has 15 sheep in the demo data. He knows his flock, not computers. Every test scenario is a real thing Moshe would try to do on a normal farming day.

The app has these pages:

- **Login** (`/login`) - credentials: demo / demo123
- **Dashboard** (`/statistics`) - herd overview, health alerts, breeding stats, breed distribution
- **Sheep List** (`/sheep`) - browse, search, filter, add, edit, delete sheep
- **Sheep Details** (`/sheep/:id`) - individual sheep info, family tree, pregnancy tracking
- **Matching** (`/matching`) - breeding pair recommendations with compatibility scores
- **About** (`/about`)

Data lives in localStorage (mock). Key files:

- `src/services/mockData.js` - 15 sheep, breed/fertility options, demo user
- `src/services/sheep.service.js` - CRUD, family tree, pregnancy calculations
- `src/services/matching.service.js` - breeding compatibility logic

---

## Test Scenarios (Farmer's Day)

### Scenario 1 - "I just got this app, let me try to get in"

- Open the app, see the login screen
- Try logging in with wrong password -- expect error message
- Log in with demo / demo123 -- expect to land on dashboard
- Verify farm name / welcome message appears

### Scenario 2 - "Let me see how my flock is doing" (Dashboard)

- Check total sheep count shows **15**
- Check male/female split (6 males, 9 females)
- Check health alerts show **Rosie** (SH008, limping) and **Patches** (SH015, not eating)
- Check pregnant count shows **2** (Luna and Clover)
- Check lambs count (sheep under 1 year: Tiny, Jumper = 2)
- Check breed distribution shows all 9 breeds
- Check breeding overview numbers make sense

### Scenario 3 - "I need to find my sick ewe Rosie quickly"

- Go to Sheep page
- Type "Rosie" in search bar -- should show only Rosie
- Type "SH008" in search bar -- should also find Rosie
- Clear search, use filter buttons to check counts match

### Scenario 4 - "A new lamb was born this morning!"

- Click "Add Sheep" on the Sheep page
- Fill in: tag SH016, name "Cotton", female, today's birth date, mother = Clover (SH012), father = Thunder (SH006), weight 4 kg, breed Assaf, fertility AA, health: healthy
- Save and verify it appears in the list
- Verify dashboard total updates to **16**
- Go to Clover's details page and verify Cotton shows as offspring
- Go to Thunder's details page and verify Cotton shows as offspring

### Scenario 5 - "Clover just had her lamb, she's no longer pregnant"

- Find Clover (SH012) in the list, click Edit
- Uncheck "Pregnant" checkbox
- Update weight to 55 (lost weight after birth)
- Add note: "Gave birth to Cotton on Feb 24. Healthy delivery"
- Save and verify pregnancy badge disappears from card
- Verify dashboard pregnant count drops to **1**

### Scenario 6 - "Rosie's leg is better, the vet says she's fine now"

- Find Rosie (SH008), click Edit
- Change health status from "needs attention" to "healthy"
- Update notes: "Leg healed. Back to normal"
- Save and verify health badge changes to green/healthy
- Check dashboard health alerts -- Rosie should no longer appear (only Patches left)

### Scenario 7 - "I want to breed Daisy, who's the best ram for her?"

- Go to Matching page
- Select Daisy (SH005) from dropdown
- Verify matches show only males, no related sheep
- Check that scores and recommendations make sense
- Verify breed composition pie charts display correctly
- Confirm Thunder (SH006, BB fertility) ranks highly

### Scenario 8 - "I sold Rocky, need to remove him"

- Go to Sheep page, find Rocky (SH004)
- Rocky has no offspring, so delete should work
- Click Delete, confirm the dialog
- Verify Rocky disappears from the list
- Verify total count drops accordingly

### Scenario 9 - "Can I delete Bella? No! She has babies!"

- Try to delete Bella (SH001) who is mother to Luna, Rocky, Tiny, Jumper
- Expect an error message saying she cannot be deleted because she has offspring
- Verify Bella is still in the list

### Scenario 10 - "Let me check Luna's family"

- Click on Luna (SH003) to see details
- Verify parents show: Mother = Bella (SH001), Father = Max (SH002)
- Verify sibling: Rocky (SH004) shown (same mother and father)
- Verify pregnancy info displays (started 2025-10-15, should show duration and due date)
- Verify the pregnancy is overdue (today is Feb 2026, >150 days since Oct 2025)

### Scenario 11 - "I want to switch to Hebrew"

- Click the language toggle (EN/Hebrew) in the header
- Verify all text switches to Hebrew
- Verify RTL layout applies
- Navigate through pages to confirm translations work
- Switch back to English

### Scenario 12 - "I need to add a duplicate tag number by mistake"

- Try to add a new sheep with tag number "SH001" (already taken by Bella)
- Expect an error message about duplicate tag number
- Verify no duplicate is created

### Scenario 13 - "Log out and come back"

- Click Logout
- Verify redirected to login page
- Try to navigate to /sheep directly -- should redirect to login (protected route)
- Log back in, verify data persisted (all changes from previous scenarios still there)

---

## Demo Data Modifications Needed

The mock data dates need updating to make scenarios realistic for today (Feb 24, 2026):

- **Luna** (SH003): pregnancy started 2025-10-15 -- that is ~132 days ago, almost due (good, tests due-soon alerts)
- **Clover** (SH012): pregnancy started 2025-09-01 -- that is ~177 days ago, overdue! (tests overdue warning)
- **Tiny/Jumper** (SH013/SH014): born 2025-12-20 -- about 2 months old (correctly lambs)

These dates work well for testing. No changes needed to mock data.

---

## Execution Approach

All tests will be executed manually using the browser automation tool against the running dev server (`npm run dev`).
