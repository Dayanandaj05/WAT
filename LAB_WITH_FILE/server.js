const express = require('express');
const app = express();
const fs = require('fs'); 
const path = require('path');

app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.use(express.static('public')); 

// ============================================================
// 1. CONFIGURATION (RENAME FILES HERE)
// ============================================================
const FILE_1 = 'problem1.txt'; // Example: 'EmpLogin.txt'
const FILE_2 = 'problem2.csv'; // Example: 'Stock.csv'
const FILE_3 = 'problem3.json';// Example: 'Orders.json'

// Init files if missing
function initFiles() {
    if (!fs.existsSync(FILE_1)) fs.writeFileSync(FILE_1, '[]'); 
    if (!fs.existsSync(FILE_3)) fs.writeFileSync(FILE_3, '[]');
    if (!fs.existsSync(FILE_2)) fs.writeFileSync(FILE_2, 'Header1,Header2,Header3\n');
}
initFiles();

// ============================================================
// 2. MAIN ROUTE (LOADS DATA)
// ============================================================
app.get('/', (req, res) => {
    // Read all files
    let p1Data = fs.readFileSync(FILE_1, 'utf-8');
    let p2Data = fs.readFileSync(FILE_2, 'utf-8');
    let p3Data = fs.readFileSync(FILE_3, 'utf-8');
    
    // --- PROBLEM 3 CALCULATION LOGIC ---
    let p3Json = JSON.parse(p3Data || '[]');
    
    // Example: Calculate Sum of a field called 'value'
    // /* <--- EDIT THIS LOGIC FOR EXAM */
    let calculatedValue = p3Json.reduce((sum, item) => sum + Number(item.value || 0), 0);

    res.render('template', { 
        p1Data, p2Data, p3Data, calculatedValue,
        msg: req.query.msg, 
        p1Result: req.query.p1Result 
    });
});

// ============================================================
// 3. PROBLEM 1 ROUTES (JSON: Add & Count/Filter)
// ============================================================
app.post('/p1/add', (req, res) => {
    let data = JSON.parse(fs.readFileSync(FILE_1, 'utf-8'));
    
    // /* <--- EDIT THIS OBJECT FOR EXAM */
    let newObj = {
        field1: req.body.field1,
        field2: req.body.field2,
        date: req.body.date
    };
    
    data.push(newObj);
    fs.writeFileSync(FILE_1, JSON.stringify(data, null, 2));
    res.redirect('/');
});

app.post('/p1/action', (req, res) => {
    let data = JSON.parse(fs.readFileSync(FILE_1, 'utf-8'));
    let searchVal = req.body.searchVal;

    // /* <--- EDIT THIS FILTER LOGIC FOR EXAM */
    // Example: Count items where date matches input
    let count = data.filter(item => item.date === searchVal).length;
    
    res.redirect(`/?p1Result=${count}&msg=Action Completed`);
});

// ============================================================
// 4. PROBLEM 2 ROUTES (CSV: Add & Update)
// ============================================================
app.post('/p2/add', (req, res) => {
    const { col1, col2, col3 } = req.body;
    
    // /* <--- EDIT THIS CSV FORMAT FOR EXAM */
    const line = `\n${col1},${col2},${col3}`;
    
    fs.appendFileSync(FILE_2, line);
    res.redirect('/');
});

app.post('/p2/update', (req, res) => {
    let fileContent = fs.readFileSync(FILE_2, 'utf-8');
    let lines = fileContent.split('\n');
    let header = lines[0];
    let newLines = [header];

    for(let i = 1; i < lines.length; i++) {
        if(!lines[i].trim()) continue;
        
        let parts = lines[i].split(',');
        
        // CSV parts: parts[0] is col1, parts[1] is col2, parts[2] is col3
        let valueToCheck = parseInt(parts[2]); 

        // /* <--- EDIT THIS UPDATE CONDITION FOR EXAM */
        // Example: If Col3 < 10, add 50 to it
        if(valueToCheck < 10) {
            parts[2] = valueToCheck + 50; 
        }

        newLines.push(parts.join(','));
    }

    fs.writeFileSync(FILE_2, newLines.join('\n'));
    res.redirect('/?msg=CSV Updated');
});

// ============================================================
// 5. PROBLEM 3 ROUTES (JSON: Menu/Order)
// ============================================================
app.post('/p3/add', (req, res) => {
    let data = JSON.parse(fs.readFileSync(FILE_3, 'utf-8'));
    
    // /* <--- EDIT THIS OBJECT FOR EXAM */
    data.push({ 
        name: req.body.name, 
        value: Number(req.body.value) 
    });
    
    fs.writeFileSync(FILE_3, JSON.stringify(data, null, 2));
    res.redirect('/');
});

app.listen(3000, () => console.log("Template Running on Port 3000"));