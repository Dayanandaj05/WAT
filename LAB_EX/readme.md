🆘 UNIVERSAL EXAM PROJECT GUIDE

1. 🚀 How to Run (Offline / Lab Computer)

Step 1: Setup Folder

Create a folder (e.g., FinalExam).

Inside, create a folder named views.

Step 2: Create Files

Create server.js (Paste the code below).

Create views/index.ejs (Paste the code below).

Step 3: Installation (Requires Internet ONCE)
Open Terminal in your folder and type:

npm init -y
npm install express mongoose ejs


Note: If you have no internet in the exam, copy the node_modules folder from your home laptop to the exam computer via USB.

Step 4: Start Database
Make sure MongoDB is running.

Windows: Open Task Manager > Services > Start MongoDB.

Mac/Linux: Type brew services start mongodb-community or sudo systemctl start mongod.

Step 5: Run Code

node server.js


Go to browser: http://localhost:3000

2. 🛠 Common Errors & Fixes

Error: MongooseServerSelectionError: connect ECONNREFUSED ::1:27017

Reason: Node is trying to use IPv6 but Mongo is on IPv4.

Fix: In server.js, change localhost to 127.0.0.1.

mongoose.connect('mongodb://127.0.0.1:27017/myDB')

Error: Cannot find module 'ejs' (or express)

Reason: You forgot to install dependencies.

Fix: Run npm install express mongoose ejs.

Error: EADDRINUSE: address already in use :::3000

Reason: The server is already running in another terminal window.

Fix: Close other terminals or change app.listen(3000) to app.listen(3001).

Error: Checkboxes saving as "String" instead of "Array"

Reason: If you check only one box, HTML sends a string. If multiple, it sends an array.

Fix: Use this magic line in backend: const data = [].concat(req.body.skills || [])

# 🛡️ UNIVERSAL EXAM PROJECT WITH VALIDATION

## 1. 🚀 Quick Start
1.  **Folder:** Create a folder named `FinalProject`.
2.  **Sub-folder:** Inside `FinalProject`, create a folder named `views`.
3.  **Files:**
    * Save the code below as `server.js` in the main folder.
    * Save the code below as `index.ejs` inside the `views` folder.
4.  **Install:** Open terminal in `FinalProject` and run:
    ```bash
    npm init -y
    npm install express mongoose ejs
    ```
5.  **Run:** `node server.js`

---

## 2. 🛡️ Validation Explained

We use **Two Layers of Defense** (Standard Exam Requirement):

### Layer 1: Client-Side (HTML & JS)
* **HTML5 Attributes:** `required`, `min`, `pattern` prevent the form from submitting if data is missing or wrong format.
* **JavaScript:** A script at the bottom of the HTML file manually checks inputs for complex logic (like "Age must be > 18") before sending to the server.

### Layer 2: Server-Side (Mongoose Schema)
* **Mongoose Validators:** `required: true`, `unique: true`, `enum`, `min`.
* **Why?** Even if someone hacks the HTML to bypass Layer 1, the Database will reject bad data.

---

## 3. 🧠 How to Modify for Your Exam

### A. Changing Regex Patterns (In `index.ejs`)
Find `var idPattern = ...` in the script section.

| Scenario | Change Regex in `index.ejs` | Change Schema in `server.js` |
| :--- | :--- | :--- |
| **Roll No** | `/^[0-9]+$/` (Digits) | `uniqueId` type `String` |
| **Price** | N/A | `numData` `min: 0` |
| **Salary** | N/A | `numData` `min: 10000` |
| **Dept** | Dropdown Values | `enum: ['HR', 'Tech']` |

| Scenario | Use Pattern | Explanation |
| :--- | :--- | :--- |
| **Roll No (Digits Only)** | `/^[0-9]+$/` | Only allows numbers 0-9. |
| **Name (Letters Only)** | `/^[A-Za-z ]+$/` | Letters and spaces only. |
| **Employee ID** | `/^EMP[0-9]{3}$/` | Must start with "EMP" followed by 3 numbers. |
| **Alphanumeric** | `/^[A-Za-z0-9]+$/` | Letters and numbers, no symbols. |

### B. Changing Numeric Limits (In `server.js`)
Find `numData: { type: Number, min: 1 }`.
* **Price:** `min: 0`
* **Age:** `min: 18`
* **Rating:** `min: 1, max: 5`

### C. Changing Dropdown Options (In `server.js`)
Find `enum: ['CSE', 'ECE'...]`.
* Replace this array with whatever categories your question asks for (e.g., `['Laptop', 'Phone', 'Tablet']`).

---

## 4. 🛠 Troubleshooting Errors
* **"E11000 duplicate key error"**: You tried to add an ID that already exists.
* **"ValidatorError"**: You tried to save data that violates the Schema rules (e.g., Age < 18).

3. 🧠 How to Modify for Your Exam Topic

Exam Topic

Rename field_str to

Rename field_select to

Rename field_radio to

Student

Student Name

Department

Gender

Product

Product Name

Category

In Stock?

Ticket

Passenger Name

Destination

Class (AC/Non-AC)

Employee

Emp Name

Designation

Shift Type

Use these patterns in your `index.ejs` script or `server.js` schema.

### A. Complex Roll Number (e.g., "25MX303")
**Pattern:** `/^[0-9]{2}[A-Z]{2}[0-9]{3}$/`
* `^` : Start of line
* `[0-9]{2}` : Exactly 2 Digits (e.g., 25)
* `[A-Z]{2}` : Exactly 2 Uppercase Letters (e.g., MX)
* `[0-9]{3}` : Exactly 3 Digits (e.g., 303)
* `$` : End of line

### B. Phone Number (10 Digits)
**Pattern:** `/^[0-9]{10}$/`
* Accepts: `9876543210`
* Rejects: `987-654-3210` or `98765`

### C. Email Address (Simple)
**Pattern:** `/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/`
* Accepts: `student@college.edu`

### D. Strong Password
**Pattern:** `/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/`
* Minimum 8 characters, at least one letter and one number.

---