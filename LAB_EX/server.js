// =============================================================
//  UNIVERSAL SERVER - FULLY VALIDATED
// =============================================================

// [Explanation]: Standard imports for web server and database.
const express = require('express');
const mongoose = require('mongoose');
const app = express();

// --- 1. DATABASE CONNECTION ---
// [Tip]: 127.0.0.1 avoids IPv6 issues on school computers.
// [Mod]: Change 'UniversalDB' to 'StudentDB' or 'InventoryDB'.
mongoose.connect('mongodb://127.0.0.1:27017/UniversalDB')
    .then(() => console.log("✅ MongoDB Connected"))
    .catch(err => console.log("❌ DB Error: ", err));

// --- 2. MIDDLEWARE ---
// [Explanation]: Allows Express to read form data from HTML.
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

// --- 3. SCHEMA (THE RULE BOOK) ---
const universalSchema = new mongoose.Schema({
    
    // 1. ID: Must be unique and present
    uniqueId: { 
        type: String, 
        required: [true, "ID is required"], 
        unique: true, 
        trim: true 
    },       

    // 2. NAME: Must be at least 3 chars
    strData: { 
        type: String, 
        required: [true, "Name is required"],
        minlength: [3, "Name is too short (min 3)"] 
    },        

    // 3. NUMBER: Positive numbers only
    numData: { 
        type: Number, 
        min: [1, "Value must be positive"], 
        max: [100000, "Value too high"] 
    },        

    // 4. DROPDOWN: Must match specific list
    selectData: { 
        type: String,
        required: [true, "Please select a department"],
        enum: ['CSE', 'ECE', 'Mech', 'Civil'] // [Mod]: Change list here
    },     

    // 5. RADIO: Defaults to 'Active'
    radioData: { 
        type: String,
        enum: ['Active', 'Inactive'], 
        default: 'Active' 
    },      

    dateData: { type: Date },
    multiData: [String], // Array of strings for checkboxes
    longTextData: String    
});

const Item = mongoose.model('Item', universalSchema);

// --- 4. ROUTES ---

// === HOME (Read) ===
app.get('/', async (req, res) => {
    // [Explanation]: Fetch all items. If empty, it returns [].
    const allItems = await Item.find({});
    // [Explanation]: Pass 'error' as null so the error box is hidden initially.
    res.render('index', { items: allItems, error: null });
});

// === ADD (Create) ===
app.post('/add', async (req, res) => {
    try {
        // [Fix]: Checkboxes return String if 1 checked, Array if >1. This fixes it.
        const cleanMultiData = [].concat(req.body.multiData || []);

        // [Action]: Try to save. Mongoose will check Schema rules here.
        await Item.create({
            uniqueId: req.body.uniqueId,
            strData: req.body.strData,
            numData: req.body.numData,
            selectData: req.body.selectData,
            radioData: req.body.radioData,
            dateData: req.body.dateData,
            multiData: cleanMultiData
        });
        res.redirect('/'); 

    } catch (err) {
        // [Error]: If rules broken, catch error and show it on screen.
        const allItems = await Item.find({});
        res.render('index', { items: allItems, error: "❌ Create Failed: " + err.message });
    }
});

// === UPDATE (Edit) ===
// [Explanation]: This was missing/incomplete. Here is the full logic.
app.post('/update', async (req, res) => {
    try {
        const cleanMultiData = [].concat(req.body.multiData || []);

        // [CRITICAL]: findOneAndUpdate by default DOES NOT validate data.
        // We must add { runValidators: true } to force it to check our Schema rules.
        await Item.findOneAndUpdate(
            { uniqueId: req.body.uniqueId }, // Find by this ID
            { 
                strData: req.body.strData,
                numData: req.body.numData,
                selectData: req.body.selectData,
                // Add other fields you want to allow updating
            },
            { runValidators: true } // [Important]: Enable Validation on Update!
        );

        res.redirect('/');

    } catch (err) {
        // [Error]: Captures update errors (like setting Age < 18).
        const allItems = await Item.find({});
        res.render('index', { items: allItems, error: "❌ Update Failed: " + err.message });
    }
});

// === DELETE (Remove) ===
app.post('/delete', async (req, res) => {
    await Item.findOneAndDelete({ uniqueId: req.body.uniqueId });
    res.redirect('/');
});

// === SEARCH (Filter) ===
app.get('/search', async (req, res) => {
    const query = req.query.q;
    const results = await Item.find({ strData: new RegExp(query, 'i') });
    res.render('index', { items: results, error: null });
});

app.listen(3000, () => console.log("🚀 Server running on 3000"));