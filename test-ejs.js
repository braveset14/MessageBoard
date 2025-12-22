const express = require('express');
const app = express();
const path = require('path');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Create a test view
const fs = require('fs');
const testContent = `
<!DOCTYPE html>
<html>
<body>
    <h1>Simple Test</h1>
    <p>Current time: <%= new Date() %></p>
</body>
</html>`;

// Write the test file
fs.writeFileSync(path.join(__dirname, 'views', 'test-simple.ejs'), testContent);

app.get('/test', (req, res) => {
    res.render('test-simple');
});

app.listen(3001, () => {
    console.log('Test server on http://localhost:3001/test');
});