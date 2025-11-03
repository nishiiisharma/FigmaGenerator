### Identified Modules:
- User & Role Management
- Live Vehicle Tracking Map
- Route History Viewer
- Safety Alerts Dashboard
- SOS & Emergency Response Log
- Geofencing Management
- Reporting & Analytics Dashboard
- Expense Management
- Trip Details with Image Audit
- Bulk Employee-Vehicle Mapping
- Dynamic Form Builder
- Vehicle & Asset Model Management

---

### **Module: User & Role Management**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - User & Role Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>User & Role Management</h1>
            <button class="btn">Add New User</button>
        </header>

        <div class="section filters">
            <div class="form-group">
                <label for="search">Search Users</label>
                <input type="text" id="search" placeholder="Search by name or email...">
            </div>
            <div class="form-group">
                <label for="role">Filter by Role</label>
                <select id="role">
                    <option>All Roles</option>
                    <option>Admin</option>
                    <option>Zonal Manager</option>
                    <option>Cluster Manager</option>
                    <option>Employee</option>
                </select>
            </div>
            <button class="btn">[search] Filter</button>
        </div>

        <div class="section">
            <h2>Existing Users</h2>
            <table class="data-table">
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
                        <td>John Doe</td>
                        <td>john.doe@corteva.com</td>
                        <td>Admin</td>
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
                        <td>Peter Jones</td>
                        <td>peter.jones@corteva.com</td>
                        <td>Employee</td>
                        <td>Inactive</td>
                        <td><a href="#">Edit</a> | <a href="#">Activate</a></td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: User & Role Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
}
.wireframe-container {
    width: 100%;
    max-width: 1000px;
    margin: auto;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    padding: 20px;
}
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
h1 {
    font-size: 24px;
    margin: 0;
}
h2 {
    font-size: 18px;
    border-bottom: 1px solid #E0E0E0;
    padding-bottom: 8px;
    margin-top: 0;
}
.section {
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 20px;
    margin-bottom: 20px;
}
.btn {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    font-size: 14px;
    cursor: pointer;
    text-transform: uppercase;
}
a {
    color: #333;
}
a:hover {
    text-decoration: underline;
}

/* --- Form Styles --- */
.filters {
    display: flex;
    gap: 20px;
    align-items: flex-end;
}
.form-group {
    display: flex;
    flex-direction: column;
}
.form-group label {
    margin-bottom: 5px;
    font-size: 14px;
    font-weight: bold;
}
.form-group input, .form-group select {
    padding: 8px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    font-size: 14px;
}

/* --- Table Styles --- */
.data-table {
    width: 100%;
    border-collapse: collapse;
}
.data-table th, .data-table td {
    border: 1px solid #CCCCCC;
    padding: 10px;
    text-align: left;
}
.data-table th {
    background-color: #E0E0E0;
    font-weight: bold;
}
.data-table tbody tr:nth-child(odd) {
    background-color: #FFFFFF;
}
```

---

### **Module: Live Vehicle Tracking Map**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Live Vehicle Tracking Map</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container full-height">
        <header class="header">
            <h1>Live Vehicle Tracking</h1>
            <div class="user-info">[user] Jane Smith [logout]</div>
        </header>
        <div class="main-layout">
            <aside class="sidebar">
                <div class="sidebar-header">
                    <input type="text" placeholder="Search Vehicle/Driver...">
                </div>
                <ul class="vehicle-list">
                    <li class="vehicle-item active">
                        <div class="vehicle-name">MH-12-AB-1234</div>
                        <div class="driver-name">Peter Jones</div>
                        <div class="status moving">Moving - 65 km/h</div>
                    </li>
                    <li class="vehicle-item">
                        <div class="vehicle-name">GJ-05-CD-5678</div>
                        <div class="driver-name">Susan Williams</div>
                        <div class="status stopped">Stopped - 15 mins</div>
                    </li>
                    <li class="vehicle-item">
                        <div class="vehicle-name">TN-01-EF-9101</div>
                        <div class="driver-name">Raj Patel</div>
                        <div class="status offline">Offline - 2 hours ago</div>
                    </li>
                </ul>
            </aside>
            <main class="main-content">
                <div class="map-placeholder">
                    <span>LIVE MAP AREA</span>
                </div>
            </main>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Live Vehicle Tracking Map */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 0;
}
.wireframe-container.full-height {
    display: flex;
    flex-direction: column;
    height: 100vh;
    max-width: none;
    padding: 0;
    border: none;
}
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #CCCCCC;
    padding: 15px 20px;
    background-color: #F5F5F5;
    flex-shrink: 0;
}
h1 {
    font-size: 20px;
    margin: 0;
}
.main-layout {
    display: flex;
    flex-grow: 1;
    overflow: hidden;
}

/* --- Sidebar Styles --- */
.sidebar {
    width: 300px;
    flex-shrink: 0;
    border-right: 1px solid #CCCCCC;
    background-color: #F5F5F5;
    display: flex;
    flex-direction: column;
}
.sidebar-header {
    padding: 10px;
    border-bottom: 1px solid #CCCCCC;
}
.sidebar-header input {
    width: 100%;
    padding: 8px;
    border: 1px solid #CCCCCC;
    box-sizing: border-box;
}
.vehicle-list {
    list-style: none;
    margin: 0;
    padding: 0;
    overflow-y: auto;
}
.vehicle-item {
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    cursor: pointer;
}
.vehicle-item.active {
    background-color: #E0E0E0;
}
.vehicle-name {
    font-weight: bold;
}
.driver-name {
    font-size: 14px;
    color: #666;
}
.status {
    font-size: 12px;
    margin-top: 5px;
}
.status.moving { font-weight: bold; }
.status.stopped { color: #555; }
.status.offline { color: #999; }

/* --- Main Content Styles --- */
.main-content {
    flex-grow: 1;
    display: flex;
}
.map-placeholder {
    width: 100%;
    height: 100%;
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    font-weight: bold;
    color: #999;
    box-sizing: border-box;
}
```

---

### **Module: Route History Viewer**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Route History Viewer</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>Route History Viewer</h1>
        </header>
        <div class="section filters">
            <div class="form-group">
                <label for="vehicle">Select Vehicle</label>
                <select id="vehicle">
                    <option>MH-12-AB-1234</option>
                    <option>GJ-05-CD-5678</option>
                </select>
            </div>
            <div class="form-group">
                <label for="date-range">Date Range</label>
                <input type="text" id="date-range" value="2025-08-28 to 2025-08-29">
            </div>
            <button class="btn">[search] View History</button>
        </div>
        <div class="section route-details">
            <div class="map-placeholder">
                <span>ROUTE VISUALIZATION ON MAP</span>
            </div>
            <div class="trip-summary">
                <strong>Total Distance:</strong> 125 km | <strong>Total Trips:</strong> 3 | <strong>Total Alerts:</strong> 1
            </div>
        </div>
        <div class="section">
            <h2>Trip Log</h2>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Start Time</th>
                        <th>End Time</th>
                        <th>Duration</th>
                        <th>Distance</th>
                        <th>Alerts</th>
                        <th>Details</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>2025-08-29 09:05 AM</td>
                        <td>2025-08-29 10:30 AM</td>
                        <td>1h 25m</td>
                        <td>55 km</td>
                        <td>1 (Overspeed)</td>
                        <td><a href="#">View Details</a></td>
                    </tr>
                    <tr>
                        <td>2025-08-29 11:15 AM</td>
                        <td>2025-08-29 12:00 PM</td>
                        <td>45m</td>
                        <td>30 km</td>
                        <td>0</td>
                        <td><a href="#">View Details</a></td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Route History Viewer */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
}
.wireframe-container {
    width: 100%;
    max-width: 1200px;
    margin: auto;
}
.header h1 {
    font-size: 24px;
    margin: 0 0 20px 0;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
}
.section {
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 20px;
    margin-bottom: 20px;
}
.btn {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
}
a { color: #333; }
a:hover { text-decoration: underline; }

/* --- Component Styles --- */
.filters {
    display: flex;
    gap: 20px;
    align-items: flex-end;
}
.form-group {
    display: flex;
    flex-direction: column;
}
.form-group label {
    margin-bottom: 5px;
    font-weight: bold;
}
.form-group input, .form-group select {
    padding: 8px;
    border: 1px solid #CCCCCC;
}
.map-placeholder {
    height: 400px;
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    font-weight: bold;
    color: #999;
}
.trip-summary {
    padding: 15px;
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    border-top: none;
    text-align: center;
}
.data-table {
    width: 100%;
    border-collapse: collapse;
}
.data-table th, .data-table td {
    border: 1px solid #CCCCCC;
    padding: 10px;
    text-align: left;
}
.data-table th {
    background-color: #E0E0E0;
}
```

---

### **Module: Safety Alerts Dashboard**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Safety Alerts Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>Safety Alerts</h1>
            <button class="btn">Configure Alerts</button>
        </header>

        <div class="section filters">
            <div class="form-group">
                <label for="date-range">Date Range</label>
                <input type="text" id="date-range" value="Last 7 Days">
            </div>
            <div class="form-group">
                <label for="alert-type">Alert Type</label>
                <select id="alert-type">
                    <option>All Types</option>
                    <option>Overspeeding</option>
                    <option>Night Driving</option>
                    <option>Restricted Hours</option>
                </select>
            </div>
            <div class="form-group">
                <label for="vehicle">Vehicle</label>
                <input type="text" id="vehicle" placeholder="e.g., MH-12-AB-1234">
            </div>
            <button class="btn">[search] Filter</button>
        </div>

        <div class="section">
            <h2>Alert Log</h2>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Timestamp</th>
                        <th>Vehicle</th>
                        <th>Driver</th>
                        <th>Alert Type</th>
                        <th>Details</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>2025-08-29 09:45 AM</td>
                        <td>MH-12-AB-1234</td>
                        <td>Peter Jones</td>
                        <td>Overspeeding</td>
                        <td>110 km/h in 80 km/h zone</td>
                        <td>Acknowledged</td>
                    </tr>
                    <tr>
                        <td>2025-08-28 10:15 PM</td>
                        <td>GJ-05-CD-5678</td>
                        <td>Susan Williams</td>
                        <td>Night Driving</td>
                        <td>Travel detected after 10 PM</td>
                        <td>New</td>
                    </tr>
                    <tr>
                        <td>2025-08-28 02:30 PM</td>
                        <td>MH-12-AB-1234</td>
                        <td>Peter Jones</td>
                        <td>Restricted Hours</td>
                        <td>Travel during non-working hours</td>
                        <td>Resolved</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Safety Alerts Dashboard */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
}
.wireframe-container {
    width: 100%;
    max-width: 1200px;
    margin: auto;
}
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
h1 { font-size: 24px; margin: 0; }
h2 { font-size: 18px; margin-top: 0; }
.section {
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 20px;
    margin-bottom: 20px;
}
.btn {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
}

/* --- Component Styles --- */
.filters {
    display: flex;
    gap: 20px;
    align-items: flex-end;
}
.form-group {
    display: flex;
    flex-direction: column;
}
.form-group label {
    margin-bottom: 5px;
    font-weight: bold;
}
.form-group input, .form-group select {
    padding: 8px;
    border: 1px solid #CCCCCC;
}
.data-table {
    width: 100%;
    border-collapse: collapse;
}
.data-table th, .data-table td {
    border: 1px solid #CCCCCC;
    padding: 10px;
    text-align: left;
}
.data-table th {
    background-color: #E0E0E0;
}
```

---

### **Module: SOS & Emergency Response Log**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - SOS & Emergency Response</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>SOS & Emergency Response</h1>
        </header>

        <div class="section critical">
            <h2>[!] ACTIVE SOS ALERTS</h2>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Time</th>
                        <th>Vehicle / Driver</th>
                        <th>Location</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>2025-08-29 11:05 AM (5 mins ago)</td>
                        <td>TN-01-EF-9101 / Raj Patel</td>
                        <td>Near Zionsville Road, Indianapolis</td>
                        <td>NEW</td>
                        <td><button class="btn">Acknowledge</button> <a href="#">View on Map</a></td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="section">
            <h2>Historical SOS Log</h2>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Time</th>
                        <th>Vehicle / Driver</th>
                        <th>Location</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>2025-08-25 04:30 PM</td>
                        <td>GJ-05-CD-5678 / Susan Williams</td>
                        <td>Vesu, Surat, Gujarat</td>
                        <td>Resolved</td>
                    </tr>
                    <tr>
                        <td>2025-08-22 09:12 AM</td>
                        <td>MH-12-AB-1234 / Peter Jones</td>
                        <td>Mumbai-Pune Expressway</td>
                        <td>Resolved</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: SOS & Emergency Response Log */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
}
.wireframe-container {
    width: 100%;
    max-width: 1200px;
    margin: auto;
}
.header h1 {
    font-size: 24px;
    margin: 0 0 20px 0;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
}
h2 { font-size: 18px; margin-top: 0; }
.section {
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 20px;
    margin-bottom: 20px;
}
.btn {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 8px 12px;
    cursor: pointer;
}
a { color: #333; }

/* --- Component Styles --- */
.section.critical {
    border: 2px solid #333;
}
.section.critical h2 {
    color: #333;
    font-weight: bold;
}
.data-table {
    width: 100%;
    border-collapse: collapse;
}
.data-table th, .data-table td {
    border: 1px solid #CCCCCC;
    padding: 10px;
    text-align: left;
}
.data-table th {
    background-color: #E0E0E0;
}
.data-table td:first-child {
    font-weight: bold;
}
```

---

### **Module: Geofencing Management**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Geofencing Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container full-height">
        <header class="header">
            <h1>Geofencing & Zoning</h1>
        </header>
        <div class="main-layout">
            <aside class="sidebar">
                <div class="sidebar-header">
                    <button class="btn full-width">Create New Geofence</button>
                </div>
                <ul class="geofence-list">
                    <li class="geofence-item active">
                        <div class="geofence-name">Indianapolis Office</div>
                        <div class="geofence-type">Site Boundary</div>
                    </li>
                    <li class="geofence-item">
                        <div class="geofence-name">Surat Restricted Zone</div>
                        <div class="geofence-type">Restricted Area</div>
                    </li>
                    <li class="geofence-item">
                        <div class="geofence-name">Gujarat State</div>
                        <div class="geofence-type">Operational Zone</div>
                    </li>
                </ul>
            </aside>
            <main class="main-content">
                <div class="map-placeholder">
                    <span>DRAW AND VIEW GEOFENCES ON MAP</span>
                </div>
                <div class="form-panel">
                    <h3>Editing: Indianapolis Office</h3>
                    <div class="form-group">
                        <label for="geofence-name">Geofence Name</label>
                        <input type="text" id="geofence-name" value="Indianapolis Office">
                    </div>
                    <div class="form-group">
                        <label>Alert Rules</label>
                        <div class="checkbox-group">
                            <input type="checkbox" id="alert-entry" checked> <label for="alert-entry">Alert on Entry</label>
                        </div>
                        <div class="checkbox-group">
                            <input type="checkbox" id="alert-exit" checked> <label for="alert-exit">Alert on Exit</label>
                        </div>
                    </div>
                    <button class="btn">Save Changes</button>
                </div>
            </main>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Geofencing Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 0;
}
.wireframe-container.full-height {
    display: flex;
    flex-direction: column;
    height: 100vh;
    max-width: none;
    padding: 0;
    border: none;
}
.header {
    border-bottom: 1px solid #CCCCCC;
    padding: 15px 20px;
    background-color: #F5F5F5;
    flex-shrink: 0;
}
h1 { font-size: 20px; margin: 0; }
h3 { margin-top: 0; }
.main-layout {
    display: flex;
    flex-grow: 1;
    overflow: hidden;
}
.btn {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
}
.btn.full-width { width: 100%; }

/* --- Sidebar Styles --- */
.sidebar {
    width: 300px;
    flex-shrink: 0;
    border-right: 1px solid #CCCCCC;
    background-color: #F5F5F5;
    display: flex;
    flex-direction: column;
}
.sidebar-header {
    padding: 10px;
    border-bottom: 1px solid #CCCCCC;
}
.geofence-list {
    list-style: none;
    margin: 0;
    padding: 0;
    overflow-y: auto;
}
.geofence-item {
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    cursor: pointer;
}
.geofence-item.active { background-color: #E0E0E0; }
.geofence-name { font-weight: bold; }
.geofence-type { font-size: 13px; color: #666; }

/* --- Main Content Styles --- */
.main-content {
    flex-grow: 1;
    display: flex;
    flex-direction: column;
}
.map-placeholder {
    flex-grow: 1;
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    font-weight: bold;
    color: #999;
}
.form-panel {
    padding: 20px;
    border-top: 1px solid #CCCCCC;
    background-color: #F5F5F5;
    flex-shrink: 0;
}
.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.form-group input[type="text"] {
    width: 100%;
    padding: 8px;
    border: 1px solid #CCCCCC;
    box-sizing: border-box;
}
.checkbox-group { display: flex; align-items: center; gap: 5px; }
.checkbox-group label { font-weight: normal; }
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
    <title>Wireframe - Reporting & Analytics</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>Reporting & Dashboards</h1>
        </header>

        <div class="section filters">
            <div class="form-group">
                <label for="report-type">Select Report</label>
                <select id="report-type">
                    <option>Daily Kilometers Summary</option>
                    <option>Expense Summary</option>
                    <option>Vehicle Usage Dashboard</option>
                    <option>Safety Alert Analysis</option>
                </select>
            </div>
            <div class="form-group">
                <label for="date-range">Date Range</label>
                <input type="text" id="date-range" value="This Month">
            </div>
            <div class="form-group">
                <label for="region">Filter by Region</label>
                <select id="region">
                    <option>All Regions</option>
                    <option>North Zone</option>
                    <option>West Zone</option>
                </select>
            </div>
            <button class="btn">[search] Generate Report</button>
        </div>

        <div class="section report-output">
            <div class="report-header">
                <h2>Daily Kilometers Summary (This Month)</h2>
                <div class="actions">
                    <button class="btn">Download as PDF</button>
                    <button class="btn">Download as CSV</button>
                </div>
            </div>
            <div class="report-content">
                <div class="chart-placeholder">
                    <span>CHART VISUALIZATION AREA</span>
                </div>
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Employee</th>
                            <th>Vehicle</th>
                            <th>Total Distance (km)</th>
                            <th>Number of Trips</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Peter Jones</td>
                            <td>MH-12-AB-1234</td>
                            <td>1,250</td>
                            <td>45</td>
                        </tr>
                        <tr>
                            <td>Susan Williams</td>
                            <td>GJ-05-CD-5678</td>
                            <td>980</td>
                            <td>38</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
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
.wireframe-container {
    width: 100%;
    max-width: 1200px;
    margin: auto;
}
.header h1 {
    font-size: 24px; margin: 0 0 20px 0; border-bottom: 1px solid #CCCCCC; padding-bottom: 15px;
}
h2 { font-size: 18px; margin: 0; }
.section {
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 20px;
    margin-bottom: 20px;
}
.btn {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
}

/* --- Component Styles --- */
.filters { display: flex; gap: 20px; align-items: flex-end; }
.form-group { display: flex; flex-direction: column; }
.form-group label { margin-bottom: 5px; font-weight: bold; }
.form-group input, .form-group select { padding: 8px; border: 1px solid #CCCCCC; }
.report-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
}
.report-header .actions { display: flex; gap: 10px; }
.chart-placeholder {
    height: 250px;
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    color: #999;
    margin-bottom: 20px;
}
.data-table {
    width: 100%;
    border-collapse: collapse;
}
.data-table th, .data-table td {
    border: 1px solid #CCCCCC;
    padding: 10px;
    text-align: left;
}
.data-table th { background-color: #E0E0E0; }
```

---

### **Module: Expense Management**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Expense Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>Expense Management</h1>
        </header>

        <div class="section filters">
            <div class="form-group">
                <label for="date-range">Period</label>
                <input type="text" id="date-range" value="August 2025">
            </div>
            <div class="form-group">
                <label for="employee">Employee</label>
                <input type="text" id="employee" placeholder="Search employee...">
            </div>
            <div class="form-group">
                <label for="status">Status</label>
                <select id="status">
                    <option>All</option>
                    <option>Pending Approval</option>
                    <option>Approved</option>
                    <option>Rejected</option>
                </select>
            </div>
            <button class="btn">[search] Filter</button>
        </div>

        <div class="section">
            <h2>Expense Claims</h2>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Employee</th>
                        <th>Period</th>
                        <th>Distance (GPS)</th>
                        <th>Calculated Amount (INR)</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Peter Jones</td>
                        <td>August 2025</td>
                        <td>1,250 km</td>
                        <td>₹ 10,000</td>
                        <td>Pending Approval</td>
                        <td><a href="#">View Details</a> | <a href="#">Approve</a></td>
                    </tr>
                    <tr>
                        <td>Susan Williams</td>
                        <td>August 2025</td>
                        <td>980 km</td>
                        <td>₹ 7,840</td>
                        <td>Approved</td>
                        <td><a href="#">View Details</a></td>
                    </tr>
                     <tr>
                        <td>Raj Patel</td>
                        <td>August 2025</td>
                        <td>1,100 km</td>
                        <td>₹ 8,800</td>
                        <td>Pending Approval</td>
                        <td><a href="#">View Details</a> | <a href="#">Approve</a></td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Expense Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
}
.wireframe-container {
    width: 100%;
    max-width: 1200px;
    margin: auto;
}
.header h1 {
    font-size: 24px; margin: 0 0 20px 0; border-bottom: 1px solid #CCCCCC; padding-bottom: 15px;
}
h2 { font-size: 18px; margin-top: 0; }
.section {
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 20px;
    margin-bottom: 20px;
}
.btn {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
}
a { color: #333; }

/* --- Component Styles --- */
.filters { display: flex; gap: 20px; align-items: flex-end; }
.form-group { display: flex; flex-direction: column; }
.form-group label { margin-bottom: 5px; font-weight: bold; }
.form-group input, .form-group select { padding: 8px; border: 1px solid #CCCCCC; }
.data-table {
    width: 100%;
    border-collapse: collapse;
}
.data-table th, .data-table td {
    border: 1px solid #CCCCCC;
    padding: 10px;
    text-align: left;
}
.data-table th { background-color: #E0E0E0; }
```

---

### **Module: Trip Details with Image Audit**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Trip Details with Image Audit</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>Trip Details: 2025-08-29 09:05 AM</h1>
            <a href="#">&lt; Back to Route History</a>
        </header>

        <div class="section trip-summary">
            <div><strong>Vehicle:</strong> MH-12-AB-1234</div>
            <div><strong>Driver:</strong> Peter Jones</div>
            <div><strong>Distance:</strong> 55 km</div>
            <div><strong>Duration:</strong> 1h 25m</div>
        </div>

        <div class="section">
            <h2>Route Map</h2>
            <div class="map-placeholder">
                <span>TRIP ROUTE ON MAP</span>
            </div>
        </div>

        <div class="section">
            <h2>Image Uploads & Audit Trail</h2>
            <div class="image-gallery">
                <div class="image-card">
                    <div class="image-placeholder"></div>
                    <div class="image-meta">
                        <strong>Before Trip Photo</strong><br>
                        Timestamp: 2025-08-29 09:03 AM<br>
                        GPS: 18.5204° N, 73.8567° E
                    </div>
                </div>
                <div class="image-card">
                    <div class="image-placeholder"></div>
                    <div class="image-meta">
                        <strong>After Trip Photo</strong><br>
                        Timestamp: 2025-08-29 10:32 AM<br>
                        GPS: 19.0760° N, 72.8777° E
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Trip Details with Image Audit */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
}
.wireframe-container {
    width: 100%;
    max-width: 1000px;
    margin: auto;
}
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
h1, h2 { margin: 0; }
h1 { font-size: 24px; }
h2 { font-size: 18px; margin-bottom: 15px;}
.section {
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 20px;
    margin-bottom: 20px;
}
a { color: #333; }

/* --- Component Styles --- */
.trip-summary {
    display: flex;
    justify-content: space-around;
    padding: 15px;
    font-size: 14px;
}
.map-placeholder {
    height: 300px;
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px; color: #999;
}
.image-gallery {
    display: flex;
    gap: 20px;
}
.image-card {
    width: 250px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
}
.image-placeholder {
    background-color: #E0E0E0;
    border-bottom: 1px solid #CCCCCC;
    height: 150px;
    position: relative;
}
.image-placeholder::before, .image-placeholder::after {
    content: ''; position: absolute; top: 0; left: 50%; width: 1px; height: 100%; background-color: #999;
}
.image-placeholder::before { transform: rotate(45deg); }
.image-placeholder::after { transform: rotate(-45deg); }
.image-meta {
    padding: 10px;
    font-size: 12px;
    line-height: 1.5;
}
```

---

### **Module: Bulk Employee-Vehicle Mapping**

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
    <div class="wireframe-container">
        <header class="header">
            <h1>Bulk Employee-Vehicle Mapping</h1>
        </header>

        <div class="section">
            <h2>Upload New Mappings</h2>
            <p>To bulk assign or reassign vehicles to employees, download the template, fill in the details, and upload the file.</p>
            <div class="upload-actions">
                <button class="btn">Download Template (.csv)</button>
                <div class="upload-box">
                    <label for="file-upload">Upload Completed File</label>
                    <input type="file" id="file-upload" />
                </div>
            </div>
        </div>

        <div class="section">
            <h2>Upload History</h2>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Timestamp</th>
                        <th>File Name</th>
                        <th>Uploaded By</th>
                        <th>Status</th>
                        <th>Records Processed</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>2025-08-29 10:00 AM</td>
                        <td>mappings_q3_2025.csv</td>
                        <td>John Doe</td>
                        <td>Success</td>
                        <td>250 / 250</td>
                        <td><a href="#">Rollback</a> | <a href="#">Download Log</a></td>
                    </tr>
                    <tr>
                        <td>2025-08-20 03:15 PM</td>
                        <td>new_hires_aug.csv</td>
                        <td>John Doe</td>
                        <td>Partial Failure</td>
                        <td>18 / 20</td>
                        <td><a href="#">Rollback</a> | <a href="#">Download Log</a></td>
                    </tr>
                </tbody>
            </table>
        </div>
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
.wireframe-container {
    width: 100%;
    max-width: 1000px;
    margin: auto;
}
.header h1 {
    font-size: 24px; margin: 0 0 20px 0; border-bottom: 1px solid #CCCCCC; padding-bottom: 15px;
}
h2 { font-size: 18px; margin-top: 0; }
.section {
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 20px;
    margin-bottom: 20px;
}
.btn {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
}
a { color: #333; }

/* --- Component Styles --- */
.upload-actions { display: flex; align-items: center; gap: 20px; margin-top: 20px; }
.upload-box {
    border: 1px solid #CCCCCC;
    padding: 10px 15px;
    background-color: #FFFFFF;
}
.data-table {
    width: 100%;
    border-collapse: collapse;
}
.data-table th, .data-table td {
    border: 1px solid #CCCCCC;
    padding: 10px;
    text-align: left;
}
.data-table th { background-color: #E0E0E0; }
```

---

### **Module: Dynamic Form Builder**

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
    <div class="wireframe-container full-height">
        <header class="header">
            <h1>Dynamic Form Builder</h1>
            <div class="actions">
                <button class="btn">Save Form</button>
            </div>
        </header>
        <div class="main-layout">
            <aside class="sidebar">
                <h3>Form Components</h3>
                <div class="component-list">
                    <div class="component-item">[+] Text Input</div>
                    <div class="component-item">[+] Text Area</div>
                    <div class="component-item">[+] Checkbox</div>
                    <div class="component-item">[+] Dropdown Menu</div>
                    <div class="component-item">[+] Image Upload</div>
                    <div class="component-item">[+] Date Picker</div>
                </div>
            </aside>
            <main class="main-content">
                <h2>Form: Vehicle Safety Checklist</h2>
                <div class="form-canvas">
                    <div class="form-field">
                        <label>Tire Pressure Check</label>
                        <select disabled><option>OK</option><option>Needs Attention</option></select>
                    </div>
                    <div class="form-field active">
                        <label>Odometer Reading</label>
                        <input type="text" placeholder="Enter reading in km" disabled>
                    </div>
                    <div class="form-field">
                        <label>Upload Vehicle Photo</label>
                        <div class="image-upload-placeholder">[camera] Upload</div>
                    </div>
                </div>
            </main>
            <aside class="properties-panel">
                <h3>Field Properties</h3>
                <div class="form-group">
                    <label for="field-label">Label</label>
                    <input type="text" id="field-label" value="Odometer Reading">
                </div>
                <div class="form-group">
                    <label for="placeholder">Placeholder Text</label>
                    <input type="text" id="placeholder" value="Enter reading in km">
                </div>
                <div class="checkbox-group">
                    <input type="checkbox" id="is-required" checked>
                    <label for="is-required">Required Field</label>
                </div>
                <button class="btn delete-btn">Delete Field</button>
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
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333; margin: 0; padding: 0; }
.wireframe-container.full-height { display: flex; flex-direction: column; height: 100vh; max-width: none; border: none; }
.header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #CCCCCC; padding: 15px 20px; background-color: #F5F5F5; }
h1, h2, h3 { margin: 0; }
h1 { font-size: 20px; }
h2 { font-size: 18px; margin-bottom: 20px; }
h3 { font-size: 16px; margin-bottom: 15px; }
.main-layout { display: flex; flex-grow: 1; overflow: hidden; }
.btn { background-color: #666666; color: #FFFFFF; border: none; padding: 10px 15px; cursor: pointer; }
.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.form-group input[type="text"] { width: 100%; padding: 8px; border: 1px solid #CCCCCC; box-sizing: border-box; }
.checkbox-group { display: flex; align-items: center; gap: 5px; }
.checkbox-group label { font-weight: normal; }

/* --- Layout Styles --- */
.sidebar, .properties-panel { width: 250px; flex-shrink: 0; padding: 20px; background-color: #F5F5F5; }
.sidebar { border-right: 1px solid #CCCCCC; }
.properties-panel { border-left: 1px solid #CCCCCC; }
.main-content { flex-grow: 1; padding: 20px; }

/* --- Component Styles --- */
.component-item { padding: 10px; border: 1px solid #CCCCCC; background: #FFFFFF; margin-bottom: 10px; cursor: move; }
.form-canvas { border: 1px solid #CCCCCC; padding: 20px; background-color: #FFFFFF; min-height: 400px; }
.form-field { padding: 15px; border: 1px solid #CCCCCC; margin-bottom: 15px; background: #F5F5F5; }
.form-field.active { border: 2px solid #333; }
.form-field label { font-weight: bold; display: block; margin-bottom: 8px; }
.form-field input, .form-field select { width: 100%; padding: 8px; border: 1px solid #CCCCCC; box-sizing: border-box; }
.image-upload-placeholder { padding: 20px; border: 1px solid #CCCCCC; text-align: center; color: #666; background-color: #E0E0E0; }
.delete-btn { background-color: #999; margin-top: 20px; }
```

---

### **Module: Vehicle & Asset Model Management**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Vehicle & Asset Model Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>Vehicle & Asset Models</h1>
            <button class="btn">Add New Model</button>
        </header>

        <div class="section">
            <h2>Existing Models</h2>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Model Name</th>
                        <th>Category</th>
                        <th>Validation Rules</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>4-Wheeler Car</td>
                        <td>Vehicle</td>
                        <td>Requires GPS Device ID, License Plate</td>
                        <td><a href="#">Edit</a> | <a href="#">Delete</a></td>
                    </tr>
                    <tr>
                        <td>2-Wheeler Motorcycle</td>
                        <td>Vehicle</td>
                        <td>Requires GPS Device ID, License Plate</td>
                        <td><a href="#">Edit</a> | <a href="#">Delete</a></td>
                    </tr>
                    <tr>
                        <td>Field Equipment</td>
                        <td>Asset</td>
                        <td>Requires Asset Tag</td>
                        <td><a href="#">Edit</a> | <a href="#">Delete</a></td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Vehicle & Asset Model Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
}
.wireframe-container {
    width: 100%;
    max-width: 1000px;
    margin: auto;
}
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
h1 { font-size: 24px; margin: 0; }
h2 { font-size: 18px; margin-top: 0; }
.section {
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 20px;
    margin-bottom: 20px;
}
.btn {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
}
a { color: #333; }

/* --- Table Styles --- */
.data-table {
    width: 100%;
    border-collapse: collapse;
}
.data-table th, .data-table td {
    border: 1px solid #CCCCCC;
    padding: 10px;
    text-align: left;
}
.data-table th {
    background-color: #E0E0E0;
    font-weight: bold;
}
```