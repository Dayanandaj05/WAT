# 📝 UNIVERSAL FILE HANDLING TEMPLATE GUIDE

This template covers the 3 most common exam scenarios:
1. **Problem 1:** JSON File (Add Data + Count/Filter Data)
2. **Problem 2:** CSV File (Add Data + Update/Modify Data)
3. **Problem 3:** JSON File (Add Data + Calculate Total)

## 🚀 How to Customize for Exam

### Step 1: Rename Files in `server.js`
Look for the section `--- CONFIGURATION ---`.
* Change `'problem1.txt'` to `'EmpLogin.txt'` or whatever the question asks.
* Change `'problem2.csv'` to `'Products.csv'`.

### Step 2: Update "Problem 1" (JSON Logic)
* **In HTML (`views/template.ejs`):** Change input names (e.g., `name="field1"` -> `name="empID"`).
* **In Server (`/p1/add`):** Update the object being saved: `{ id: req.body.empID, ... }`.
* **In Server (`/p1/action`):** Update the `filter` logic for the specific question (e.g., time > 10:00).

### Step 3: Update "Problem 2" (CSV Logic)
* **In Server (`/p2/add`):** Change the comma-separated string order.
* **In Server (`/p2/update`):** Update the `if(val < 10)` logic to whatever the update condition is.

### Step 4: Update "Problem 3" (Calculations)
* **In Server (`/` route):** Update the `.reduce()` logic if you need to calculate averages or max values instead of totals.

## 🏃‍♂️ How to Run
1. Open terminal in folder.
2. Run: npm init -y
3. Run: npm install express ejs
4. Run: node server.js