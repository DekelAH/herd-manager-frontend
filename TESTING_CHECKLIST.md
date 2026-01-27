# 🧪 Testing Checklist - Farmer User Testing

## Quick Start
Your dev server is running on: **http://localhost:5174/**
Login: `demo` / `demo123`

---

## ✅ Test Checklist

### 1. Dashboard (Home Page) - Test All Improvements

#### Language Simplification
- [ ] Title says "Genetics Ratings" (not "Fertility Distribution")
- [ ] Subtitle explains: "Higher ratings = Better breeding quality (BB is best, AA is common)"
- [ ] Cards show: "Best Quality", "Good Quality", "Standard Quality" (not "Finest/Good/Common Genetics")

#### Breeding Section
- [ ] Shows "Ready to Breed - Males" and "Ready to Breed - Females" (not "Breeding Age")
- [ ] Shows "Expected Lambs This Year" (not "Herd Growth Potential")
- [ ] Shows "⚠️ Due Within 1 Week: 2 ewes" (not "Due Soon (19+ weeks)")

#### 🆕 Health Alerts Section
- [ ] **NEW**: Yellow box appears with "⚠️ Health Alerts"
- [ ] Shows 2 sheep: Rosie and Patches
- [ ] Rosie's note: "Limping on right front leg. Called vet - treating with antibiotics. Check daily"
- [ ] Patches' note: "Not eating well last 2 days. Keeping eye on her. Maybe worms?"
- [ ] Click on Rosie or Patches → Should navigate to their detail page

---

### 2. Sheep List Page - Test New Features

#### Filter Counts (🆕 All filters now show counts)
- [ ] All (15)
- [ ] ♂ Male (7)
- [ ] ♀ Female (8)
- [ ] 🤰 Pregnant (2) - Should show Luna and Clover
- [ ] 🐑 Lambs (2) - Should show Tiny and Jumper
- [ ] Adults (13)

#### 🆕 Lamb Badges
- [ ] Find "Tiny" (SH013) - Should have green "🐑 LAMB" badge
- [ ] Find "Jumper" (SH014) - Should have green "🐑 LAMB" badge
- [ ] Other sheep under 1 year should also have lamb badge

#### Pregnancy Badges (Improved)
- [ ] Find "Luna" (SH003) - Should have orange "🤰 PREG" badge
- [ ] Find "Clover" (SH012) - Should have orange "🤰 PREG" badge

#### New Sheep Data
- [ ] Tiny's notes: "Just born last month! Cute little lamb, bottle feeding twice daily"
- [ ] Jumper's notes: "Tiny's twin brother. Always jumping around! Strong and playful"
- [ ] Check other sheep for farmer-voice notes (costs, observations, plans)

---

### 3. Breeding Matches Page - Test Language Changes

#### Page Titles
- [ ] Title: "Breeding Matches" (not "Intelligent Matching")
- [ ] Subtitle: "Find the best breeding pairs - prevents breeding related sheep"

#### Select a Sheep - Test Match Reasons
**Try selecting "Bella" (SH001):**

Should see matches with simple language:
- [ ] ✓ "Not related" or "✓ Both healthy"
- [ ] ✨ "Best genetics! Usually X lambs per pregnancy" (for BB matches)
- [ ] ✓ "Very good genetics!" or ✓ "Good genetics."
- [ ] ⚠️ "[Name] is young (under 1 year) - wait longer for best results" (if applicable)

#### Match Recommendations
- [ ] "Best Choice" (not "Excellent Match")
- [ ] "Good Choice" (not "Good Match")
- [ ] "OK Choice" (not "Fair Match")
- [ ] "Not Recommended" (not "Poor Match")

#### Test Inbreeding Prevention
**Try selecting "Luna" (SH003):**
- Bella is her mother (SH001)
- Max is her father (SH002)
- Should see: ❌ "Cannot breed - Parent & child" for both

**Try selecting "Rocky" (SH004):**
- Luna is his sister
- Should see: ❌ "Cannot breed - Brother & sister (same mother/father)"

#### Test Pregnant Female
**Try selecting "Luna" (SH003) who is pregnant:**
- Should show helpful message:
  - "No good matches found for this sheep. This might be because:"
  - List includes "Already pregnant"

---

### 4. Visual Testing

#### Colors & Badges
- [ ] Green badges = Lambs, healthy status
- [ ] Orange/Yellow badges = Pregnancy, warnings, needs attention
- [ ] Health alerts section = Yellow background
- [ ] Lamb badge = Green background with sheep emoji
- [ ] Pregnancy badge = Orange background (animated pulse effect)

#### Mobile View (Optional)
- [ ] Resize browser to mobile width
- [ ] All cards should stack vertically
- [ ] Filters should wrap
- [ ] Health alerts should remain readable

---

### 5. Farmer Use Cases - Real Scenarios

#### Scenario 1: "Which sheep need my attention?"
1. [ ] Go to dashboard
2. [ ] Look at "⚠️ Health Alerts" section
3. [ ] Click on Rosie → Should see her details and health notes

#### Scenario 2: "How many pregnant sheep do I have?"
1. [ ] Go to dashboard - Shows "Currently Pregnant: 2 ewes"
2. [ ] OR go to Sheep page → Click "🤰 Pregnant (2)" filter
3. [ ] Should see Luna and Clover

#### Scenario 3: "Which sheep are due to lamb soon?"
1. [ ] Go to dashboard
2. [ ] Look for "⚠️ Due Within 1 Week: 2 ewes"
3. [ ] Should alert you about Luna and Clover

#### Scenario 4: "Can I breed Daisy with Thunder?"
1. [ ] Go to Matching page
2. [ ] Select "Daisy" (SH005)
3. [ ] Look for "Thunder" (SH006) in results
4. [ ] Check compatibility score and reasons
5. [ ] Reasons should be in simple language (not technical jargon)

#### Scenario 5: "Show me all my baby lambs"
1. [ ] Go to Sheep page
2. [ ] Click "🐑 Lambs (2)" filter
3. [ ] Should see Tiny and Jumper with green lamb badges

#### Scenario 6: "How many males and females do I have?"
1. [ ] Go to Sheep page
2. [ ] Look at filters: ♂ Male (7) and ♀ Female (8)
3. [ ] OR go to dashboard and see Male/Female stat cards

---

## 🐛 Known Issues / Limitations

### Not Yet Implemented (But Documented)
- ⏳ Exact due dates (e.g., "Due: February 10, 2026")
- 📝 Treatment tracking system
- 📷 Photo upload
- 📊 Weight tracking history
- 💉 Vaccination reminders

### Working as Designed
- Delete confirmation dialog (works but could be more prominent)
- Search is case-insensitive (works great)
- localStorage data (resets if you clear browser data)

---

## 🎯 Success Criteria

### ✅ Pass if:
1. All text uses simple farmer-friendly language
2. Health alerts show on dashboard
3. Lamb badges appear on young sheep
4. Filter counts are correct
5. Breeding match reasons use emojis and simple words
6. No technical jargon (consanguinity, fertility distribution, etc.)

### ❌ Fail if:
1. Still shows "Fertility Distribution" or "Consanguinity"
2. Health alerts section missing
3. No lamb badges on Tiny/Jumper
4. Filters don't show counts
5. Match reasons still say "Parent relationship" or "Siblings (same mother)"

---

## 📸 Screenshot Checklist

If documenting for presentation, capture:
1. Dashboard with Health Alerts section
2. Sheep list with lamb badges and filter counts
3. Breeding matches showing simple language
4. Health alert detail (click on Rosie)
5. Pregnant filter showing Luna & Clover

---

## 💬 Farmer Feedback Questions

After testing, ask yourself (as "Farmer Joe"):

1. **Can I understand what BB, B+, AA mean?**
   - Yes = Dashboard explains it clearly ✅

2. **Can I quickly see which sheep need attention?**
   - Yes = Health alerts on dashboard ✅

3. **Do I know which sheep are babies?**
   - Yes = Green lamb badges ✅

4. **Can I tell how many pregnant sheep without counting?**
   - Yes = Filter shows count and dashboard shows number ✅

5. **Do breeding match reasons make sense?**
   - Yes = Uses simple words like "Cannot breed - Parent & child" ✅

6. **Would I actually use this app on my farm?**
   - Goal: YES! ✅

---

## 🚀 Next Steps After Testing

1. ✅ If all tests pass → Ready for real farmer testing
2. 📝 Document any new issues found
3. 🎨 Consider adding suggested features (due dates, photos, etc.)
4. 🌍 Consider Hebrew translation for Israeli farmers

---

**Happy Testing! 🐑🚜**

Remember: You're testing as a 58-year-old farmer with basic tech skills, not as a developer!
