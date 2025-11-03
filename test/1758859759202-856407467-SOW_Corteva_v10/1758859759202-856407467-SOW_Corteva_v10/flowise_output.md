### Identified Modules:
- Login Page
- Live Vehicle Tracking Dashboard
- Reporting & Analytics Dashboard
- Expense Management Report
- Safety Alert Configuration & Log
- Emergency SOS Alerts Dashboard
- Geofence Management
- Admin - User & Role Management
- Trip Audit Trail with Images
- Bulk Employee-Vehicle Mapping (Phase 2)
- Dynamic Form Builder (Phase 2)

---

### **Module: Login Page**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Login Page</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="login-container">
        <h1>Vehicle Tracking System</h1>
        <div class="form-wrapper">
            <h2>Sign In</h2>
            <form>
                <div class="form-group">
                    <label for="email">Email Address</label>
                    <input type="email" id="email" name="email" placeholder="Enter your email">
                </div>
                <div class="form-group">
                    <label for="password">Password</label>
                    <input type="password" id="password" name="password" placeholder="Enter your password">
                </div>
                <button type="submit" class="btn">Sign In</button>
                <div class="forgot-password">
                    <a href="#">Forgot Password?</a>
                </div>
            </form>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Login Page */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
}

/* --- Module-Specific Styles --- */
.login-container {
    width: 100%;
    max-width: 400px;
    text-align: center;
}

.login-container h1 {
    font-size: 24px;
    font-weight: bold;
    margin-bottom: 30px;
}

.form-wrapper {
    padding: 30px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
    text-align: left;
}

.form-wrapper h2 {
    font-size: 20px;
    font-weight: bold;
    margin-top: 0;
    margin-bottom: 20px;
    text-align: center;
}

.form-group {
    margin-bottom: 15px;
}

.form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
}

.form-group input {
    width: 100%;
    padding: 10px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    box-sizing: border-box;
    font-size: 14px;
}

.btn {
    width: 100%;
    padding: 12px;
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    margin-top: 10px;
}

.forgot-password {
    text-align: center;
    margin-top: 20px;
}

.forgot-password a {
    color: #333;
    text-decoration: none;
}

.forgot-password a:hover {
    text-decoration: underline;
}
```

---

### **Module: Live Vehicle Tracking Dashboard**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Live Vehicle Tracking Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="app-layout">
        <aside class="sidebar">
            <div class="sidebar-header">
                <h3>Vehicles</h3>
                <input type="text" placeholder="[search] Find Vehicle...">
            </div>
            <ul class="vehicle-list">
                <li class="vehicle-item active">
                    <span class="status-indicator moving"></span>
                    <div class="vehicle-info">
                        <strong>Vehicle MH-12-AB-1234</strong>
                        <span>Driver: John Doe</span>
                    </div>
                </li>
                <li class="vehicle-item">
                    <span class="status-indicator parked"></span>
                    <div class="vehicle-info">
                        <strong>Vehicle GJ-05-CD-5678</strong>
                        <span>Driver: Jane Smith</span>
                    </div>
                </li>
                 <li class="vehicle-item">
                    <span class="status-indicator idle"></span>
                    <div class="vehicle-info">
                        <strong>Vehicle DL-01-EF-9101</strong>
                        <span>Driver: Raj Patel</span>
                    </div>
                </li>
            </ul>
        </aside>
        <main class="main-content">
            <header class="main-header">
                <h1>Live Vehicle Tracking</h1>
                <div class="user-menu">[user icon] Admin [v]</div>
            </header>
            <div class="map-container">
                <div class="image-placeholder"></div>
            </div>
            <div class="details-panel">
                <h4>Selected Vehicle Details: MH-12-AB-1234</h4>
                <div class="details-grid">
                    <div><strong>Driver:</strong> John Doe</div>
                    <div><strong>Speed:</strong> 65 km/h</div>
                    <div><strong>Status:</strong> Moving</div>
                    <div><strong>Last Update:</strong> 5s ago</div>
                    <div><strong>Location:</strong> Zionsville Road, Indianapolis</div>
                </div>
                <button class="btn">View Route History</button>
            </div>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Live Vehicle Tracking Dashboard */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 0;
}
.btn {
    padding: 8px 16px;
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    cursor: pointer;
}
.image-placeholder {
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    width: 100%;
    height: 100%;
    position: relative;
    box-sizing: border-box;
}
.image-placeholder::before, .image-placeholder::after {
    content: '';
    position: absolute;
    background-color: #999;
    top: 50%;
    left: 0;
    right: 0;
    height: 1px;
    transform-origin: center;
}
.image-placeholder::before {
    transform: rotate(45deg);
}
.image-placeholder::after {
    transform: rotate(-45deg);
}

/* --- Module-Specific Styles --- */
.app-layout {
    display: flex;
    height: 100vh;
}
.sidebar {
    width: 300px;
    background-color: #F5F5F5;
    border-right: 1px solid #CCCCCC;
    display: flex;
    flex-direction: column;
}
.sidebar-header {
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
}
.sidebar-header h3 {
    margin: 0 0 10px 0;
}
.sidebar-header input {
    width: 100%;
    padding: 8px;
    border: 1px solid #CCCCCC;
    box-sizing: border-box;
}
.vehicle-list {
    list-style: none;
    padding: 0;
    margin: 0;
    overflow-y: auto;
}
.vehicle-item {
    display: flex;
    align-items: center;
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    cursor: pointer;
}
.vehicle-item.active {
    background-color: #E0E0E0;
}
.status-indicator {
    width: 12px;
    height: 12px;
    border: 1px solid #999;
    margin-right: 15px;
    flex-shrink: 0;
}
.status-indicator.moving { background-color: #8FBC8F; } /* Using color just for differentiation in wireframe */
.status-indicator.parked { background-color: #F08080; }
.status-indicator.idle { background-color: #FFD700; }
.vehicle-info {
    display: flex;
    flex-direction: column;
}
.vehicle-info strong { font-weight: bold; }
.vehicle-info span { font-size: 12px; color: #666; }

.main-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 20px;
}
.main-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
}
.main-header h1 { margin: 0; font-size: 24px; }
.map-container {
    flex-grow: 1;
    border: 1px solid #CCCCCC;
}
.details-panel {
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
    margin-top: 20px;
}
.details-panel h4 { margin: 0 0 15px 0; }
.details-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-bottom: 20px;
}
```

---

### **Module: Reporting & Analytics Dashboard**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Reporting & Analytics Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header class="page-header">
            <h1>Reporting & Analytics</h1>
            <div class="actions">
                <button class="btn">[+] Generate Report</button>
            </div>
        </header>

        <section class="filters-section">
            <div class="filter-group">
                <label for="date-range">Date Range</label>
                <input type="text" id="date-range" value="01/08/2025 - 31/08/2025">
            </div>
            <div class="filter-group">
                <label for="region">Region / Zone</label>
                <select id="region"><option>All Regions</option></select>
            </div>
            <div class="filter-group">
                <label for="employee">Employee</label>
                <select id="employee"><option>All Employees</option></select>
            </div>
            <button class="btn-secondary">Apply Filters</button>
        </section>

        <section class="summary-cards">
            <div class="card">
                <h4>Total Distance</h4>
                <p>12,450 km</p>
            </div>
            <div class="card">
                <h4>Total Trips</h4>
                <p>580</p>
            </div>
            <div class="card">
                <h4>Total Expense</h4>
                <p>₹ 87,150</p>
            </div>
            <div class="card">
                <h4>Safety Alerts</h4>
                <p>42</p>
            </div>
        </section>

        <section class="report-table-section">
            <div class="table-header">
                <h3>Daily Travel Summary</h3>
                <div class="table-actions">
                    <button class="btn-secondary">[download] Download CSV</button>
                    <button class="btn-secondary">[download] Download PDF</button>
                </div>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Employee</th>
                        <th>Vehicle</th>
                        <th>Trips</th>
                        <th>Distance (km)</th>
                        <th>Expense (INR)</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>2025-08-28</td>
                        <td>John Doe</td>
                        <td>MH-12-AB-1234</td>
                        <td>4</td>
                        <td>112.5</td>
                        <td>787.50</td>
                    </tr>
                    <tr>
                        <td>2025-08-28</td>
                        <td>Jane Smith</td>
                        <td>GJ-05-CD-5678</td>
                        <td>6</td>
                        <td>155.0</td>
                        <td>1085.00</td>
                    </tr>
                    <tr>
                        <td>2025-08-27</td>
                        <td>John Doe</td>
                        <td>MH-12-AB-1234</td>
                        <td>3</td>
                        <td>98.2</td>
                        <td>687.40</td>
                    </tr>
                </tbody>
            </table>
        </section>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Reporting & Analytics Dashboard */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
}
.container {
    width: 100%;
    max-width: 1200px;
    margin: auto;
}
.btn {
    padding: 8px 16px;
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    cursor: pointer;
}
.btn-secondary {
    padding: 8px 16px;
    background-color: #FFFFFF;
    color: #333;
    border: 1px solid #666;
    cursor: pointer;
}

/* --- Module-Specific Styles --- */
.page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.page-header h1 { margin: 0; font-size: 24px; }
.filters-section {
    display: flex;
    gap: 20px;
    padding: 20px;
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    margin-bottom: 20px;
    align-items: flex-end;
}
.filter-group {
    display: flex;
    flex-direction: column;
}
.filter-group label {
    margin-bottom: 5px;
    font-size: 12px;
    font-weight: bold;
}
.filter-group input, .filter-group select {
    padding: 8px;
    border: 1px solid #CCCCCC;
}
.summary-cards {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    margin-bottom: 30px;
}
.card {
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 20px;
}
.card h4 {
    margin: 0 0 10px 0;
    font-size: 14px;
    font-weight: bold;
}
.card p {
    margin: 0;
    font-size: 24px;
    font-weight: bold;
}
.report-table-section {
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 20px;
}
.table-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
}
.table-header h3 { margin: 0; }
.table-actions { display: flex; gap: 10px; }
table {
    width: 100%;
    border-collapse: collapse;
    background-color: #FFFFFF;
}
th, td {
    border: 1px solid #CCCCCC;
    padding: 12px;
    text-align: left;
}
thead {
    background-color: #E0E0E0;
    font-weight: bold;
}
```

---

### **Module: Expense Management Report**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Expense Management Report</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header class="page-header">
            <h1>Expense Management</h1>
        </header>

        <section class="filters-section">
            <div class="filter-group">
                <label for="date-range">Date Range</label>
                <input type="text" id="date-range" value="01/08/2025 - 31/08/2025">
            </div>
            <div class="filter-group">
                <label for="status">Status</label>
                <select id="status"><option>Pending Approval</option><option>Approved</option><option>Rejected</option></select>
            </div>
            <div class="filter-group">
                <label for="employee">Employee</label>
                <select id="employee"><option>All Employees</option></select>
            </div>
            <button class="btn-secondary">Apply Filters</button>
        </section>

        <section class="report-table-section">
            <div class="table-header">
                <h3>Travel Expense Claims</h3>
                <div class="table-actions">
                    <button class="btn">Approve Selected</button>
                    <button class="btn-secondary">Reject Selected</button>
                </div>
            </div>
            <table>
                <thead>
                    <tr>
                        <th><input type="checkbox"></th>
                        <th>Date</th>
                        <th>Employee</th>
                        <th>Trip Details</th>
                        <th>Distance (km)</th>
                        <th>Claim Amount (INR)</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><input type="checkbox"></td>
                        <td>2025-08-28</td>
                        <td>John Doe</td>
                        <td>Trip from Office to Client Site</td>
                        <td>25.3</td>
                        <td>177.10</td>
                        <td>Pending Approval</td>
                        <td><a href="#">View Details</a></td>
                    </tr>
                    <tr>
                        <td><input type="checkbox"></td>
                        <td>2025-08-28</td>
                        <td>Jane Smith</td>
                        <td>Morning Field Visits</td>
                        <td>60.1</td>
                        <td>420.70</td>
                        <td>Pending Approval</td>
                        <td><a href="#">View Details</a></td>
                    </tr>
                    <tr>
                        <td><input type="checkbox"></td>
                        <td>2025-08-27</td>
                        <td>Raj Patel</td>
                        <td>Full Day Travel</td>
                        <td>120.0</td>
                        <td>840.00</td>
                        <td>Approved</td>
                        <td><a href="#">View Details</a></td>
                    </tr>
                </tbody>
            </table>
        </section>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Expense Management Report */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
}
.container {
    width: 100%;
    max-width: 1200px;
    margin: auto;
}
.btn {
    padding: 8px 16px;
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    cursor: pointer;
}
.btn-secondary {
    padding: 8px 16px;
    background-color: #FFFFFF;
    color: #333;
    border: 1px solid #666;
    cursor: pointer;
}

/* --- Module-Specific Styles --- */
.page-header {
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.page-header h1 { margin: 0; font-size: 24px; }
.filters-section {
    display: flex;
    gap: 20px;
    padding: 20px;
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    margin-bottom: 20px;
    align-items: flex-end;
}
.filter-group {
    display: flex;
    flex-direction: column;
}
.filter-group label {
    margin-bottom: 5px;
    font-size: 12px;
    font-weight: bold;
}
.filter-group input, .filter-group select {
    padding: 8px;
    border: 1px solid #CCCCCC;
}
.report-table-section {
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 20px;
}
.table-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
}
.table-header h3 { margin: 0; }
.table-actions { display: flex; gap: 10px; }
table {
    width: 100%;
    border-collapse: collapse;
    background-color: #FFFFFF;
}
th, td {
    border: 1px solid #CCCCCC;
    padding: 12px;
    text-align: left;
    vertical-align: middle;
}
thead {
    background-color: #E0E0E0;
    font-weight: bold;
}
a {
    color: #333;
    text-decoration: none;
}
a:hover {
    text-decoration: underline;
}
```

---

### **Module: Safety Alert Configuration & Log**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Safety Alert Configuration & Log</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header class="page-header">
            <h1>Safety Alerts</h1>
        </header>

        <div class="layout-grid">
            <section class="config-section">
                <div class="section-header">
                    <h3>Alert Rules</h3>
                    <button class="btn">[+] New Rule</button>
                </div>
                <div class="rule-list">
                    <div class="rule-item">
                        <strong>Overspeeding Alert</strong>
                        <span>Threshold: > 80 km/h</span>
                    </div>
                    <div class="rule-item">
                        <strong>Night Driving Alert</strong>
                        <span>Hours: 10:00 PM - 05:00 AM</span>
                    </div>
                    <div class="rule-item">
                        <strong>Restricted Zone Entry</strong>
                        <span>Zone: High-Security Area</span>
                    </div>
                </div>
            </section>

            <section class="log-section">
                <div class="section-header">
                    <h3>Alerts Log</h3>
                    <input type="text" placeholder="[search] Filter alerts...">
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>Timestamp</th>
                            <th>Vehicle</th>
                            <th>Alert Type</th>
                            <th>Details</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>2025-08-28 14:30</td>
                            <td>MH-12-AB-1234</td>
                            <td>Overspeeding</td>
                            <td>Speed: 95 km/h</td>
                        </tr>
                        <tr>
                            <td>2025-08-28 10:15</td>
                            <td>GJ-05-CD-5678</td>
                            <td>Geofence Exit</td>
                            <td>Exited 'Surat City' zone</td>
                        </tr>
                        <tr>
                            <td>2025-08-27 23:10</td>
                            <td>DL-01-EF-9101</td>
                            <td>Night Driving</td>
                            <td>Travel during restricted hours</td>
                        </tr>
                    </tbody>
                </table>
            </section>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Safety Alert Configuration & Log */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
}
.container {
    width: 100%;
    max-width: 1200px;
    margin: auto;
}
.btn {
    padding: 8px 16px;
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    cursor: pointer;
}

/* --- Module-Specific Styles --- */
.page-header {
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.page-header h1 { margin: 0; font-size: 24px; }
.layout-grid {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 30px;
}
.config-section, .log-section {
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 20px;
}
.section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 10px;
}
.section-header h3 { margin: 0; }
.section-header input {
    padding: 8px;
    border: 1px solid #CCCCCC;
}
.rule-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
}
.rule-item {
    background-color: #FFFFFF;
    border: 1px solid #CCCCCC;
    padding: 15px;
    display: flex;
    flex-direction: column;
}
.rule-item strong { font-weight: bold; }
.rule-item span { font-size: 12px; color: #666; margin-top: 4px; }
table {
    width: 100%;
    border-collapse: collapse;
    background-color: #FFFFFF;
}
th, td {
    border: 1px solid #CCCCCC;
    padding: 12px;
    text-align: left;
}
thead {
    background-color: #E0E0E0;
    font-weight: bold;
}
```

---

### **Module: Emergency SOS Alerts Dashboard**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Emergency SOS Alerts Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header class="page-header">
            <h1>Emergency SOS Alerts</h1>
        </header>

        <section class="active-sos-section">
            <h2>[!] Active SOS Alerts (1)</h2>
            <div class="sos-card">
                <div class="sos-details">
                    <h3>Vehicle: MH-12-AB-1234</h3>
                    <p><strong>Driver:</strong> John Doe</p>
                    <p><strong>Time:</strong> 2025-08-29 11:05 AM (2 mins ago)</p>
                    <p><strong>Last Location:</strong> Near Zionsville Rd, Indianapolis</p>
                </div>
                <div class="sos-actions">
                    <button class="btn-primary">View on Map</button>
                    <button class="btn-secondary">Acknowledge & Resolve</button>
                </div>
            </div>
        </section>

        <section class="resolved-history-section">
            <h2>Resolved SOS History</h2>
            <table>
                <thead>
                    <tr>
                        <th>Date & Time</th>
                        <th>Vehicle</th>
                        <th>Driver</th>
                        <th>Resolved By</th>
                        <th>Resolution Notes</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>2025-08-25 18:20</td>
                        <td>GJ-05-CD-5678</td>
                        <td>Jane Smith</td>
                        <td>Admin User</td>
                        <td>False alarm, driver pressed by mistake.</td>
                    </tr>
                    <tr>
                        <td>2025-08-22 09:45</td>
                        <td>DL-01-EF-9101</td>
                        <td>Raj Patel</td>
                        <td>Admin User</td>
                        <td>Minor breakdown, assistance sent.</td>
                    </tr>
                </tbody>
            </table>
        </section>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Emergency SOS Alerts Dashboard */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
}
.container {
    width: 100%;
    max-width: 1200px;
    margin: auto;
}
.btn-primary {
    padding: 10px 20px;
    background-color: #666666;
    color: #FFFFFF;
    border: 1px solid #666666;
    cursor: pointer;
    font-weight: bold;
}
.btn-secondary {
    padding: 10px 20px;
    background-color: #FFFFFF;
    color: #333;
    border: 1px solid #666;
    cursor: pointer;
}

/* --- Module-Specific Styles --- */
.page-header {
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.page-header h1 { margin: 0; font-size: 24px; }

.active-sos-section {
    margin-bottom: 40px;
}
.active-sos-section h2 {
    font-size: 20px;
    color: #D32F2F; /* Using color to denote urgency */
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 10px;
    margin-bottom: 20px;
}
.sos-card {
    background-color: #F5F5F5;
    border: 2px solid #D32F2F;
    padding: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.sos-details h3 { margin: 0 0 10px 0; }
.sos-details p { margin: 5px 0; }
.sos-actions {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.resolved-history-section h2 {
    font-size: 20px;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 10px;
    margin-bottom: 20px;
}
table {
    width: 100%;
    border-collapse: collapse;
    background-color: #FFFFFF;
    border: 1px solid #CCCCCC;
}
th, td {
    border: 1px solid #CCCCCC;
    padding: 12px;
    text-align: left;
}
thead {
    background-color: #E0E0E0;
    font-weight: bold;
}
```

---

### **Module: Geofence Management**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Geofence Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="app-layout">
        <aside class="sidebar">
            <div class="sidebar-header">
                <h3>Geofences</h3>
                <button class="btn">[+] New Zone</button>
            </div>
            <ul class="geofence-list">
                <li class="geofence-item active">
                    <strong>Indianapolis HQ</strong>
                    <span>Type: Restricted Area</span>
                </li>
                <li class="geofence-item">
                    <strong>Surat Office</strong>
                    <span>Type: Operational Zone</span>
                </li>
                 <li class="geofence-item">
                    <strong>Zionsville Customer Site</strong>
                    <span>Type: Customer Area</span>
                </li>
            </ul>
        </aside>
        <main class="main-content">
            <header class="main-header">
                <h1>Manage Geofence: Indianapolis HQ</h1>
                <div class="actions">
                    <button class="btn-secondary">Cancel</button>
                    <button class="btn">Save Zone</button>
                </div>
            </header>
            <div class="toolbar">
                <span>Tools:</span>
                <button class="tool-btn">[polygon]</button>
                <button class="tool-btn">[circle]</button>
                <button class="tool-btn">[edit points]</button>
                <button class="tool-btn">[delete]</button>
            </div>
            <div class="map-container">
                <div class="image-placeholder"></div>
            </div>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Geofence Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 0;
}
.btn {
    padding: 8px 16px;
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    cursor: pointer;
}
.btn-secondary {
    padding: 8px 16px;
    background-color: #FFFFFF;
    color: #333;
    border: 1px solid #666;
    cursor: pointer;
}
.image-placeholder {
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    width: 100%;
    height: 100%;
    position: relative;
    box-sizing: border-box;
}
.image-placeholder::before, .image-placeholder::after {
    content: '';
    position: absolute;
    background-color: #999;
    top: 50%;
    left: 0;
    right: 0;
    height: 1px;
    transform-origin: center;
}
.image-placeholder::before { transform: rotate(45deg); }
.image-placeholder::after { transform: rotate(-45deg); }

/* --- Module-Specific Styles --- */
.app-layout { display: flex; height: 100vh; }
.sidebar {
    width: 300px;
    background-color: #F5F5F5;
    border-right: 1px solid #CCCCCC;
    display: flex;
    flex-direction: column;
}
.sidebar-header {
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.sidebar-header h3 { margin: 0; }
.geofence-list { list-style: none; padding: 0; margin: 0; overflow-y: auto; }
.geofence-item {
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    cursor: pointer;
    display: flex;
    flex-direction: column;
}
.geofence-item.active { background-color: #E0E0E0; }
.geofence-item strong { font-weight: bold; }
.geofence-item span { font-size: 12px; color: #666; }

.main-content {
    flex: 1;
    display: flex;
    flex-direction: column;
}
.main-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
    border-bottom: 1px solid #CCCCCC;
}
.main-header h1 { margin: 0; font-size: 24px; }
.actions { display: flex; gap: 10px; }
.toolbar {
    padding: 10px 20px;
    background-color: #F5F5F5;
    border-bottom: 1px solid #CCCCCC;
    display: flex;
    align-items: center;
    gap: 10px;
}
.toolbar span { font-weight: bold; }
.tool-btn {
    padding: 5px 10px;
    background-color: #FFFFFF;
    border: 1px solid #CCCCCC;
    cursor: pointer;
}
.map-container {
    flex-grow: 1;
    padding: 20px;
}
```

---

### **Module: Admin - User & Role Management**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin - User & Role Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header class="page-header">
            <h1>User & Role Management</h1>
            <button class="btn">[+] Add New User</button>
        </header>

        <section class="user-list-section">
            <div class="table-header">
                <h3>All Users</h3>
                <input type="text" placeholder="[search] Filter users...">
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Admin User</td>
                        <td>admin@corteva.com</td>
                        <td>Admin</td>
                        <td>Active</td>
                        <td><a href="#">Edit</a> | <a href="#">Deactivate</a></td>
                    </tr>
                    <tr>
                        <td>John Doe</td>
                        <td>john.doe@corteva.com</td>
                        <td>Manager</td>
                        <td>Active</td>
                        <td><a href="#">Edit</a> | <a href="#">Deactivate</a></td>
                    </tr>
                    <tr>
                        <td>Jane Smith</td>
                        <td>jane.smith@corteva.com</td>
                        <td>Zonal Manager</td>
                        <td>Active</td>
                        <td><a href="#">Edit</a> | <a href="#">Deactivate</a></td>
                    </tr>
                    <tr>
                        <td>Raj Patel</td>
                        <td>raj.patel@corteva.com</td>
                        <td>Cluster Manager</td>
                        <td>Inactive</td>
                        <td><a href="#">Edit</a> | <a href="#">Activate</a></td>
                    </tr>
                </tbody>
            </table>
        </section>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Admin - User & Role Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
}
.container {
    width: 100%;
    max-width: 1200px;
    margin: auto;
}
.btn {
    padding: 8px 16px;
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    cursor: pointer;
}
a {
    color: #333;
    text-decoration: none;
}
a:hover {
    text-decoration: underline;
}

/* --- Module-Specific Styles --- */
.page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.page-header h1 { margin: 0; font-size: 24px; }
.user-list-section {
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 20px;
}
.table-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
}
.table-header h3 { margin: 0; }
.table-header input {
    padding: 8px;
    border: 1px solid #CCCCCC;
}
table {
    width: 100%;
    border-collapse: collapse;
    background-color: #FFFFFF;
}
th, td {
    border: 1px solid #CCCCCC;
    padding: 12px;
    text-align: left;
}
thead {
    background-color: #E0E0E0;
    font-weight: bold;
}
```

---

### **Module: Trip Audit Trail with Images**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Trip Audit Trail with Images</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header class="page-header">
            <h1>Trip Audit Trail</h1>
        </header>
        <section class="filters-section">
            <input type="text" placeholder="Search by Employee, Vehicle, or Date...">
            <button class="btn-secondary">Search</button>
        </section>

        <section class="trip-details-section">
            <h2>Trip Details for MH-12-AB-1234 on 2025-08-28</h2>
            <div class="trip-content">
                <div class="trip-map-info">
                    <div class="map-placeholder image-placeholder"></div>
                    <ul class="trip-stats">
                        <li><strong>Driver:</strong> John Doe</li>
                        <li><strong>Start Time:</strong> 09:05 AM</li>
                        <li><strong>End Time:</strong> 11:20 AM</li>
                        <li><strong>Duration:</strong> 2h 15m</li>
                        <li><strong>Distance:</strong> 45.8 km</li>
                    </ul>
                </div>
                <div class="trip-images">
                    <h3>Uploaded Images & Audit Log</h3>
                    <div class="image-gallery">
                        <div class="image-card">
                            <div class="image-placeholder"></div>
                            <p>Before Trip - Odometer</p>
                            <span>Uploaded: 09:04 AM</span>
                        </div>
                        <div class="image-card">
                            <div class="image-placeholder"></div>
                            <p>After Trip - Odometer</p>
                            <span>Uploaded: 11:22 AM</span>
                        </div>
                        <div class="image-card">
                            <div class="image-placeholder"></div>
                            <p>Client Site Visit Proof</p>
                            <span>Uploaded: 10:30 AM</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Trip Audit Trail with Images */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
}
.container {
    width: 100%;
    max-width: 1200px;
    margin: auto;
}
.btn-secondary {
    padding: 8px 16px;
    background-color: #FFFFFF;
    color: #333;
    border: 1px solid #666;
    cursor: pointer;
}
.image-placeholder {
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    width: 100%;
    height: 150px;
    position: relative;
    box-sizing: border-box;
}
.image-placeholder::before, .image-placeholder::after {
    content: '';
    position: absolute;
    background-color: #999;
    top: 50%;
    left: 0;
    right: 0;
    height: 1px;
    transform-origin: center;
}
.image-placeholder::before { transform: rotate(45deg); }
.image-placeholder::after { transform: rotate(-45deg); }

/* --- Module-Specific Styles --- */
.page-header {
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.page-header h1 { margin: 0; font-size: 24px; }
.filters-section {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
}
.filters-section input {
    flex-grow: 1;
    padding: 8px;
    border: 1px solid #CCCCCC;
}
.trip-details-section {
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 20px;
}
.trip-details-section h2 { margin: 0 0 20px 0; font-size: 20px; }
.trip-content {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 20px;
}
.map-placeholder { height: 300px; }
.trip-stats {
    list-style-type: none;
    padding: 15px;
    margin: 20px 0 0 0;
    background-color: #FFFFFF;
    border: 1px solid #CCCCCC;
}
.trip-stats li { padding: 5px 0; }
.trip-images h3 { margin: 0 0 15px 0; font-size: 16px; }
.image-gallery {
    display: flex;
    flex-direction: column;
    gap: 15px;
}
.image-card {
    background-color: #FFFFFF;
    border: 1px solid #CCCCCC;
    padding: 10px;
}
.image-card p { margin: 10px 0 5px 0; font-weight: bold; }
.image-card span { font-size: 12px; color: #666; }
```

---

### **Module: Bulk Employee-Vehicle Mapping (Phase 2)**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Bulk Employee-Vehicle Mapping</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header class="page-header">
            <h1>Bulk Employee-Vehicle Mapping</h1>
        </header>

        <section class="action-section">
            <div class="card">
                <h3>Upload Mapping File</h3>
                <p>Upload a CSV file with columns: EmployeeID, VehicleID, AssignmentDate.</p>
                <input type="file" id="csv-upload">
                <button class="btn">Upload & Process</button>
            </div>
            <div class="card">
                <h3>Download Mappings</h3>
                <p>Download the current employee-vehicle mapping as a CSV file.</p>
                <button class="btn-secondary">Download Current Mapping</button>
            </div>
        </section>

        <section class="history-section">
            <h3>Mapping History</h3>
            <table>
                <thead>
                    <tr>
                        <th>Date & Time</th>
                        <th>Uploaded By</th>
                        <th>Filename</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>2025-08-28 10:00</td>
                        <td>Admin User</td>
                        <td>august_mapping.csv</td>
                        <td>Success (250 rows)</td>
                        <td><a href="#">View Details</a> | <a href="#">Rollback</a></td>
                    </tr>
                    <tr>
                        <td>2025-07-31 17:30</td>
                        <td>Admin User</td>
                        <td>july_update.csv</td>
                        <td>Success (245 rows)</td>
                        <td><a href="#">View Details</a></td>
                    </tr>
                    <tr>
                        <td>2025-07-15 11:15</td>
                        <td>Admin User</td>
                        <td>new_hires.csv</td>
                        <td>Failed (Invalid format)</td>
                        <td><a href="#">View Error Log</a></td>
                    </tr>
                </tbody>
            </table>
        </section>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Bulk Employee-Vehicle Mapping */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
}
.container {
    width: 100%;
    max-width: 1000px;
    margin: auto;
}
.btn {
    padding: 8px 16px;
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    cursor: pointer;
}
.btn-secondary {
    padding: 8px 16px;
    background-color: #FFFFFF;
    color: #333;
    border: 1px solid #666;
    cursor: pointer;
}
a { color: #333; text-decoration: none; }
a:hover { text-decoration: underline; }

/* --- Module-Specific Styles --- */
.page-header {
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.page-header h1 { margin: 0; font-size: 24px; }
.action-section {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-bottom: 30px;
}
.card {
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 20px;
}
.card h3 { margin: 0 0 10px 0; }
.card p { font-size: 14px; margin-bottom: 20px; }
.card input[type="file"] {
    display: block;
    margin-bottom: 20px;
}
.history-section h3 {
    margin: 0 0 15px 0;
    font-size: 20px;
}
table {
    width: 100%;
    border-collapse: collapse;
    background-color: #FFFFFF;
    border: 1px solid #CCCCCC;
}
th, td {
    border: 1px solid #CCCCCC;
    padding: 12px;
    text-align: left;
}
thead {
    background-color: #E0E0E0;
    font-weight: bold;
}
```

---

### **Module: Dynamic Form Builder (Phase 2)**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Dynamic Form Builder</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="builder-layout">
        <header class="builder-header">
            <div class="form-title">
                <label for="form-name">Form Name:</label>
                <input type="text" id="form-name" value="Vehicle Daily Safety Check">
            </div>
            <div class="actions">
                <button class="btn-secondary">Preview</button>
                <button class="btn">Save Form</button>
            </div>
        </header>
        <div class="builder-body">
            <aside class="components-panel">
                <h4>Form Fields</h4>
                <div class="component">[+] Text Input</div>
                <div class="component">[+] Number Input</div>
                <div class="component">[+] Checkbox</div>
                <div class="component">[+] Dropdown</div>
                <div class="component">[+] Date Picker</div>
                <div class="component">[+] Image Upload</div>
                <div class="component">[+] Section Header</div>
            </aside>
            <main class="canvas-panel">
                <h4>Form Canvas</h4>
                <div class="form-field-placeholder">
                    <label>Tyre Condition (OK/Not OK)</label>
                    <div class="input-placeholder">[Checkbox]</div>
                </div>
                <div class="form-field-placeholder active">
                    <label>Odometer Reading</label>
                    <div class="input-placeholder">[Number Input]</div>
                </div>
                <div class="form-field-placeholder">
                    <label>Upload Photo of Dashboard</label>
                    <div class="input-placeholder">[Image Upload]</div>
                </div>
            </main>
            <aside class="properties-panel">
                <h4>Field Properties</h4>
                <div class="prop-group">
                    <label>Label Text</label>
                    <input type="text" value="Odometer Reading">
                </div>
                <div class="prop-group">
                    <label>Placeholder Text</label>
                    <input type="text" value="e.g., 45123">
                </div>
                 <div class="prop-group">
                    <label>Help Text</label>
                    <input type="text" value="Enter the current KM reading.">
                </div>
                <div class="prop-group checkbox-group">
                    <input type="checkbox" id="required" checked>
                    <label for="required">This field is required</label>
                </div>
            </aside>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Dynamic Form Builder */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 0;
    height: 100vh;
    overflow: hidden;
}
.btn {
    padding: 8px 16px;
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    cursor: pointer;
}
.btn-secondary {
    padding: 8px 16px;
    background-color: #FFFFFF;
    color: #333;
    border: 1px solid #666;
    cursor: pointer;
}
input[type="text"] {
    width: 100%;
    padding: 8px;
    border: 1px solid #CCCCCC;
    box-sizing: border-box;
}

/* --- Module-Specific Styles --- */
.builder-layout {
    display: flex;
    flex-direction: column;
    height: 100%;
}
.builder-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 20px;
    border-bottom: 1px solid #CCCCCC;
    background-color: #F5F5F5;
    flex-shrink: 0;
}
.form-title { display: flex; align-items: center; gap: 10px; }
.form-title label { font-weight: bold; }
.actions { display: flex; gap: 10px; }
.builder-body {
    display: grid;
    grid-template-columns: 250px 1fr 300px;
    flex-grow: 1;
    height: 100%;
}
.components-panel, .canvas-panel, .properties-panel {
    padding: 20px;
    border-right: 1px solid #CCCCCC;
    background-color: #F5F5F5;
    overflow-y: auto;
}
.properties-panel { border-right: none; }
.components-panel h4, .canvas-panel h4, .properties-panel h4 {
    margin: 0 0 20px 0;
    font-size: 16px;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 10px;
}
.component {
    padding: 12px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    margin-bottom: 10px;
    cursor: grab;
}
.canvas-panel {
    background-color: #FFFFFF;
}
.form-field-placeholder {
    padding: 15px;
    border: 1px dashed #CCCCCC;
    margin-bottom: 15px;
    background-color: #F5F5F5;
    cursor: pointer;
}
.form-field-placeholder.active {
    border-style: solid;
    border-color: #666666;
}
.form-field-placeholder label {
    display: block;
    font-weight: bold;
    margin-bottom: 8px;
}
.input-placeholder {
    padding: 10px;
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    text-align: center;
    color: #666;
}
.prop-group {
    margin-bottom: 15px;
}
.prop-group label {
    display: block;
    margin-bottom: 5px;
    font-size: 12px;
    font-weight: bold;
}
.checkbox-group {
    display: flex;
    align-items: center;
    gap: 5px;
}
.checkbox-group label { margin: 0; }
```