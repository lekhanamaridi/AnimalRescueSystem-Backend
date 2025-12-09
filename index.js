const express = require('express');
const app = express();
const db = require('./dbconfig');
const cors = require('cors');

app.use(express.json());
app.use(cors());

/* Admin Insert */

app.post('/insertAdmin', (req, res) => {
  const { name, dob, gender, phone, email, password, city } = req.body;

  const sqlQuery = "INSERT INTO admin (name, dob, gender, phone, email, password, city) VALUES (?, ?, ?, ?, ?, ?, ?)";

  db.query(sqlQuery, [name, dob, gender, phone, email, password, city], (err) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error' });
    } else {
      return res.status(200).json({ message: 'Data Inserted Successfully' });
    }
  });
});

/* Admin Login */

app.post('/loginAdmin', (req, res) => {
  const { email, password } = req.body;

  const sqlQuery = "SELECT * FROM admin WHERE email = ? AND password = ?";

  db.query(sqlQuery, [email, password], (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error' });
    }

    if (results.length > 0) {
      return res.status(200).json({ message: 'Login Successful', admin: results[0] });
    } else {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
  });
});


/* Ngo Insert */

app.post('/insertNgo', (req, res) => {
  const { ngoname, phone, email, password, city } = req.body;

  const sqlQuery = "INSERT INTO ngo (ngoname, phone, email, password, city) VALUES ( ?, ?, ?, ?, ?)";

  db.query(sqlQuery, [ngoname, phone, email, password, city], (err) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error' });
    } else {
      return res.status(200).json({ message: 'Data Inserted Successfully' });
    }
  });
});

/* Ngo Login */

app.post('/loginNgo', (req, res) => {
  const { email, password } = req.body;

  const sqlQuery = "SELECT * FROM ngo WHERE email = ? AND password = ?";

  db.query(sqlQuery, [email, password], (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error' });
    }

    if (results.length > 0) {
      return res.status(200).json({ message: 'Login Successful', ngo: results[0] });
    } else {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
  });
});


/* User Insert */

app.post('/insertUser', (req, res) => {
  const { username, dob, gender, phone, email, password, city } = req.body;

  const sqlQuery = "INSERT INTO user (username, dob, gender, phone, email, password, city) VALUES (?, ?, ?, ?, ?, ?, ?)";

  db.query(sqlQuery, [username, dob, gender, phone, email, password, city], (err) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error' });
    } else {
      return res.status(200).json({ message: 'Data Inserted Successfully' });
    }
  });
});

/* User Login */

app.post('/loginUser', (req, res) => {
  const { email, password } = req.body;

  const sqlQuery = "SELECT * FROM user WHERE email = ? AND password = ?";

  db.query(sqlQuery, [email, password], (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error' });
    }

    if (results.length > 0) {
      return res.status(200).json({ message: 'Login Successful', user: results[0] });
    } else {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
  });
});

/* Rescue report Insert*/

app.post('/insertRescue', (req, res) => {
  const { animaltype, location, description, username, phone} = req.body;

  const sqlQuery = "INSERT INTO rescue (animaltype, location, description, username, phone) VALUES ( ?, ?, ?, ?, ?)";

  db.query(sqlQuery, [animaltype, location, description, username, phone], (err) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error' });
    } else {
      return res.status(200).json({ message: 'Data Inserted Successfully' });
    }
  });
});

/* Fetching Rescue report */

app.get('/getRescues', (req, res) => {
  const sqlQuery = "SELECT animaltype, location, description, username, phone FROM rescue";

  db.query(sqlQuery, (err, results) => {
    if (err) {
      console.error('Error fetching data:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    return res.status(200).json(results);
  });
});

/* Rescue report Update*/

app.post('/ngoUpdateRescue', (req, res) => {
  const { rescueid, animaltype, location, description, username, phone, notes } = req.body;

  const sql = `
    INSERT INTO ngo_updates (rescueid, animaltype, location, description, username, phone, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [rescueid, animaltype, location, description, username, phone, notes], (err) => {
    if (err) {
      console.error('Insert error:', err);
      return res.status(500).json({ message: 'Update failed' });
    }
    return res.status(200).json({ message: 'Update stored successfully' });
  });
});

/* Fetching Rescue report*/

app.get('/getNgoUpdates', (req, res) => {
  const sql = 'SELECT * FROM ngo_updates ORDER BY updated_at DESC';
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error fetching NGO updates:', err);
      return res.status(500).json({ message: 'Failed to fetch updates' });
    }
    res.status(200).json(results);
  });
});

/* Contactus Message Insert */

app.post('/submitContact', (req, res) => {
  const { name, email, phone, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Required fields are missing.' });
  }

  const sql = 'INSERT INTO contactus (name, email, phone, message) VALUES (?, ?, ?, ?)';
  db.query(sql, [name, email, phone || '', message], (err, result) => {
    if (err) {
      console.error('Error submitting contact:', err);
      res.status(500).json({ message: 'Failed to submit message.' });
    } else {
      res.status(200).json({ message: 'Message submitted successfully!' });
    }
  });
});


app.listen(5000 , (err)=>
    {
        if(err) console.log(err)
            else console.log(5000)
    })                        
