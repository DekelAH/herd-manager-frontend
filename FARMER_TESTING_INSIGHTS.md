# Herd Manager App - Low-Tech Farmer Testing Insights

## Test Profile: Joe, 58-year-old Sheep Farmer
- **Tech Experience**: Uses basic smartphone for calls, sometimes WhatsApp
- **Farm Size**: 15 sheep (small family farm)
- **Current Method**: Paper notebook and memory
- **Main Concerns**: Breeding mistakes, remembering which sheep are related, tracking pregnancies

---

## Test Scenario 1: First Time Login & Dashboard

### User Story
"My son set up this app for me. He says it will help me not breed related sheep by accident like I did last year..."

### Actions Taken
1. Open app → Redirected to login
2. Login with demo/demo123
3. See dashboard with statistics

### Insights & Issues

#### ✅ POSITIVE
- **Big numbers are good!** The large stat cards (Total Sheep: 15, Healthy: 13, etc.) are easy to read
- **Icons help**: The sheep icon, male/female symbols make sense even if I don't read the text
- **Color coding works**: Green for healthy, yellow/orange for warnings - intuitive

#### ❌ PROBLEMS FOUND

1. **"Fertility Distribution" - What does BB, B+, AA mean?**
   - NO EXPLANATION on the page
   - As a farmer, I might know these genetics ratings, BUT:
   - A new farmer or someone not familiar with the Israeli breeding system won't understand
   - **SUGGESTION**: Add a small (?) info icon with tooltip explaining:
     - BB = Best genetics (purebred, high fertility)
     - B+ = Good genetics (crossbreed quality)
     - AA = Common genetics
   
2. **"Herd Growth Potential: X lambs"**
   - Says "Expected lambs per breeding cycle" 
   - **CONFUSING**: What's a breeding cycle? How many months?
   - **SUGGESTION**: Change to "Expected lambs per year" or "Expected lambs next season"

3. **"Due Soon (19+ weeks)"**
   - **TOO TECHNICAL**: I think in "should lamb this month" or "lambing in 2 weeks"
   - Math is hard: 19 weeks = ? months?
   - **SUGGESTION**: Show in simpler terms:
     - "Due This Week" (145-147 days)
     - "Due This Month" (133-145 days)
     - "Pregnant" (< 133 days)

4. **Recent Additions shows birth date age**
   - Shows "1 month old" - THIS IS GOOD
   - But should also highlight if it's a newborn (< 1 week) - needs extra care

#### 🤔 UNCLEAR
- "Breeding Age Males: 4" - What age is breeding age? (Should be 6-7 months minimum)
- No warning about sheep that need attention on the main dashboard

---

## Test Scenario 2: Viewing All Sheep

### User Story
"I want to check all my sheep and find that one with the limp..."

### Actions Taken
1. Click "View All Sheep"
2. See grid of sheep cards
3. Try filters: All, Male, Female, Pregnant, Lambs, Adults
4. Search for "Rosie" (the one with hoof issue)

### Insights & Issues

#### ✅ POSITIVE
- **Cards layout is clear**: Photo-like cards, easy to scan
- **Search works great**: Typed "Rosie" and found her immediately
- **Filters are helpful**: "Pregnant" filter shows only 2 ewes - easy to track
- **"Needs attention" badge**: Orange color stands out - found Rosie quickly
- **PREG badge**: Shows pregnant sheep clearly

#### ❌ PROBLEMS FOUND

1. **Tag numbers (SH001, SH002...)**
   - These are fine, but in real life, many farmers use their own system
   - Some use ear tag colors + numbers
   - Some use names only
   - **SUGGESTION**: Allow custom tag format (e.g., "Yellow-5", "Left-Red-12")

2. **No visual indicator for lambs**
   - Pregnant sheep get "PREG" badge
   - But newborn/young lambs don't have special marking
   - **SUGGESTION**: Add a "LAMB" badge or baby icon for sheep < 6 months old

3. **Filtering doesn't show count**
   - When I click "Pregnant", I don't see "2 pregnant sheep"
   - Have to count manually
   - **SUGGESTION**: Show count like "Pregnant (2)" in the filter button

4. **Edit/Delete buttons on every card**
   - Scary! What if I accidentally delete?
   - **SUGGESTION**: 
     - Delete should ask "Are you sure?" (it does in code, but should be more visible)
     - Consider "Archive" instead of delete for record keeping

#### 🆕 NEW FINDINGS
- The "Lambs" filter shows sheep < 1 year old
- But really, a lamb is < 6 months, then it's a young adult
- **SUGGESTION**: 
  - "Lambs (< 6 months)"
  - "Young (6-12 months)"
  - "Adults (1+ year)"

---

## Test Scenario 3: Adding a New Sheep

### User Story
"Bella just gave birth this morning! I need to add the new lamb..."

### Actions Taken
1. Click "+ Add Sheep" button
2. Fill out form for new lamb
3. Try to set mother (Bella) and father

### Insights & Issues

#### ✅ POSITIVE (Assuming form exists - need to see it)
- Likely has dropdown for mother/father selection
- Date picker probably easier than writing dates

#### ❌ PROBLEMS TO CHECK

1. **Birth date input**
   - Farmers often don't know exact date
   - "Born this morning" or "2 days ago" is more common
   - **SUGGESTION**: 
     - Default to "today"
     - Add quick buttons: "Today", "Yesterday", "This week"

2. **Weight input**
   - Newborn lamb: ~3-5 kg
   - Adult sheep: 50-90 kg
   - Do I HAVE to weigh it today? I might not have a scale handy
   - **SUGGESTION**: Make weight optional or allow "estimate"

3. **Breed selection**
   - If parents are selected, auto-suggest breed
   - Bella (Assaf) + Max (French Dorset) = Crossbreed?
   - **SUGGESTION**: Auto-fill based on parents

4. **Fertility rating for newborn**
   - Can't know fertility of a newborn!
   - **SUGGESTION**: 
     - Default to parent's genetics
     - Allow "Unknown" until first breeding
     - Auto-set to AA for lambs, upgrade later

---

## Test Scenario 4: Sheep Details Page

### User Story
"I want to see all info about Rosie, the one who's limping..."

### Actions Taken
1. Click on Rosie's card
2. View detailed information
3. Check her notes about the hoof issue

### Insights & Issues

#### ✅ POSITIVE (Assuming)
- Should show complete history
- Notes field for vet visits, treatments

#### ❌ MISSING FEATURES

1. **Medical history/timeline**
   - Farmers need to track:
     - Vaccination dates
     - Deworming dates
     - Vet visits
     - Weight changes over time
   - **SUGGESTION**: Add a timeline/history section

2. **Offspring list**
   - If Bella is the mother, show all her lambs
   - This helps track which ewes are good mothers
   - **SUGGESTION**: "Children" or "Offspring" section with links

3. **Photo upload**
   - Sheep look similar, especially same breed
   - **SUGGESTION**: Allow photo upload
   - Can take photo with phone camera

4. **Reminders/Alerts**
   - "Deworm in 2 weeks"
   - "Vaccinate next month"
   - "Check hoof healing in 3 days"
   - **SUGGESTION**: Add reminder system

---

## Test Scenario 5: Breeding Matching System

### User Story
"I want to breed Daisy, but I don't want to use Max because... wait, is Max related to Daisy?"

### Actions Taken
1. Go to "Find Matches" page
2. Select Daisy from dropdown
3. View compatible males
4. Check match scores and breeding info

### Insights & Issues

#### ✅ POSITIVE
- **THIS IS THE BEST FEATURE!**
- Shows compatibility scores - prevents inbreeding!
- Shows "Expected Lamb Breed" with pie chart - visual and helpful
- Shows reasons why match is good/bad
- Fertility ratings shown for each match

#### ❌ PROBLEMS FOUND

1. **Breed pie chart is technical**
   - Colors don't mean much to me
   - **BETTER**: Just say "Purebred Assaf" or "Mixed: Assaf & French Dorset"
   - The pie chart is pretty but not necessary for low-tech user

2. **Score system not explained**
   - "Score: 87/100" - What makes a good score?
   - Is 70 good enough? Should I only use 90+?
   - **SUGGESTION**: Add legend:
     - 90-100: Excellent match (green)
     - 70-89: Good match (blue)
     - 50-69: Fair match (yellow)
     - Below 50: Not recommended (red)

3. **"Expected Litter Size"**
   - Great info! But...
   - Says "1.8 lambs/pregnancy" - Can't have 0.8 of a lamb!
   - **SUGGESTION**: Say "Usually 1-2 lambs" or "Average 2 lambs"

4. **Reason tags are technical**
   - "No consanguinity" - BIG WORD!
   - "Optimal fertility combination" - TECHNICAL
   - **SUGGESTION**: Use simple language:
     - "Not related" ✓
     - "Good genetics together" ✓
     - "Both healthy" ✓
     - "Right age for breeding" ✓

5. **No warning for female already pregnant**
   - Luna is pregnant, but does matching show her?
   - Should filter out pregnant females automatically
   - **SUGGESTION**: Don't show pregnant females in the list

6. **No age warning for young sheep**
   - Willow was born 2023-03-22 (less than 2 years old)
   - Too young to breed (should wait until 7-8 months minimum)
   - **SUGGESTION**: Show age and warn if too young

---

## Test Scenario 6: Managing Pregnant Sheep

### User Story
"Luna and Clover are pregnant. I need to know when they'll give birth so I can be ready..."

### Actions Taken
1. Use "Pregnant" filter on Sheep page
2. Check dashboard for "Due Soon"
3. Look at individual sheep details

### Insights & Issues

#### ✅ POSITIVE
- Dashboard shows "Currently Pregnant: 2 ewes"
- Dashboard shows "Due Soon (19+ weeks): 2 ewes"

#### ❌ CRITICAL PROBLEMS

1. **Pregnancy duration is ~147 days (21 weeks)**
   - Dashboard says "Due Soon (19+ weeks)"
   - That means sheep at 19, 20, 21, 22 weeks all show as "due soon"
   - **CONFUSING!** 19 weeks = still 2 weeks to go!
   - **SUGGESTION**: Fix the logic:
     - "Due This Week" (20+ weeks, 140+ days)
     - "Due Soon" (19-20 weeks, 133-140 days)
     - "Pregnant" (< 19 weeks, < 133 days)

2. **No due date shown**
   - I know "pregnancyStartDate: 2025-10-15"
   - But I have to calculate: start date + 147 days = due date
   - **FARMERS DON'T DO MATH!**
   - **SUGGESTION**: Show due date prominently:
     - "Due: February 10, 2026"
     - "Due in 14 days"

3. **No pregnancy status on sheep cards**
   - Cards show "PREG" badge - good!
   - But don't show how far along
   - **SUGGESTION**: Show progress:
     - "Pregnant (3 months)"
     - "Due in 2 weeks"

4. **No post-birth tracking**
   - After lamb is born, pregnancy status removed
   - But farmer needs to track:
     - Birth complications?
     - Mother health after birth?
     - Lamb health?
   - **SUGGESTION**: Add birth record with:
     - Birth date
     - Number of lambs born
     - Any complications
     - Mother recovery status

---

## Test Scenario 7: Health Tracking

### User Story
"Rosie has a hoof problem, Patches not eating well... I need to keep track of who needs watching..."

### Actions Taken
1. Look at dashboard - no health warnings prominent
2. Go to Sheep page
3. Look for "needs attention" badges

### Insights & Issues

#### ❌ CRITICAL PROBLEMS

1. **No health alerts on dashboard**
   - Dashboard shows "Needs Attention: 2"
   - But no details! Who needs attention? Why?
   - **SUGGESTION**: Add section on dashboard:
     - "Health Alerts" or "Sheep Needing Attention"
     - List sheep names with brief notes
     - Quick link to their detail page

2. **"needs attention" is vague**
   - What does it mean?
   - Sick? Injured? Pregnant and high risk?
   - **SUGGESTION**: Add specific health status options:
     - Healthy
     - Injured (with body part: hoof, leg, etc.)
     - Sick (with symptoms)
     - Under treatment
     - Needs vet visit
     - Recovering

3. **No treatment tracking**
   - Rosie's notes say "treating with antibiotics"
   - But when did treatment start?
   - When should it end?
   - Is she getting better?
   - **SUGGESTION**: Add treatment tracking:
     - Treatment type
     - Start date
     - Duration
     - Progress notes
     - Vet contact info

4. **No weight tracking over time**
   - Weight is stored, but only current weight
   - If sheep is losing weight = problem!
   - **SUGGESTION**: 
     - Track weight history
     - Show weight trend (gaining/losing)
     - Alert if sudden weight loss

---

## Test Scenario 8: Mobile Usability

### User Story
"I'm in the field with my phone. I need to check which sheep this is by tag number..."

### Actions Taken
1. Open app on phone (simulate)
2. Try to search quickly
3. Navigate between pages

### Insights & Issues

#### ❌ PROBLEMS (HYPOTHETICAL - NEED TO TEST)

1. **Search bar placement**
   - If search is at top, good
   - But need to scroll through filters first?
   - **SUGGESTION**: Sticky search bar (always visible)

2. **Large buttons needed**
   - Farmers have big, rough hands
   - Small buttons hard to press
   - **SUGGESTION**: Make buttons bigger (touch-friendly)

3. **Works offline?**
   - Farm might not have good signal
   - **CRITICAL**: Does app work offline?
   - **SUGGESTION**: Add offline support with localStorage (already using it!)

4. **Camera integration**
   - Should be able to take photo directly
   - Upload to sheep profile
   - **SUGGESTION**: Add camera button in sheep form

---

## Overall Findings Summary

### 🎯 STRENGTHS
1. ✅ Breeding matching prevents inbreeding - **EXCELLENT!**
2. ✅ Clean, simple design - not overwhelming
3. ✅ Good use of color coding and icons
4. ✅ Search and filters work well
5. ✅ Dashboard gives quick overview

### ⚠️ MAJOR ISSUES

1. **LANGUAGE TOO TECHNICAL**
   - "Consanguinity", "Fertility Distribution", "Breeding Cycle"
   - Use farmer-friendly language
   
2. **MISSING CONTEXT**
   - No explanations for ratings (BB, B+, AA)
   - No guidance on score meanings
   - No help text or tooltips

3. **PREGNANCY TRACKING INCOMPLETE**
   - No due dates calculated
   - No birth records
   - No post-birth tracking

4. **HEALTH MANAGEMENT WEAK**
   - No treatment tracking
   - No medical history
   - No reminders for vet visits
   - No weight trends

5. **DATE/TIME CONFUSING**
   - Weeks instead of months
   - No "days until" countdown
   - Math required

### 💡 PRIORITY FIXES

#### HIGH PRIORITY (Do First)
1. ✅ **Add due date calculations and display**
   - Show "Due: [Date]" and "Due in X days"
   
2. ✅ **Simplify language**
   - Replace technical terms with simple words
   - Add tooltips/help icons

3. ✅ **Add health alerts to dashboard**
   - Show which sheep need attention
   - Brief description of issue

4. ✅ **Fix pregnancy "Due Soon" logic**
   - 19+ weeks is wrong
   - Should be 20+ weeks (140+ days)

#### MEDIUM PRIORITY
5. Add offspring/children list to sheep details
6. Add treatment tracking system
7. Improve breed explanation (simplify pie charts)
8. Add "Archive" instead of just "Delete"
9. Make filters show counts: "Pregnant (2)"
10. Add lamb age badges to cards

#### LOW PRIORITY (Nice to Have)
11. Photo upload for sheep
12. Weight tracking over time
13. Vaccination/deworming reminders
14. Vet contact info storage
15. Birth records and history

---

## Test Data Improvements Made

Added more realistic scenarios:
- ✅ 2 newborn lambs (Tiny & Jumper) - born last month
- ✅ More notes in farmer's voice (costs, concerns, observations)
- ✅ Sheep needing attention (Rosie with hoof issue, Patches not eating)
- ✅ Pregnant sheep with different due dates
- ✅ Mix of ages and situations

---

## Farmer Joe's Final Verdict

### Would I use this app? **YES, but...**

**What I love:**
- Breeding matcher is AMAZING - worth it just for that!
- Easy to search and find sheep
- Better than my paper notebook
- Can't lose this app like I lose my notebook!

**What frustrates me:**
- Too many technical words
- Have to calculate dates in my head
- Can't track vet visits properly
- No photos (all my Assaf sheep look the same!)

**Bottom line:**
"This app is good for preventing breeding mistakes, but it needs to be more like a farmer's notebook and less like a science textbook. Add simpler words, show me when lambs are due, and let me track doctor visits. Then it's perfect!"

### Recommendation Score: 7/10
- **With suggested improvements: 9.5/10**

---

## Next Steps for Development Team

1. Review language/terminology throughout app
2. Add due date calculations for pregnancies
3. Create health alert section on dashboard
4. Add treatment tracking feature
5. Consider adding photo functionality
6. Add help tooltips/info icons for complex terms
7. Test with actual farmers (not just demos)
8. Consider creating "Simple Mode" vs "Advanced Mode"

**END OF TESTING REPORT**
