### Identified Modules:
- Admin Dashboard
- Employee Management
- Company Management (List View)
- Company Management (Edit View)
- Room Management
- Store Management
- Service Management (List View)
- Service Management (Create/Edit Form)
- Appointment Management
- Role Management
- Permission Management
- Change Password
---
### **Module: Admin Dashboard**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="main-header">
            <h1>Admin Dashboard</h1>
            <div class="user-profile">
                <span>[Lang]</span>
                <span>Welcome, [Name]! Here's what's happening with your business.</span>
                <span>[Profile Icon]</span>
            </div>
        </header>

        <section class="filters-section">
            <div class="filter-group">
                <label for="dateRange">Date Range</label>
                <input type="text" id="dateRange" value="Today">
            </div>
            <div class="filter-group">
                <label for="companyFilter">Company</label>
                <select id="companyFilter" multiple><option>All Companies</option></select>
            </div>
            <div class="filter-group">
                <label for="countryFilter">Country</label>
                <select id="countryFilter" multiple><option>All Countries</option></select>
            </div>
            <div class="filter-group">
                <label for="storeFilter">Store</label>
                <select id="storeFilter" multiple><option>All Stores</option></select>
            </div>
            <div class="filter-group">
                <label for="statusFilter">Status</label>
                <select id="statusFilter" multiple><option>All Statuses</option></select>
            </div>
            <div class="filter-actions">
                <button class="btn">Apply Filter</button>
                <button class="btn-secondary">Clear</button>
            </div>
        </section>

        <section class="kpi-grid">
            <div class="kpi-card">
                <h2>Total Appointments</h2>
                <p>1,234</p>
            </div>
            <div class="kpi-card">
                <h2>Pending</h2>
                <p>56</p>
            </div>
            <div class="kpi-card">
                <h2>Cancelled</h2>
                <p>12</p>
            </div>
            <div class="kpi-card">
                <h2>No Show</h2>
                <p>8</p>
            </div>
            <div class="kpi-card">
                <h2>Revenue</h2>
                <p>$ 15,600</p>
            </div>
            <div class="kpi-card">
                <h2>Active Stores</h2>
                <p>18/20</p>
            </div>
        </section>

        <section class="charts-grid">
            <div class="chart-container">
                <h3>Appointment over time</h3>
                <div class="image-placeholder"></div>
            </div>
            <div class="chart-container">
                <h3>Appointments by services</h3>
                <div class="image-placeholder"></div>
            </div>
        </section>

        <section class="data-table-section">
            <h2>Appointments List</h2>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Customer</th>
                        <th>Date</th>
                        <th>Service</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>A123</td>
                        <td>John Doe</td>
                        <td>2023-10-27 10:00</td>
                        <td>Eye Exam</td>
                        <td>Completed</td>
                        <td>[view]</td>
                    </tr>
                    <tr>
                        <td>A124</td>
                        <td>Jane Smith</td>
                        <td>2023-10-27 11:00</td>
                        <td>Contact Lens Fitting</td>
                        <td>Pending</td>
                        <td>[view]</td>
                    </tr>
                </tbody>
            </table>
            <div class="pagination">
                <span>&lt; Previous</span>
                <span>1</span>
                <span>2</span>
                <span>3</span>
                <span>Next &gt;</span>
            </div>
        </section>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Admin Dashboard */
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
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1, h2, h3 { margin-top: 0; }
/* --- General Component Styles --- */
.btn {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 8px 16px;
    cursor: pointer;
}
.btn-secondary {
    background-color: #f5f5f5;
    color: #333;
    border: 1px solid #666;
    padding: 8px 16px;
    cursor: pointer;
}
input, select {
    padding: 8px;
    border: 1px solid #CCCCCC;
    background-color: #FFF;
    width: 150px;
}
table {
    width: 100%;
    border-collapse: collapse;
    background-color: #FFFFFF;
}
th, td {
    border: 1px solid #CCCCCC;
    padding: 8px;
    text-align: left;
}
th {
    background-color: #E0E0E0;
    font-weight: bold;
}
.pagination {
    margin-top: 15px;
    text-align: right;
}
.pagination span {
    margin: 0 5px;
    cursor: pointer;
}
.image-placeholder {
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    width: 100%;
    height: 250px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
}
.image-placeholder::before, .image-placeholder::after {
    content: '';
    position: absolute;
    background-color: #999;
}
.image-placeholder::before {
    width: 1px;
    top: 0; bottom: 0; left: 50%;
    transform: rotate(45deg);
}
.image-placeholder::after {
    height: 1px;
    left: 0; right: 0; top: 50%;
    transform: rotate(45deg);
}
/* --- Module Specific Styles --- */
.main-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.user-profile span { margin-left: 15px; }
.filters-section {
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
    align-items: flex-end;
    margin-bottom: 20px;
    padding: 15px;
    border: 1px solid #CCCCCC;
}
.filter-group { display: flex; flex-direction: column; }
.filter-group label { margin-bottom: 5px; font-size: 14px; }
.kpi-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 20px;
    margin-bottom: 20px;
}
.kpi-card {
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
    text-align: center;
}
.kpi-card h2 { font-size: 16px; margin-bottom: 10px; }
.kpi-card p { font-size: 24px; font-weight: bold; margin: 0; }
.charts-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-bottom: 20px;
}
.chart-container {
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
}
.data-table-section {
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
}
```
---
### **Module: Employee Management**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Employee Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="main-header">
            <h1>Employee Management</h1>
            <div class="user-profile">
                <span>[Lang]</span>
                <span>Welcome, [Admin Name]</span>
                <span>[Profile Icon]</span>
            </div>
        </header>

        <section class="actions-toolbar">
            <input type="text" placeholder="Search by name...">
            <div class="bulk-actions">
                <span>2 items selected</span>
                <button class="btn">Activate</button>
                <button class="btn-secondary">Inactivate</button>
            </div>
        </section>

        <section class="data-table-section">
            <table>
                <thead>
                    <tr>
                        <th><input type="checkbox"></th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><input type="checkbox"></td>
                        <td>John Doe</td>
                        <td>john.doe@example.com</td>
                        <td>Optometrist</td>
                        <td><span class="status-active">[Active]</span></td>
                        <td>[View]</td>
                    </tr>
                    <tr>
                        <td><input type="checkbox"></td>
                        <td>Jane Smith</td>
                        <td>jane.smith@example.com</td>
                        <td>Store Manager</td>
                        <td><span class="status-inactive">[Inactive]</span></td>
                        <td>[View]</td>
                    </tr>
                    <tr>
                        <td><input type="checkbox"></td>
                        <td>Peter Jones</td>
                        <td>peter.jones@example.com</td>
                        <td>Store Team Member</td>
                        <td><span class="status-active">[Active]</span></td>
                        <td>[View]</td>
                    </tr>
                </tbody>
            </table>
            <div class="pagination">
                <span>&lt; Previous</span>
                <span>1</span>
                <span>2</span>
                <span>3</span>
                <span>Next &gt;</span>
            </div>
        </section>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Employee Management */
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
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1 { margin-top: 0; }
/* --- General Component Styles --- */
.btn {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 8px 16px;
    cursor: pointer;
}
.btn-secondary {
    background-color: #f5f5f5;
    color: #333;
    border: 1px solid #666;
    padding: 8px 16px;
    cursor: pointer;
}
input[type="text"] {
    padding: 8px;
    border: 1px solid #CCCCCC;
    background-color: #FFF;
    width: 250px;
}
table {
    width: 100%;
    border-collapse: collapse;
    background-color: #FFFFFF;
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
    margin-top: 15px;
    text-align: right;
}
.pagination span {
    margin: 0 5px;
    cursor: pointer;
}
/* --- Module Specific Styles --- */
.main-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.user-profile span { margin-left: 15px; }
.actions-toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
}
.bulk-actions {
    display: flex;
    align-items: center;
    gap: 10px;
    /* This would be hidden by default */
}
.data-table-section {
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
}
.status-active, .status-inactive {
    padding: 4px 8px;
    font-size: 12px;
    font-weight: bold;
    border: 1px solid;
}
.status-active {
    border-color: #333;
    color: #333;
}
.status-inactive {
    border-color: #999;
    color: #999;
    background-color: #f0f0f0;
}
```
---
### **Module: Company Management (List View)**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Company Management List</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="main-header">
            <h1>Company Management</h1>
            <div class="user-profile">
                <span>[Lang]</span>
                <span>Welcome, [Admin Name]</span>
                <span>[Profile Icon]</span>
            </div>
        </header>

        <section class="actions-toolbar">
            <input type="text" placeholder="Search Companies...">
        </section>

        <section class="data-table-section">
            <table>
                <thead>
                    <tr>
                        <th>Company Code</th>
                        <th>Company Name</th>
                        <th>Chain Name</th>
                        <th>Country</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>MGRB-UAE</td>
                        <td>Magrabi Retail Group</td>
                        <td>Magrabi</td>
                        <td>UAE</td>
                        <td class="action-links">[Edit] [View]</td>
                    </tr>
                    <tr>
                        <td>DRM-KSA</td>
                        <td>Doctor M KSA</td>
                        <td>Doctor M</td>
                        <td>KSA</td>
                        <td class="action-links">[Edit] [View]</td>
                    </tr>
                    <tr>
                        <td>RVL-OM</td>
                        <td>Rivoli EyeZone Oman</td>
                        <td>Rivoli</td>
                        <td>Oman</td>
                        <td class="action-links">[Edit] [View]</td>
                    </tr>
                </tbody>
            </table>
            <div class="pagination">
                <span>&lt; Previous</span>
                <span>1</span>
                <span>2</span>
                <span>Next &gt;</span>
            </div>
        </section>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Company Management List */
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
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1 { margin-top: 0; }
/* --- General Component Styles --- */
input[type="text"] {
    padding: 8px;
    border: 1px solid #CCCCCC;
    background-color: #FFF;
    width: 250px;
}
table {
    width: 100%;
    border-collapse: collapse;
    background-color: #FFFFFF;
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
    margin-top: 15px;
    text-align: right;
}
.pagination span {
    margin: 0 5px;
    cursor: pointer;
}
/* --- Module Specific Styles --- */
.main-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.user-profile span { margin-left: 15px; }
.actions-toolbar {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    margin-bottom: 20px;
}
.data-table-section {
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
}
.action-links {
    display: flex;
    gap: 10px;
}
```
---
### **Module: Company Management (Edit View)**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Edit Company</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="main-header">
            <h1>Edit Company Information</h1>
            <div class="user-profile">
                <span>[Lang]</span>
                <span>Welcome, [Admin Name]</span>
                <span>[Profile Icon]</span>
            </div>
        </header>
        <p class="breadcrumbs">Company Management > Edit Company</p>
        
        <section class="form-section">
            <h2>General Information</h2>
            <div class="info-grid">
                <div><strong>Company Code:</strong> MGRB-UAE</div>
                <div><strong>Company Name:</strong> Magrabi Retail Group</div>
                <div><strong>Chain Name:</strong> Magrabi</div>
                <div><strong>Country:</strong> UAE</div>
            </div>
        </section>

        <section class="form-section">
            <div class="toggle-header">
                <h2>Public Holidays</h2>
                <label class="switch"><input type="checkbox"><div></div></label>
            </div>
            <div class="toggle-content">
                <div class="holiday-form">
                    <input type="date" id="holidayDate">
                    <input type="text" id="holidayDesc" placeholder="Description">
                    <button class="btn">Add Holiday</button>
                </div>
                <div class="holiday-list">
                    <div class="list-item"><span>2024-12-02 - National Day</span><span>[delete]</span></div>
                    <div class="list-item"><span>2025-01-01 - New Year's Day</span><span>[delete]</span></div>
                </div>
            </div>
        </section>

        <section class="form-section">
            <div class="toggle-header">
                <h2>Special Occasion</h2>
                <label class="switch"><input type="checkbox"><div></div></label>
            </div>
            <div class="toggle-content">
                 <div class="special-occasion-form">
                    <div class="form-row">
                        <div class="form-group"><label>Reason</label><input type="text"></div>
                    </div>
                    <div class="form-row">
                        <div class="form-group"><label>Start Date</label><input type="date"></div>
                        <div class="form-group"><label>End Date</label><input type="date"></div>
                    </div>
                    <div class="form-row">
                        <div class="form-group"><label>Working Hours Start Time</label><input type="time"></div>
                        <div class="form-group"><label>Working Hours End Time</label><input type="time"></div>
                    </div>
                    <div class="form-row">
                        <div class="form-group"><label>Break Hours Start Time</label><input type="time"></div>
                        <div class="form-group"><label>Break Hours End Time</label><input type="time"></div>
                    </div>
                    <div class="form-actions">
                        <button class="btn-secondary">Clear</button>
                        <button class="btn">Add</button>
                    </div>
                </div>
                <div class="special-occasion-list">
                    <!-- List of added special occasions would appear here -->
                </div>
            </div>
        </section>
        
        <footer class="page-actions">
            <button class="btn-secondary">Cancel</button>
            <button class="btn">Save Changes</button>
        </footer>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Edit Company */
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
    max-width: 900px;
    margin: auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1, h2 { margin-top: 0; }
/* --- General Component Styles --- */
.btn { background-color: #666; color: #FFF; border: none; padding: 8px 16px; cursor: pointer; }
.btn-secondary { background-color: #f5f5f5; color: #333; border: 1px solid #666; padding: 8px 16px; cursor: pointer; }
input[type="text"], input[type="date"], input[type="time"] { padding: 8px; border: 1px solid #CCCCCC; background-color: #FFF; }
/* --- Module Specific Styles --- */
.main-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #CCCCCC; padding-bottom: 15px; margin-bottom: 10px; }
.user-profile span { margin-left: 15px; }
.breadcrumbs { font-size: 14px; color: #666; margin-bottom: 20px; }
.form-section { border: 1px solid #CCCCCC; padding: 20px; background-color: #FFFFFF; margin-bottom: 20px; }
.info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.toggle-header { display: flex; justify-content: space-between; align-items: center; }
.toggle-header h2 { margin-bottom: 0; }
.switch { position: relative; display: inline-block; width: 50px; height: 24px; }
.switch input { opacity: 0; width: 0; height: 0; }
.switch div { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #ccc; }
.switch div:before { position: absolute; content: ""; height: 18px; width: 18px; left: 3px; bottom: 3px; background-color: white; }
.switch input:checked + div { background-color: #666; }
.switch input:checked + div:before { transform: translateX(26px); }
.toggle-content { display: none; margin-top: 15px; } /* Changed for wireframe */
.switch input:checked ~ .toggle-content { display: block; } /* Show content when checked */
.holiday-form { display: flex; gap: 10px; margin-bottom: 15px; }
.holiday-form input[type="text"] { flex-grow: 1; }
.holiday-list .list-item { display: flex; justify-content: space-between; padding: 8px; border-bottom: 1px solid #EEE; }
.special-occasion-form { display: flex; flex-direction: column; gap: 15px; }
.form-row { display: flex; gap: 20px; }
.form-group { flex: 1; display: flex; flex-direction: column; }
.form-group label { margin-bottom: 5px; font-size: 14px; }
.form-group input { width: 100%; box-sizing: border-box; }
.form-actions { display: flex; justify-content: flex-end; gap: 10px; }
.page-actions { text-align: right; margin-top: 20px; }
```
---
### **Module: Room Management**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Room Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="main-header">
            <h1>Room Management</h1>
        </header>

        <section class="filters-section">
            <div class="filter-group">
                <label for="companyFilter">Company</label>
                <select id="companyFilter"><option>All Companies</option></select>
            </div>
            <div class="filter-group">
                <label for="countryFilter">Country</label>
                <select id="countryFilter"><option>All Countries</option></select>
            </div>
            <div class="filter-group">
                <label for="storeFilter">Store</label>
                <select id="storeFilter"><option>All Stores</option></select>
            </div>
        </section>

        <section class="form-section">
            <h2>Add Room</h2>
            <div class="form-grid">
                <div class="form-group">
                    <label for="roomName">Room Name*</label>
                    <input type="text" id="roomName">
                </div>
                <div class="form-group">
                    <label for="roomDesc">Room Description</label>
                    <textarea id="roomDesc" rows="3"></textarea>
                </div>
                <div class="form-actions">
                    <button class="btn">Save</button>
                </div>
            </div>
        </section>

        <section class="data-table-section">
            <h2>Rooms List</h2>
            <table>
                <thead>
                    <tr>
                        <th>Room Name</th>
                        <th>Description</th>
                        <th>Store</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Exam Room 1</td>
                        <td>Main examination room</td>
                        <td>Dubai Mall Store</td>
                        <td class="action-links">[Edit] [Delete]</td>
                    </tr>
                    <tr>
                        <td>Exam Room 2</td>
                        <td>Secondary examination room</td>
                        <td>Dubai Mall Store</td>
                        <td class="action-links">[Edit] [Delete]</td>
                    </tr>
                    <tr>
                        <td>Contact Lens Area</td>
                        <td>For fitting contact lenses</td>
                        <td>Mall of the Emirates Store</td>
                        <td class="action-links">[Edit] [Delete]</td>
                    </tr>
                </tbody>
            </table>
            <div class="pagination">
                <span>&lt; Previous</span>
                <span>1</span>
                <span>Next &gt;</span>
            </div>
        </section>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Room Management */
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
    max-width: 900px;
    margin: auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1, h2 { margin-top: 0; }
/* --- General Component Styles --- */
.btn { background-color: #666; color: #FFF; border: none; padding: 8px 16px; cursor: pointer; }
input, select, textarea {
    padding: 8px;
    border: 1px solid #CCCCCC;
    background-color: #FFF;
    width: 100%;
    box-sizing: border-box;
}
table { width: 100%; border-collapse: collapse; background-color: #FFFFFF; }
th, td { border: 1px solid #CCCCCC; padding: 10px; text-align: left; }
th { background-color: #E0E0E0; font-weight: bold; }
.pagination { margin-top: 15px; text-align: right; }
.pagination span { margin: 0 5px; cursor: pointer; }
/* --- Module Specific Styles --- */
.main-header { border-bottom: 1px solid #CCCCCC; padding-bottom: 15px; margin-bottom: 20px; }
.filters-section {
    display: flex;
    gap: 15px;
    margin-bottom: 20px;
    padding: 15px;
    border: 1px solid #CCCCCC;
    background-color: #fff;
}
.filter-group { display: flex; flex-direction: column; flex: 1; }
.filter-group label { margin-bottom: 5px; font-size: 14px; }
.form-section {
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
    margin-bottom: 20px;
}
.form-grid { display: grid; grid-template-columns: 1fr 2fr 1fr; gap: 20px; align-items: flex-end; }
.form-group { display: flex; flex-direction: column; }
.form-group label { margin-bottom: 5px; }
.form-actions { text-align: right; }
.data-table-section {
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
}
.action-links { display: flex; gap: 10px; }
```
---
### **Module: Store Management**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Store Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="main-header">
            <h1>Edit Store: [Store Name]</h1>
            <div class="store-status">
                <span>Store Open / Close</span>
                <label class="switch"><input type="checkbox" checked><div></div></label>
            </div>
        </header>

        <section class="form-section">
            <h2>Working Day</h2>
            <div class="working-day-form">
                <div class="day-selector">
                    <span>M</span><span>T</span><span class="selected">W</span><span>T</span><span>F</span><span>S</span><span>S</span>
                </div>
                <div class="time-inputs">
                    <div class="form-group">
                        <label>Working Hours</label>
                        <div><input type="time" value="09:00"> - <input type="time" value="18:00"></div>
                    </div>
                    <div class="form-group">
                        <label>Break Hours</label>
                        <div><input type="time" value="13:00"> - <input type="time" value="14:00"></div>
                    </div>
                </div>
                <button class="btn">Save Schedule</button>
            </div>
        </section>

        <section class="form-section">
            <div class="toggle-header">
                <h2>Special Occasion</h2>
                <label class="switch"><input type="checkbox"><div></div></label>
            </div>
            <!-- Content for special occasion would be here, similar to Company Management -->
        </section>

        <section class="form-section">
            <h2>Assign Service to Room</h2>
            <div class="assignment-form">
                <div class="form-group"><label>Room*</label><select><option>Exam Room 1</option></select></div>
                <div class="form-group"><label>Services*</label><select><option>Eye Exam</option></select></div>
                <div class="form-group"><label>Service Provider</label><select><option>Dr. John Doe</option></select></div>
                <div class="form-group"><label>Duration (Mins)</label><input type="number" value="30"></div>
                <div class="form-group"><label>Buffer (Mins)</label><input type="number" value="5"></div>
                <button class="btn">Add</button>
            </div>
            <div class="data-table-section">
                <table>
                    <thead>
                        <tr>
                            <th>Room</th>
                            <th>Services</th>
                            <th>Service Provider</th>
                            <th>Status</th>
                            <th>Unavailable Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Exam Room 1</td>
                            <td>Eye Exam</td>
                            <td>Dr. John Doe</td>
                            <td><label class="switch"><input type="checkbox" checked><div></div></label></td>
                            <td>-</td>
                            <td class="action-links">[View Slots] [Delete]</td>
                        </tr>
                        <tr>
                            <td>Exam Room 2</td>
                            <td>Contact Lens Fitting</td>
                            <td>Dr. Jane Smith</td>
                            <td><label class="switch"><input type="checkbox"><div></div></label></td>
                            <td>2023-11-01 to 2023-11-05</td>
                            <td class="action-links">[View Slots] [Delete]</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>

        <footer class="page-actions">
            <button class="btn">Save All Changes</button>
        </footer>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Store Management */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333; margin: 0; padding: 20px; }
.wireframe-container { width: 100%; max-width: 1100px; margin: auto; padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; }
h1, h2 { margin-top: 0; }
/* --- General Component Styles --- */
.btn { background-color: #666; color: #FFF; border: none; padding: 8px 16px; cursor: pointer; }
input, select { padding: 8px; border: 1px solid #CCCCCC; background-color: #FFF; }
table { width: 100%; border-collapse: collapse; background-color: #FFFFFF; }
th, td { border: 1px solid #CCCCCC; padding: 10px; text-align: left; }
th { background-color: #E0E0E0; font-weight: bold; }
.switch { position: relative; display: inline-block; width: 50px; height: 24px; }
.switch input { opacity: 0; width: 0; height: 0; }
.switch div { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #ccc; }
.switch div:before { position: absolute; content: ""; height: 18px; width: 18px; left: 3px; bottom: 3px; background-color: white; }
.switch input:checked + div { background-color: #666; }
.switch input:checked + div:before { transform: translateX(26px); }
.form-group { display: flex; flex-direction: column; }
.form-group label { margin-bottom: 5px; font-size: 14px; }
/* --- Module Specific Styles --- */
.main-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #CCCCCC; padding-bottom: 15px; margin-bottom: 20px; }
.store-status { display: flex; align-items: center; gap: 10px; }
.form-section { border: 1px solid #CCCCCC; padding: 20px; background-color: #FFFFFF; margin-bottom: 20px; }
.toggle-header { display: flex; justify-content: space-between; align-items: center; }
.working-day-form { display: flex; align-items: center; gap: 20px; }
.day-selector { display: flex; gap: 5px; }
.day-selector span { width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; border: 1px solid #ccc; cursor: pointer; }
.day-selector span.selected { background-color: #666; color: #fff; }
.time-inputs { display: flex; gap: 20px; }
.assignment-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px; align-items: flex-end; margin-bottom: 20px; }
.data-table-section { margin-top: 20px; }
.action-links { display: flex; gap: 10px; }
.page-actions { text-align: right; margin-top: 20px; }
```
---
### **Module: Service Management (List View)**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Service Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="main-header">
            <h1>Service Management</h1>
            <button class="btn">+ Add New Service</button>
        </header>

        <section class="actions-toolbar">
            <input type="text" placeholder="Search Services...">
        </section>

        <section class="data-table-section">
            <table>
                <thead>
                    <tr>
                        <th>Service Name</th>
                        <th>Description</th>
                        <th>Service Duration</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Comprehensive Eye Exam</td>
                        <td>Full checkup of eye health.</td>
                        <td>45 minutes</td>
                        <td class="action-links">[Edit] [Delete] [View]</td>
                    </tr>
                    <tr>
                        <td>Contact Lens Fitting</td>
                        <td>Fitting and trial for new contact lenses.</td>
                        <td>30 minutes</td>
                        <td class="action-links">[Edit] [Delete] [View]</td>
                    </tr>
                </tbody>
            </table>
            <div class="pagination">
                <div>
                    <span>Items per page:</span>
                    <select><option>10</option><option>25</option></select>
                </div>
                <div>
                    <span>&lt; Previous</span>
                    <span>1</span>
                    <span>2</span>
                    <span>Next &gt;</span>
                </div>
            </div>
        </section>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Service Management List */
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
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1 { margin-top: 0; }
/* --- General Component Styles --- */
.btn {
    background-color: #666;
    color: #FFFFFF;
    border: none;
    padding: 8px 16px;
    cursor: pointer;
}
input[type="text"], select {
    padding: 8px;
    border: 1px solid #CCCCCC;
    background-color: #FFF;
}
table {
    width: 100%;
    border-collapse: collapse;
    background-color: #FFFFFF;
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
    margin-top: 15px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.pagination span {
    margin: 0 5px;
    cursor: pointer;
}
/* --- Module Specific Styles --- */
.main-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.actions-toolbar {
    margin-bottom: 20px;
}
.actions-toolbar input {
    width: 250px;
}
.data-table-section {
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
}
.action-links {
    display: flex;
    gap: 10px;
}
```
---
### **Module: Service Management (Create/Edit Form)**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Create Service</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="main-header">
            <h1>Create Service</h1>
        </header>
        <p class="breadcrumbs">Service Management > Create Service</p>

        <section class="form-section">
            <div class="form-group">
                <label for="serviceName">Service Name*</label>
                <input type="text" id="serviceName">
            </div>
            <div class="form-group">
                <label for="serviceDesc">Description</label>
                <textarea id="serviceDesc" rows="4"></textarea>
            </div>
            <div class="form-group duration-group">
                <label for="serviceDuration">Service Duration*</label>
                <div>
                    <input type="number" id="serviceDuration" value="30">
                    <select id="durationUnit">
                        <option>minutes</option>
                        <option>hours</option>
                    </select>
                </div>
            </div>
            <div class="form-group visibility-group">
                <label for="isVisible">Visible to Customers</label>
                <label class="switch"><input type="checkbox" id="isVisible"><div></div></label>
            </div>
        </section>

        <footer class="page-actions">
            <button class="btn-secondary">Cancel</button>
            <button class="btn">Save</button>
        </footer>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Create/Edit Service Form */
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
    max-width: 700px;
    margin: auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1 { margin-top: 0; }
/* --- General Component Styles --- */
.btn { background-color: #666; color: #FFF; border: none; padding: 8px 16px; cursor: pointer; }
.btn-secondary { background-color: #f5f5f5; color: #333; border: 1px solid #666; padding: 8px 16px; cursor: pointer; }
input[type="text"], input[type="number"], textarea, select {
    padding: 8px;
    border: 1px solid #CCCCCC;
    background-color: #FFF;
    width: 100%;
    box-sizing: border-box;
}
.switch { position: relative; display: inline-block; width: 50px; height: 24px; }
.switch input { opacity: 0; width: 0; height: 0; }
.switch div { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #ccc; }
.switch div:before { position: absolute; content: ""; height: 18px; width: 18px; left: 3px; bottom: 3px; background-color: white; }
.switch input:checked + div { background-color: #666; }
.switch input:checked + div:before { transform: translateX(26px); }
/* --- Module Specific Styles --- */
.main-header { border-bottom: 1px solid #CCCCCC; padding-bottom: 15px; margin-bottom: 10px; }
.breadcrumbs { font-size: 14px; color: #666; margin-bottom: 20px; }
.form-section { display: flex; flex-direction: column; gap: 20px; border: 1px solid #CCCCCC; padding: 20px; background-color: #FFFFFF; }
.form-group label { margin-bottom: 5px; font-weight: bold; }
.duration-group div { display: flex; gap: 10px; }
.duration-group input { width: 100px; }
.visibility-group { display: flex; justify-content: space-between; align-items: center; }
.page-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px; }
```
---
### **Module: Appointment Management**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Appointment Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="main-header">
            <h1>Appointments</h1>
            <button class="btn">+ New Appointment</button>
        </header>

        <section class="kpi-grid">
            <div class="kpi-card"><h3>Total</h3><p>50</p></div>
            <div class="kpi-card"><h3>Completed</h3><p>30</p></div>
            <div class="kpi-card"><h3>Pending</h3><p>15</p></div>
            <div class="kpi-card"><h3>Cancelled</h3><p>2</p></div>
            <div class="kpi-card"><h3>No Show</h3><p>3</p></div>
        </section>

        <section class="calendar-controls">
            <div class="filters">
                <select><option>Country</option></select>
                <select><option>Company</option></select>
                <select><option>Store</option></select>
                <select><option>Service</option></select>
            </div>
            <div class="view-switcher">
                <input type="date" value="2023-10-27">
                <button class="btn-secondary active">Day</button>
                <button class="btn-secondary">Work Week</button>
                <button class="btn-secondary">Week</button>
                <button class="btn-secondary">Month</button>
            </div>
        </section>

        <section class="calendar-view">
            <div class="timeline">
                <div>9:00 AM</div>
                <div>10:00 AM</div>
                <div>11:00 AM</div>
                <div>12:00 PM</div>
                <div>1:00 PM</div>
                <div>2:00 PM</div>
                <div>3:00 PM</div>
            </div>
            <div class="schedule-grid">
                <div class="room-header">Room 1</div>
                <div class="room-header">Room 2</div>
                <div class="room-header">Room 3</div>
                
                <div class="room-column">
                    <div class="appointment-block pending" style="top: 60px; height: 90px;">
                        <strong>J. Doe</strong><br>Eye Exam
                    </div>
                </div>
                <div class="room-column">
                    <div class="appointment-block completed" style="top: 0px; height: 60px;">
                        <strong>A. Smith</strong><br>Checkup
                    </div>
                     <div class="appointment-block noshow" style="top: 120px; height: 60px;">
                        <strong>B. Jones</strong><br>Fitting
                    </div>
                </div>
                <div class="room-column"></div>
            </div>
        </section>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Appointment Management */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333; margin: 0; padding: 20px; }
.wireframe-container { width: 100%; max-width: 1400px; margin: auto; padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; }
h1, h3 { margin-top: 0; }
/* --- General Component Styles --- */
.btn { background-color: #666; color: #FFF; border: none; padding: 8px 16px; cursor: pointer; }
.btn-secondary { background-color: #f5f5f5; color: #333; border: 1px solid #666; padding: 8px 16px; cursor: pointer; }
.btn-secondary.active { background-color: #666; color: #fff; }
select, input[type="date"] { padding: 8px; border: 1px solid #CCCCCC; background-color: #FFF; }
/* --- Module Specific Styles --- */
.main-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #CCCCCC; padding-bottom: 15px; margin-bottom: 20px; }
.kpi-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 15px; margin-bottom: 20px; }
.kpi-card { border: 1px solid #CCCCCC; padding: 15px; background-color: #FFFFFF; text-align: center; }
.kpi-card h3 { font-size: 14px; margin-bottom: 5px; }
.kpi-card p { font-size: 20px; font-weight: bold; margin: 0; }
.calendar-controls { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.filters, .view-switcher { display: flex; gap: 10px; }
.calendar-view { display: flex; border: 1px solid #ccc; background-color: #fff; height: 500px; }
.timeline { width: 80px; border-right: 1px solid #ccc; }
.timeline div { height: 60px; text-align: right; padding-right: 10px; border-bottom: 1px solid #eee; font-size: 12px; box-sizing: border-box; padding-top: 5px; }
.schedule-grid { flex-grow: 1; display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: min-content; position: relative; }
.room-header { text-align: center; padding: 10px; font-weight: bold; border-bottom: 1px solid #ccc; border-right: 1px solid #ccc; }
.room-header:last-child { border-right: none; }
.room-column { position: relative; border-right: 1px solid #ccc; height: 100%; }
.room-column:last-child { border-right: none; }
.appointment-block { position: absolute; width: 95%; left: 2.5%; border: 1px solid #333; padding: 5px; box-sizing: border-box; font-size: 12px; }
.appointment-block.pending { background-color: #e0e0e0; }
.appointment-block.completed { background-color: #c0c0c0; }
.appointment-block.noshow { background-color: #f5f5f5; border-style: dashed; }
```
---
### **Module: Role Management**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Role Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="main-header">
            <h1>Role Management</h1>
            <button class="btn">+ Add Role</button>
        </header>

        <section class="data-table-section">
            <h2>User Role List</h2>
            <table>
                <thead>
                    <tr>
                        <th>Role Name</th>
                        <th>Description</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Super Admin</td>
                        <td>Full access to the system.</td>
                        <td class="action-links">[Edit] [Delete]</td>
                    </tr>
                    <tr>
                        <td>Operations Admin</td>
                        <td>Manages daily operations and reporting.</td>
                        <td class="action-links">[Edit] [Delete]</td>
                    </tr>
                    <tr>
                        <td>Store Manager</td>
                        <td>Manages a single store's appointments and team.</td>
                        <td class="action-links">[Edit] [Delete]</td>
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
/* CSS for Wireframe: Role Management */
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
    max-width: 800px;
    margin: auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1, h2 { margin-top: 0; }
/* --- General Component Styles --- */
.btn {
    background-color: #666;
    color: #FFFFFF;
    border: none;
    padding: 8px 16px;
    cursor: pointer;
}
table {
    width: 100%;
    border-collapse: collapse;
    background-color: #FFFFFF;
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
/* --- Module Specific Styles --- */
.main-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.data-table-section {
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
}
.action-links {
    display: flex;
    gap: 10px;
}
```
---
### **Module: Permission Management**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Permission Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="main-header">
            <h1>Add New Permission</h1>
        </header>

        <section class="form-section">
            <div class="form-group">
                <label for="roleSelect">Role*</label>
                <select id="roleSelect">
                    <option>Select a Role</option>
                    <option>Operation Manager</option>
                    <option>Technician</option>
                </select>
            </div>
             <div class="form-group">
                <label for="permDesc">Description</label>
                <textarea id="permDesc" rows="3"></textarea>
            </div>
        </section>

        <section class="permission-matrix">
            <h2>Permissions</h2>
            <table>
                <thead>
                    <tr>
                        <th>Module Name</th>
                        <th>Create</th>
                        <th>Read</th>
                        <th>Update</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Users</td>
                        <td><input type="checkbox"></td>
                        <td><input type="checkbox" checked></td>
                        <td><input type="checkbox"></td>
                        <td><input type="checkbox"></td>
                    </tr>
                    <tr>
                        <td>Company</td>
                        <td><input type="checkbox"></td>
                        <td><input type="checkbox" checked></td>
                        <td><input type="checkbox" checked></td>
                        <td><input type="checkbox"></td>
                    </tr>
                    <tr>
                        <td>Service Management</td>
                        <td><input type="checkbox" checked></td>
                        <td><input type="checkbox" checked></td>
                        <td><input type="checkbox" checked></td>
                        <td><input type="checkbox"></td>
                    </tr>
                    <tr>
                        <td>Appointments</td>
                        <td><input type="checkbox" checked></td>
                        <td><input type="checkbox" checked></td>
                        <td><input type="checkbox" checked></td>
                        <td><input type="checkbox" checked></td>
                    </tr>
                    <tr>
                        <td>Reports</td>
                        <td><input type="checkbox"></td>
                        <td><input type="checkbox" checked></td>
                        <td><input type="checkbox"></td>
                        <td><input type="checkbox" checked></td>
                    </tr>
                </tbody>
            </table>
        </section>

        <footer class="page-actions">
            <button class="btn-secondary">Cancel</button>
            <button class="btn">Create Permission</button>
        </footer>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Permission Management */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333; margin: 0; padding: 20px; }
.wireframe-container { width: 100%; max-width: 800px; margin: auto; padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; }
h1, h2 { margin-top: 0; }
/* --- General Component Styles --- */
.btn { background-color: #666; color: #FFF; border: none; padding: 8px 16px; cursor: pointer; }
.btn-secondary { background-color: #f5f5f5; color: #333; border: 1px solid #666; padding: 8px 16px; cursor: pointer; }
select, textarea { padding: 8px; border: 1px solid #CCCCCC; background-color: #FFF; width: 100%; box-sizing: border-box; }
table { width: 100%; border-collapse: collapse; background-color: #FFFFFF; }
th, td { border: 1px solid #CCCCCC; padding: 10px; text-align: left; }
th { background-color: #E0E0E0; font-weight: bold; }
td { text-align: center; }
td:first-child { text-align: left; }
/* --- Module Specific Styles --- */
.main-header { border-bottom: 1px solid #CCCCCC; padding-bottom: 15px; margin-bottom: 20px; }
.form-section { border: 1px solid #CCCCCC; padding: 20px; background-color: #FFFFFF; margin-bottom: 20px; }
.form-group { margin-bottom: 15px; }
.form-group:last-child { margin-bottom: 0; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.permission-matrix { border: 1px solid #CCCCCC; padding: 20px; background-color: #FFFFFF; }
.page-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px; }
```
---
### **Module: Change Password**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Change Password</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container centered-form">
        <header class="form-header">
            <h1>Change Password</h1>
            <p>Please enter your new password.</p>
        </header>
        
        <section class="form-section">
            <div class="form-group">
                <label for="newPassword">New Password*</label>
                <div class="password-wrapper">
                    <input type="password" id="newPassword" value="••••••••">
                    <span>[view]</span>
                </div>
            </div>
            <div class="form-group">
                <label for="confirmPassword">Confirm Password*</label>
                 <div class="password-wrapper">
                    <input type="password" id="confirmPassword" value="••••••••">
                    <span>[view]</span>
                </div>
                <small class="error-message">Passwords do not match.</small>
            </div>
        </section>

        <footer class="form-actions">
            <button class="btn-secondary">Cancel</button>
            <button class="btn">Create Password</button>
        </footer>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Change Password */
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
    box-sizing: border-box;
}
.wireframe-container.centered-form {
    width: 100%;
    max-width: 400px;
    margin: auto;
    padding: 30px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1 { margin-top: 0; }
/* --- General Component Styles --- */
.btn { background-color: #666; color: #FFF; border: none; padding: 10px 16px; cursor: pointer; flex: 1; }
.btn-secondary { background-color: #f5f5f5; color: #333; border: 1px solid #666; padding: 10px 16px; cursor: pointer; flex: 1; }
input[type="password"] {
    padding: 10px;
    border: 1px solid #CCCCCC;
    background-color: #FFF;
    width: 100%;
    box-sizing: border-box;
}
/* --- Module Specific Styles --- */
.form-header {
    text-align: center;
    border-bottom: 1px solid #ccc;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.form-header p {
    margin-bottom: 0;
    color: #666;
}
.form-section {
    display: flex;
    flex-direction: column;
    gap: 20px;
}
.form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
}
.password-wrapper {
    position: relative;
    display: flex;
    align-items: center;
}
.password-wrapper input {
    padding-right: 50px;
}
.password-wrapper span {
    position: absolute;
    right: 10px;
    cursor: pointer;
    color: #666;
}
.error-message {
    font-size: 12px;
    color: #333; /* Using dark gray for error in grayscale */
    margin-top: 5px;
    border: 1px dashed #333;
    padding: 2px 4px;
}
.form-actions {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    margin-top: 25px;
}
```