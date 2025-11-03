### Identified Modules:
- Login Page
- User Profile Page
- Admin User Management
- Main Dashboard
- Live Fleet View
- Route History View
- Geo-Fence Management
- Report Generation Page
- Alerts Log
- SOS Management
- Safety Check Reports
- Training Management
- Incident Management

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
        <h2>Login</h2>
        <div class="form-group">
            <label for="username">Username / Email</label>
            <input type="text" id="username" name="username">
        </div>
        <div class="form-group">
            <label for="password">Password</label>
            <input type="password" id="password" name="password">
        </div>
        <button class="btn">Login</button>
        <a href="#" class="link">Forgot Password?</a>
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
.container {
    width: 100%;
    max-width: 1200px;
    margin: auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.btn {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    font-size: 16px;
    cursor: pointer;
    text-align: center;
    text-decoration: none;
    display: inline-block;
}
.link {
    color: #333;
    text-decoration: underline;
}
.link:hover {
    text-decoration: none;
}
input[type="text"], input[type="password"], input[type="date"], select {
    width: 100%;
    padding: 8px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    box-sizing: border-box;
}
.form-group {
    margin-bottom: 15px;
}
.form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
}
h1, h2, h3 {
    margin-top: 0;
}
/* --- Module-Specific Styles --- */
.login-container {
    width: 100%;
    max-width: 400px;
    padding: 30px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
    text-align: center;
}
.login-container h1 {
    font-size: 24px;
    margin-bottom: 10px;
}
.login-container h2 {
    font-size: 20px;
    font-weight: normal;
    margin-bottom: 20px;
}
.login-container .form-group {
    text-align: left;
}
.login-container .btn {
    width: 100%;
    margin-top: 10px;
    margin-bottom: 15px;
}
```

---

### **Module: User Profile Page**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - User Profile Page</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>User Profile</h1>
            <button class="btn">Edit Profile</button>
        </div>

        <div class="profile-section">
            <div class="image-placeholder profile-avatar"></div>
            <div class="profile-summary">
                <h2>John Doe</h2>
                <p><strong>Role:</strong> Fleet Manager</p>
            </div>
        </div>

        <div class="details-section">
            <h3>Personal Details</h3>
            <div class="detail-item">
                <span class="detail-label">Full Name:</span>
                <span class="detail-value">John Doe</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Email Address:</span>
                <span class="detail-value">john.doe@magrabi.com</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Phone Number:</span>
                <span class="detail-value">+971 50 123 4567</span>
            </div>
        </div>

        <div class="details-section">
            <h3>System Settings</h3>
            <div class="detail-item">
                <span class="detail-label">Assigned Vehicle:</span>
                <span class="detail-value">DXB-12345</span>
            </div>
             <div class="detail-item">
                <span class="detail-label">Access Level:</span>
                <span class="detail-value">Manager</span>
            </div>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: User Profile Page */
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
    max-width: 800px;
    margin: auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.btn {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    font-size: 16px;
    cursor: pointer;
}
.image-placeholder {
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
}
.image-placeholder::before, .image-placeholder::after {
    content: '';
    position: absolute;
    width: 1px;
    background-color: #999;
    top: 0;
    bottom: 0;
    left: 50%;
}
.image-placeholder::before {
    transform: rotate(45deg);
}
.image-placeholder::after {
    transform: rotate(-45deg);
}
h1, h2, h3 {
    margin-top: 0;
}
/* --- Module-Specific Styles --- */
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.profile-section {
    display: flex;
    align-items: center;
    margin-bottom: 30px;
}
.profile-avatar {
    width: 120px;
    height: 120px;
    min-width: 120px;
    margin-right: 20px;
}
.profile-summary h2 {
    margin-bottom: 5px;
}
.profile-summary p {
    margin: 0;
}
.details-section {
    margin-bottom: 30px;
}
.details-section h3 {
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 10px;
    margin-bottom: 15px;
}
.detail-item {
    margin-bottom: 10px;
    font-size: 16px;
}
.detail-label {
    font-weight: bold;
    width: 150px;
    display: inline-block;
}
```

---

### **Module: Admin User Management**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin User Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>User Management</h1>
            <button class="btn">Add New User</button>
        </div>
        <div class="filters">
            <input type="text" placeholder="Search by name or email...">
            <select>
                <option>Filter by Role</option>
                <option>Admin</option>
                <option>Manager</option>
                <option>Driver</option>
            </select>
        </div>
        <div class="table-container">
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
                        <td>John Doe</td>
                        <td>john.doe@example.com</td>
                        <td>Manager</td>
                        <td>Active</td>
                        <td><a href="#" class="link">Edit</a> | <a href="#" class="link">Delete</a></td>
                    </tr>
                    <tr>
                        <td>Jane Smith</td>
                        <td>jane.smith@example.com</td>
                        <td>Driver</td>
                        <td>Active</td>
                        <td><a href="#" class="link">Edit</a> | <a href="#" class="link">Delete</a></td>
                    </tr>
                    <tr>
                        <td>Peter Jones</td>
                        <td>peter.jones@example.com</td>
                        <td>Admin</td>
                        <td>Inactive</td>
                        <td><a href="#" class="link">Edit</a> | <a href="#" class="link">Delete</a></td>
                    </tr>
                </tbody>
            </table>
        </div>
        <div class="pagination">
            <span>&lt; Previous</span>
            <span>1</span>
            <span>2</span>
            <span>3</span>
            <span>Next &gt;</span>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Admin User Management */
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
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.btn {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    font-size: 16px;
    cursor: pointer;
}
.link {
    color: #333;
    text-decoration: underline;
}
.link:hover {
    text-decoration: none;
}
input[type="text"], select {
    padding: 8px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
}
h1 { margin-top: 0; }
/* --- Module-Specific Styles --- */
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.filters {
    display: flex;
    gap: 15px;
    margin-bottom: 20px;
}
.filters input[type="text"] {
    flex-grow: 1;
}
.table-container {
    width: 100%;
    overflow-x: auto;
}
table {
    width: 100%;
    border-collapse: collapse;
}
th, td {
    border: 1px solid #CCCCCC;
    padding: 10px;
    text-align: left;
}
th {
    background-color: #E0E0E0;
    font-weight: bold;
}
.pagination {
    margin-top: 20px;
    text-align: center;
}
.pagination span {
    padding: 5px 10px;
    border: 1px solid #CCCCCC;
    margin: 0 5px;
    cursor: pointer;
}
```

---

### **Module: Main Dashboard**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Main Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Dashboard</h1>
        <div class="dashboard-grid">
            <div class="widget">
                <h3>Fleet Status</h3>
                <p><strong>Total Vehicles:</strong> 25</p>
                <p><strong>Online:</strong> 18</p>
                <p><strong>Offline:</strong> 7</p>
                <p><strong>Moving:</strong> 12</p>
            </div>
            <div class="widget">
                <h3>Today's Alerts</h3>
                <p><strong>Over Speeding:</strong> 5</p>
                <p><strong>Night Travel:</strong> 2</p>
                <p><strong>Geo-Fence Exit:</strong> 1</p>
                <a href="#" class="link">View All Alerts</a>
            </div>
            <div class="widget">
                <h3>Usage Snapshot</h3>
                <p><strong>Total Distance Today:</strong> 1,250 km</p>
                <p><strong>Total Drive Time:</strong> 45 hours</p>
                <p><strong>Average Run Rate:</strong> 150 km/day</p>
            </div>
            <div class="widget large-widget">
                <h3>Live Fleet Overview</h3>
                <div class="image-placeholder map-placeholder"></div>
            </div>
            <div class="widget">
                <h3>Recent Incidents</h3>
                <ul>
                    <li>Incident #1023 - Vehicle A</li>
                    <li>Incident #1022 - Vehicle C</li>
                </ul>
                 <a href="#" class="link">View Incident Log</a>
            </div>
             <div class="widget">
                <h3>Safety Checks</h3>
                <p><strong>Pending Review:</strong> 3</p>
                <p><strong>Passed Today:</strong> 15</p>
                <p><strong>Failed Today:</strong> 1</p>
            </div>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Main Dashboard */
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
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.link {
    color: #333;
    text-decoration: underline;
}
.link:hover {
    text-decoration: none;
}
.image-placeholder {
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
}
.image-placeholder::before, .image-placeholder::after {
    content: '';
    position: absolute;
    width: 1px;
    background-color: #999;
    top: 0;
    bottom: 0;
    left: 50%;
}
.image-placeholder::before {
    transform: rotate(45deg);
}
.image-placeholder::after {
    transform: rotate(-45deg);
}
h1, h3 { margin-top: 0; }
/* --- Module-Specific Styles --- */
.dashboard-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}
.widget {
    border: 1px solid #CCCCCC;
    padding: 15px;
    background-color: #FFFFFF;
}
.widget h3 {
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 10px;
    margin-bottom: 15px;
}
.widget p {
    margin: 0 0 10px 0;
}
.widget ul {
    margin: 0;
    padding-left: 20px;
}
.large-widget {
    grid-column: span 2;
}
.map-placeholder {
    width: 100%;
    height: 250px;
}
```

---

### **Module: Live Fleet View**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Live Fleet View</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="page-container">
        <div class="sidebar">
            <h2>Vehicle List</h2>
            <input type="text" placeholder="Search vehicles...">
            <ul class="vehicle-list">
                <li class="active">
                    <strong>DXB-12345</strong>
                    <span>Moving (65 km/h)</span>
                </li>
                <li>
                    <strong>AUH-54321</strong>
                    <span>Parked (Since 10:15 AM)</span>
                </li>
                <li>
                    <strong>SHJ-98765</strong>
                    <span>Offline (Since Yesterday)</span>
                </li>
                 <li>
                    <strong>DXB-11223</strong>
                    <span>Idling (15 mins)</span>
                </li>
            </ul>
        </div>
        <div class="main-content">
            <div class="image-placeholder map-view"></div>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Live Fleet View */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 0;
}
.image-placeholder {
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
}
.image-placeholder::before, .image-placeholder::after {
    content: '';
    position: absolute;
    width: 1px;
    background-color: #999;
    top: 0;
    bottom: 0;
    left: 50%;
}
.image-placeholder::before {
    transform: rotate(45deg);
}
.image-placeholder::after {
    transform: rotate(-45deg);
}
input[type="text"] {
    width: 100%;
    padding: 8px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    box-sizing: border-box;
}
h2 { margin-top: 0; }
/* --- Module-Specific Styles --- */
.page-container {
    display: flex;
    height: 100vh;
}
.sidebar {
    width: 300px;
    flex-shrink: 0;
    background-color: #F5F5F5;
    border-right: 1px solid #CCCCCC;
    padding: 20px;
    overflow-y: auto;
}
.sidebar h2 {
    margin-bottom: 15px;
}
.sidebar input {
    margin-bottom: 15px;
}
.vehicle-list {
    list-style-type: none;
    padding: 0;
    margin: 0;
}
.vehicle-list li {
    padding: 15px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    margin-bottom: 10px;
    cursor: pointer;
}
.vehicle-list li.active {
    border-left: 3px solid #666666;
}
.vehicle-list li strong {
    display: block;
    margin-bottom: 5px;
}
.vehicle-list li span {
    font-size: 14px;
}
.main-content {
    flex-grow: 1;
    padding: 0;
}
.map-view {
    width: 100%;
    height: 100%;
    border: none;
}
```

---

### **Module: Route History View**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Route History View</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Route History</h1>
        <div class="controls-bar">
            <div class="form-group">
                <label>Vehicle</label>
                <select>
                    <option>DXB-12345</option>
                    <option>AUH-54321</option>
                </select>
            </div>
            <div class="form-group">
                <label for="start-date">Start Date & Time</label>
                <input type="date" id="start-date">
            </div>
            <div class="form-group">
                <label for="end-date">End Date & Time</label>
                <input type="date" id="end-date">
            </div>
            <button class="btn">Show Route</button>
        </div>
        <div class="content-area">
            <div class="image-placeholder map-placeholder"></div>
            <div class="summary-panel">
                <h3>Trip Summary</h3>
                <p><strong>Total Distance:</strong> 128 km</p>
                <p><strong>Total Duration:</strong> 2h 15m</p>
                <p><strong>Number of Stops:</strong> 3</p>
                <p><strong>Max Speed:</strong> 85 km/h</p>
            </div>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Route History View */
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
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.btn {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    font-size: 16px;
    cursor: pointer;
}
.image-placeholder {
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    position: relative;
}
.image-placeholder::before, .image-placeholder::after {
    content: '';
    position: absolute;
    width: 1px;
    background-color: #999;
    top: 0;
    bottom: 0;
    left: 50%;
}
.image-placeholder::before {
    transform: rotate(45deg);
}
.image-placeholder::after {
    transform: rotate(-45deg);
}
input[type="date"], select {
    padding: 8px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
}
.form-group {
    margin-bottom: 15px;
}
.form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
}
h1, h3 { margin-top: 0; }
/* --- Module-Specific Styles --- */
.controls-bar {
    display: flex;
    align-items: flex-end;
    gap: 20px;
    padding: 15px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    margin-bottom: 20px;
}
.controls-bar .form-group {
    margin-bottom: 0;
}
.content-area {
    display: flex;
    gap: 20px;
}
.map-placeholder {
    flex-grow: 1;
    height: 500px;
}
.summary-panel {
    width: 300px;
    flex-shrink: 0;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    padding: 15px;
}
.summary-panel h3 {
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 10px;
    margin-bottom: 15px;
}
.summary-panel p {
    margin: 0 0 10px 0;
}
```

---

### **Module: Geo-Fence Management**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Geo-Fence Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="page-container">
        <div class="sidebar">
            <div class="header">
                <h2>Geo-Fences</h2>
                <button class="btn">Create New</button>
            </div>
            <ul class="fence-list">
                <li class="active">
                    <strong>Main Warehouse Zone</strong>
                    <span>Active</span>
                </li>
                <li>
                    <strong>Restricted Area A</strong>
                    <span>Active</span>
                </li>
                <li>
                    <strong>Client Site - Downtown</strong>
                    <span>Inactive</span>
                </li>
            </ul>
        </div>
        <div class="main-content">
            <div class="map-controls">
                <span>[Draw Polygon]</span>
                <span>[Draw Circle]</span>
                <span>[Edit Shape]</span>
                <span>[Delete Shape]</span>
            </div>
            <div class="image-placeholder map-view"></div>
            <div class="details-panel">
                <h3>Fence Details: Main Warehouse Zone</h3>
                <div class="form-group">
                    <label>Fence Name</label>
                    <input type="text" value="Main Warehouse Zone">
                </div>
                 <div class="form-group">
                    <label>Alert on</label>
                    <select>
                        <option>Entry and Exit</option>
                        <option>Entry Only</option>
                        <option>Exit Only</option>
                    </select>
                </div>
                <button class="btn">Save Changes</button>
            </div>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Geo-Fence Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 0;
    height: 100vh;
}
.btn {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    font-size: 16px;
    cursor: pointer;
}
.image-placeholder {
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    position: relative;
}
.image-placeholder::before, .image-placeholder::after {
    content: '';
    position: absolute;
    width: 1px;
    background-color: #999;
    top: 0;
    bottom: 0;
    left: 50%;
}
.image-placeholder::before {
    transform: rotate(45deg);
}
.image-placeholder::after {
    transform: rotate(-45deg);
}
input[type="text"], select {
    width: 100%;
    padding: 8px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    box-sizing: border-box;
}
.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
h2, h3 { margin-top: 0; }
/* --- Module-Specific Styles --- */
.page-container {
    display: flex;
    height: 100%;
}
.sidebar {
    width: 350px;
    flex-shrink: 0;
    background-color: #F5F5F5;
    border-right: 1px solid #CCCCCC;
    padding: 20px;
    display: flex;
    flex-direction: column;
}
.sidebar .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
}
.fence-list {
    list-style-type: none;
    padding: 0;
    margin: 0;
}
.fence-list li {
    padding: 15px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    margin-bottom: 10px;
    cursor: pointer;
}
.fence-list li.active {
    border-left: 3px solid #666666;
}
.fence-list li strong { display: block; margin-bottom: 5px; }
.fence-list li span { font-size: 14px; }
.main-content {
    flex-grow: 1;
    display: flex;
    flex-direction: column;
}
.map-controls {
    padding: 10px;
    background-color: #F5F5F5;
    border-bottom: 1px solid #CCCCCC;
    text-align: center;
}
.map-controls span {
    margin: 0 10px;
    cursor: pointer;
    font-weight: bold;
}
.map-view {
    flex-grow: 1;
    border: none;
}
.details-panel {
    padding: 20px;
    background-color: #F5F5F5;
    border-top: 1px solid #CCCCCC;
}
```

---

### **Module: Report Generation Page**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Report Generation Page</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Reports</h1>
        <div class="filters-container">
            <h3>Report Filters</h3>
            <div class="filter-grid">
                <div class="form-group">
                    <label>Report Type</label>
                    <select>
                        <option>Overall Kilometers Report</option>
                        <option>Vehicle & Employee Report</option>
                        <option>KMS Data per Vehicle/Cluster</option>
                        <option>Drive Count Report</option>
                        <option>Zoning Analytics</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Date Range</label>
                    <select><option>Last 30 Days</option></select>
                </div>
                <div class="form-group">
                    <label>Vehicle/Cluster</label>
                    <select><option>All Vehicles</option></select>
                </div>
                <div class="form-group button-group">
                    <button class="btn">Generate Report</button>
                </div>
            </div>
        </div>
        <div class="results-container">
            <div class="header">
                <h3>Results: Overall Kilometers Report</h3>
                <button class="btn">Export [csv]</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Vehicle ID</th>
                        <th>Driver</th>
                        <th>Start Date</th>
                        <th>End Date</th>
                        <th>Total Kilometers</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>DXB-12345</td>
                        <td>Jane Smith</td>
                        <td>2024-01-01</td>
                        <td>2024-01-31</td>
                        <td>2,450 km</td>
                    </tr>
                    <tr>
                        <td>AUH-54321</td>
                        <td>Mike Johnson</td>
                        <td>2024-01-01</td>
                        <td>2024-01-31</td>
                        <td>1,980 km</td>
                    </tr>
                </tbody>
            </table>
            <div class="pagination">
                <span>&lt; Previous</span>
                <span>1</span>
                <span>Next &gt;</span>
            </div>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Report Generation Page */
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
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.btn {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    font-size: 16px;
    cursor: pointer;
}
select {
    padding: 8px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    width: 100%;
    box-sizing: border-box;
}
.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
h1, h3 { margin-top: 0; }
table { width: 100%; border-collapse: collapse; }
th, td { border: 1px solid #CCCCCC; padding: 10px; text-align: left; }
th { background-color: #E0E0E0; font-weight: bold; }
.pagination { margin-top: 20px; text-align: center; }
.pagination span { padding: 5px 10px; border: 1px solid #CCCCCC; margin: 0 5px; cursor: pointer; }
/* --- Module-Specific Styles --- */
.filters-container {
    border: 1px solid #CCCCCC;
    padding: 20px;
    margin-bottom: 20px;
    background-color: #FFFFFF;
}
.filter-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    align-items: flex-end;
}
.button-group {
    margin-bottom: 0;
}
.results-container .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
}
```

---

### **Module: Alerts Log**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Alerts Log</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Safety & Alerts Log</h1>
        <div class="filters">
            <input type="date" id="start-date">
            <input type="date" id="end-date">
            <select>
                <option>All Alert Types</option>
                <option>Over Speeding (>80 km/h)</option>
                <option>High-Speed (>85 km/h)</option>
                <option>Night Travel (After 8 PM)</option>
                <option>Long-Distance (>300 km/day)</option>
                <option>Restricted Hours (10 PM–5 AM)</option>
            </select>
            <input type="text" placeholder="Search by Vehicle ID...">
            <button class="btn">Filter</button>
        </div>
        <table>
            <thead>
                <tr>
                    <th>Timestamp</th>
                    <th>Vehicle</th>
                    <th>Alert Type</th>
                    <th>Details</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>2024-01-31 09:15:22</td>
                    <td>DXB-12345</td>
                    <td>High-Speed (>85 km/h)</td>
                    <td>Speed detected: 92 km/h</td>
                    <td>Acknowledged</td>
                </tr>
                <tr>
                    <td>2024-01-30 20:30:05</td>
                    <td>AUH-54321</td>
                    <td>Night Travel (After 8 PM)</td>
                    <td>Vehicle in use at 8:30 PM</td>
                    <td>New</td>
                </tr>
            </tbody>
        </table>
        <div class="pagination">
            <span>&lt; Previous</span>
            <span>1</span>
            <span>Next &gt;</span>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Alerts Log */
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
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.btn {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    font-size: 16px;
    cursor: pointer;
}
input[type="text"], input[type="date"], select {
    padding: 8px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
}
h1 { margin-top: 0; }
table { width: 100%; border-collapse: collapse; }
th, td { border: 1px solid #CCCCCC; padding: 10px; text-align: left; }
th { background-color: #E0E0E0; font-weight: bold; }
.pagination { margin-top: 20px; text-align: center; }
.pagination span { padding: 5px 10px; border: 1px solid #CCCCCC; margin: 0 5px; cursor: pointer; }
/* --- Module-Specific Styles --- */
.filters {
    display: flex;
    gap: 15px;
    margin-bottom: 20px;
    background-color: #FFFFFF;
    border: 1px solid #CCCCCC;
    padding: 15px;
    align-items: center;
}
.filters input[type="text"] {
    flex-grow: 1;
}
```

---

### **Module: SOS Management**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - SOS Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>SOS Alerts Management</h1>
        <div class="sos-content">
            <div class="sos-list">
                <div class="sos-item active">
                    <h3>[ACTIVE] DXB-12345</h3>
                    <p><strong>Driver:</strong> Jane Smith</p>
                    <p><strong>Time:</strong> 2024-01-31 11:05:10 AM</p>
                    <p><strong>Status:</strong> New, Unacknowledged</p>
                </div>
                <div class="sos-item">
                    <h3>[Resolved] AUH-54321</h3>
                    <p><strong>Driver:</strong> Mike Johnson</p>
                    <p><strong>Time:</strong> 2024-01-30 02:45:30 PM</p>
                    <p><strong>Status:</strong> Acknowledged by J.Doe</p>
                </div>
            </div>
            <div class="sos-details">
                <h2>Alert Details: DXB-12345</h2>
                <div class="image-placeholder map-placeholder"></div>
                <p><strong>Location:</strong> Sheikh Zayed Road, near Interchange 2</p>
                <div class="actions">
                    <button class="btn">Acknowledge Alert</button>
                    <button class="btn">Contact Driver</button>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: SOS Management */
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
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.btn {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    font-size: 16px;
    cursor: pointer;
}
.image-placeholder {
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    position: relative;
}
.image-placeholder::before, .image-placeholder::after {
    content: '';
    position: absolute;
    width: 1px;
    background-color: #999;
    top: 0;
    bottom: 0;
    left: 50%;
}
.image-placeholder::before {
    transform: rotate(45deg);
}
.image-placeholder::after {
    transform: rotate(-45deg);
}
h1, h2, h3 { margin-top: 0; }
/* --- Module-Specific Styles --- */
.sos-content {
    display: flex;
    gap: 20px;
    margin-top: 20px;
}
.sos-list {
    width: 400px;
    flex-shrink: 0;
}
.sos-item {
    border: 1px solid #CCCCCC;
    padding: 15px;
    margin-bottom: 10px;
    background-color: #FFFFFF;
    cursor: pointer;
}
.sos-item.active {
    border-left: 3px solid #666666;
    border-color: #333; /* Make active SOS more prominent */
}
.sos-item h3 {
    margin-bottom: 10px;
}
.sos-item p {
    margin: 5px 0;
}
.sos-details {
    flex-grow: 1;
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
}
.map-placeholder {
    width: 100%;
    height: 300px;
    margin-bottom: 15px;
}
.actions {
    margin-top: 20px;
    border-top: 1px solid #CCCCCC;
    padding-top: 20px;
    display: flex;
    gap: 10px;
}
```

---

### **Module: Safety Check Reports**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Safety Check Reports</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Vehicle Safety Check Reports</h1>
        <div class="filters">
            <input type="date">
            <select>
                <option>All Vehicles</option>
            </select>
            <select>
                <option>Status: All</option>
                <option>Status: Passed</option>
                <option>Status: Failed</option>
            </select>
            <button class="btn">Filter</button>
        </div>
        <table>
            <thead>
                <tr>
                    <th>Date/Time</th>
                    <th>Vehicle</th>
                    <th>Driver</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>2024-01-31 08:05 AM</td>
                    <td>DXB-12345</td>
                    <td>Jane Smith</td>
                    <td>Passed</td>
                    <td><a href="#" class="link">View Report</a></td>
                </tr>
                <tr>
                    <td>2024-01-31 08:02 AM</td>
                    <td>AUH-54321</td>
                    <td>Mike Johnson</td>
                    <td>Failed</td>
                    <td><a href="#" class="link">View Report</a></td>
                </tr>
            </tbody>
        </table>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Safety Check Reports */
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
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.btn {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    font-size: 16px;
    cursor: pointer;
}
.link {
    color: #333;
    text-decoration: underline;
}
.link:hover {
    text-decoration: none;
}
input[type="date"], select {
    padding: 8px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
}
h1 { margin-top: 0; }
table { width: 100%; border-collapse: collapse; }
th, td { border: 1px solid #CCCCCC; padding: 10px; text-align: left; }
th { background-color: #E0E0E0; font-weight: bold; }
/* --- Module-Specific Styles --- */
.filters {
    display: flex;
    gap: 15px;
    margin-bottom: 20px;
    background-color: #FFFFFF;
    border: 1px solid #CCCCCC;
    padding: 15px;
    align-items: center;
}
```

---

### **Module: Training Management**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Training Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Training Management</h1>
            <button class="btn">Assign New Training</button>
        </div>
        <div class="tabs">
            <span class="tab-item active">Driver Status</span>
            <span class="tab-item">Training Modules</span>
        </div>
        <div class="content">
            <div class="filters">
                <input type="text" placeholder="Search by Driver...">
                <select><option>Filter by Course</option></select>
                <select><option>Filter by Status</option></select>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Driver Name</th>
                        <th>Assigned Module</th>
                        <th>Status</th>
                        <th>Completion Date</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Jane Smith</td>
                        <td>Defensive Driving 2024</td>
                        <td>Completed</td>
                        <td>2024-01-15</td>
                    </tr>
                    <tr>
                        <td>Mike Johnson</td>
                        <td>Fleet Safety Policy</td>
                        <td>In Progress (75%)</td>
                        <td>-</td>
                    </tr>
                     <tr>
                        <td>Sam Wilson</td>
                        <td>Defensive Driving 2024</td>
                        <td>Not Started</td>
                        <td>-</td>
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
/* CSS for Wireframe: Training Management */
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
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.btn {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    font-size: 16px;
    cursor: pointer;
}
input[type="text"], select {
    padding: 8px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
}
h1 { margin-top: 0; }
table { width: 100%; border-collapse: collapse; }
th, td { border: 1px solid #CCCCCC; padding: 10px; text-align: left; }
th { background-color: #E0E0E0; font-weight: bold; }
/* --- Module-Specific Styles --- */
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
}
.tabs {
    display: flex;
    border-bottom: 1px solid #CCCCCC;
    margin-bottom: 20px;
}
.tab-item {
    padding: 10px 20px;
    cursor: pointer;
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    border-bottom: none;
}
.tab-item.active {
    background-color: #FFFFFF;
    border-bottom: 1px solid #FFFFFF;
    position: relative;
    top: 1px;
}
.content {
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
}
.filters {
    display: flex;
    gap: 15px;
    margin-bottom: 20px;
}
.filters input[type="text"] {
    flex-grow: 1;
}
```

---

### **Module: Incident Management**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Incident Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Incident Management</h1>
            <button class="btn">Log New Incident</button>
        </div>
        <div class="filters">
            <input type="date">
            <select><option>Filter by Incident Type</option></select>
            <select><option>Filter by Status (Open)</option></select>
            <input type="text" placeholder="Search by Vehicle...">
        </div>
        <table>
            <thead>
                <tr>
                    <th>Incident ID</th>
                    <th>Date</th>
                    <th>Vehicle</th>
                    <th>Driver</th>
                    <th>Incident Type</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>INC-00123</td>
                    <td>2024-01-29</td>
                    <td>DXB-12345</td>
                    <td>Jane Smith</td>
                    <td>Minor Collision</td>
                    <td>Under Review</td>
                    <td><a href="#" class="link">View Details</a></td>
                </tr>
                <tr>
                    <td>INC-00122</td>
                    <td>2024-01-25</td>
                    <td>AUH-54321</td>
                    <td>Mike Johnson</td>
                    <td>Traffic Violation</td>
                    <td>Closed</td>
                    <td><a href="#" class="link">View Details</a></td>
                </tr>
            </tbody>
        </table>
        <div class="pagination">
            <span>&lt; Previous</span>
            <span>1</span>
            <span>Next &gt;</span>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Incident Management */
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
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.btn {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    font-size: 16px;
    cursor: pointer;
}
.link {
    color: #333;
    text-decoration: underline;
}
.link:hover {
    text-decoration: none;
}
input[type="text"], input[type="date"], select {
    padding: 8px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
}
h1 { margin-top: 0; }
table { width: 100%; border-collapse: collapse; }
th, td { border: 1px solid #CCCCCC; padding: 10px; text-align: left; }
th { background-color: #E0E0E0; font-weight: bold; }
.pagination { margin-top: 20px; text-align: center; }
.pagination span { padding: 5px 10px; border: 1px solid #CCCCCC; margin: 0 5px; cursor: pointer; }
/* --- Module-Specific Styles --- */
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.filters {
    display: flex;
    gap: 15px;
    margin-bottom: 20px;
}
.filters input[type="text"] {
    flex-grow: 1;
}
```