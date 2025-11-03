### Identified Modules:
- Admin Dashboard
- Employee Management
- Company Management
- Room Management
- Store Management
- Service Management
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
    <div class="app-layout">
        <aside class="sidebar">
            <h2 class="sidebar-header">OABS</h2>
            <nav class="sidebar-nav">
                <a href="#" class="nav-item active">Dashboard</a>
                <a href="#" class="nav-item">Appointments</a>
                <a href="#" class="nav-item">Employee Management</a>
                <a href="#" class="nav-item">Company Management</a>
                <a href="#" class="nav-item">Store Management</a>
                <a href="#" class="nav-item">Room Management</a>
                <a href="#" class="nav-item">Service Management</a>
                <a href="#" class="nav-item">Role Management</a>
                <a href="#" class="nav-item">Permission Management</a>
            </nav>
        </aside>
        <main class="main-content">
            <header class="main-header">
                <h1>Dashboard</h1>
                <div class="header-actions">
                    <div class="language-selector">Language [EN]</div>
                    <div class="user-profile">User Name [v]</div>
                </div>
            </header>

            <div class="container">
                <p>Welcome [Name]! Here's what's happening with your business.</p>
                
                <div class="filters-container">
                    <div class="form-group">
                        <label for="dateRange">Date Range</label>
                        <input type="text" id="dateRange" value="Today">
                    </div>
                    <div class="form-group">
                        <label for="companyFilter">Company</label>
                        <select id="companyFilter" multiple><option>Company A</option></select>
                    </div>
                    <div class="form-group">
                        <label for="countryFilter">Country</label>
                        <select id="countryFilter" multiple><option>UAE</option></select>
                    </div>
                    <div class="form-group">
                        <label for="storeFilter">Store</label>
                        <select id="storeFilter" multiple><option>Store 1</option></select>
                    </div>
                    <div class="form-group">
                        <label for="statusFilter">Status</label>
                        <select id="statusFilter" multiple><option>Pending</option></select>
                    </div>
                    <div class="filter-buttons">
                        <button class="btn">Apply Filter</button>
                        <button class="btn-secondary">Clear</button>
                    </div>
                </div>

                <div class="kpi-grid">
                    <div class="kpi-card"><h3>Total Appointments</h3><p class="kpi-value">1,234</p></div>
                    <div class="kpi-card"><h3>Pending</h3><p class="kpi-value">56</p></div>
                    <div class="kpi-card"><h3>Cancelled</h3><p class="kpi-value">12</p></div>
                    <div class="kpi-card"><h3>No Show</h3><p class="kpi-value">8</p></div>
                    <div class="kpi-card"><h3>Revenue</h3><p class="kpi-value">$50,000</p></div>
                    <div class="kpi-card"><h3>Active Stores</h3><p class="kpi-value">18/20</p></div>
                </div>

                <div class="charts-grid">
                    <div class="chart-container">
                        <h3>Appointment over time</h3>
                        <div class="image-placeholder"></div>
                    </div>
                    <div class="chart-container">
                        <h3>Appointments by services</h3>
                        <div class="image-placeholder"></div>
                    </div>
                </div>

                <div class="table-container">
                    <h3>Recent Appointments</h3>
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
                                <td>#001</td>
                                <td>John Doe</td>
                                <td>2023-10-27 10:00 AM</td>
                                <td>Eye Test</td>
                                <td>Completed</td>
                                <td><a href="#">[view]</a></td>
                            </tr>
                            <tr>
                                <td>#002</td>
                                <td>Jane Smith</td>
                                <td>2023-10-27 11:00 AM</td>
                                <td>Consultation</td>
                                <td>Pending</td>
                                <td><a href="#">[view]</a></td>
                            </tr>
                        </tbody>
                    </table>
                    <div class="pagination">
                        <a href="#">Previous</a>
                        <span>Page 1 of 10</span>
                        <a href="#">Next</a>
                    </div>
                </div>
            </div>
        </main>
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
    padding: 0;
}
.app-layout { display: flex; }
.sidebar { width: 200px; background-color: #F5F5F5; border-right: 1px solid #CCCCCC; min-height: 100vh; padding: 20px; }
.sidebar-header { margin: 0 0 20px 0; }
.sidebar-nav { display: flex; flex-direction: column; }
.nav-item { padding: 10px 0; text-decoration: none; color: #333; }
.nav-item.active { font-weight: bold; }
a:hover { text-decoration: underline; }
.main-content { flex-grow: 1; padding: 20px; }
.main-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #CCCCCC; padding-bottom: 10px; margin-bottom: 20px; }
.main-header h1 { margin: 0; }
.header-actions { display: flex; align-items: center; gap: 20px; }
.container { width: 100%; margin: 0; padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; }
.image-placeholder { background-color: #E0E0E0; border: 1px solid #CCCCCC; width: 100%; height: 150px; position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden; }
.image-placeholder::before, .image-placeholder::after { content: ''; position: absolute; background-color: #999; }
.image-placeholder::before { width: 1px; height: 100%; transform: rotate(45deg); }
.image-placeholder::after { width: 1px; height: 100%; transform: rotate(-45deg); }
.btn { background-color: #666; color: #fff; border: none; padding: 10px 15px; cursor: pointer; text-decoration: none; display: inline-block; }
.btn-secondary { background-color: #f5f5f5; color: #333; border: 1px solid #ccc; padding: 10px 15px; cursor: pointer; }
table { width: 100%; border-collapse: collapse; background-color: #fff; }
th, td { border: 1px solid #CCCCCC; padding: 8px; text-align: left; }
th { background-color: #E0E0E0; }
.pagination { text-align: right; margin-top: 15px; }
.pagination a, .pagination span { margin: 0 5px; }
.form-group { margin-bottom: 15px; }
label { display: block; margin-bottom: 5px; font-weight: bold; }
input[type="text"], select { width: 100%; padding: 8px; border: 1px solid #ccc; box-sizing: border-box; }
select[multiple] { height: 60px; }

/* --- Module-specific Styles --- */
.filters-container { display: flex; flex-wrap: wrap; gap: 15px; align-items: flex-end; margin: 20px 0; padding-bottom: 20px; border-bottom: 1px solid #ccc; }
.filters-container .form-group { flex: 1; min-width: 150px; }
.filter-buttons { display: flex; gap: 10px; }
.kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 20px; margin: 20px 0; }
.kpi-card { border: 1px solid #ccc; padding: 15px; background-color: #fff; }
.kpi-card h3 { margin: 0 0 10px 0; font-size: 1em; }
.kpi-value { margin: 0; font-size: 1.5em; font-weight: bold; }
.charts-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
.chart-container h3 { margin-top: 0; }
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
    <div class="app-layout">
        <aside class="sidebar">
            <h2 class="sidebar-header">OABS</h2>
            <nav class="sidebar-nav">
                <a href="#" class="nav-item">Dashboard</a>
                <a href="#" class="nav-item">Appointments</a>
                <a href="#" class="nav-item active">Employee Management</a>
                <a href="#" class="nav-item">Company Management</a>
                <a href="#" class="nav-item">Store Management</a>
                <a href="#" class="nav-item">Room Management</a>
                <a href="#" class="nav-item">Service Management</a>
                <a href="#" class="nav-item">Role Management</a>
                <a href="#" class="nav-item">Permission Management</a>
            </nav>
        </aside>
        <main class="main-content">
            <header class="main-header">
                <h1>Employee Management</h1>
                <div class="header-actions">
                    <div class="language-selector">Language [EN]</div>
                    <div class="user-profile">User Name [v]</div>
                </div>
            </header>

            <div class="container">
                <div class="toolbar">
                    <div class="search-bar">
                        <input type="text" placeholder="Search employees by name...">
                    </div>
                </div>

                <div class="bulk-action-bar">
                    <span>2 items selected</span>
                    <button class="btn">Activate</button>
                    <button class="btn-secondary">Inactivate</button>
                </div>

                <div class="table-container">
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
                                <td>Dr. John Doe</td>
                                <td>john.doe@example.com</td>
                                <td>Optometrist</td>
                                <td><span class="status-active">[Active]</span></td>
                                <td><a href="#">[View]</a></td>
                            </tr>
                            <tr>
                                <td><input type="checkbox"></td>
                                <td>Jane Smith</td>
                                <td>jane.smith@example.com</td>
                                <td>Store Manager</td>
                                <td><span class="status-active">[Active]</span></td>
                                <td><a href="#">[View]</a></td>
                            </tr>
                            <tr>
                                <td><input type="checkbox"></td>
                                <td>Peter Jones</td>
                                <td>peter.jones@example.com</td>
                                <td>Optometrist</td>
                                <td><span class="status-inactive">[Inactive]</span></td>
                                <td><a href="#">[View]</a></td>
                            </tr>
                        </tbody>
                    </table>
                    <div class="pagination">
                        <a href="#">Previous</a>
                        <span>Page 1 of 5</span>
                        <a href="#">Next</a>
                    </div>
                </div>
            </div>
        </main>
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
    padding: 0;
}
.app-layout { display: flex; }
.sidebar { width: 200px; background-color: #F5F5F5; border-right: 1px solid #CCCCCC; min-height: 100vh; padding: 20px; }
.sidebar-header { margin: 0 0 20px 0; }
.sidebar-nav { display: flex; flex-direction: column; }
.nav-item { padding: 10px 0; text-decoration: none; color: #333; }
.nav-item.active { font-weight: bold; }
a:hover { text-decoration: underline; }
.main-content { flex-grow: 1; padding: 20px; }
.main-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #CCCCCC; padding-bottom: 10px; margin-bottom: 20px; }
.main-header h1 { margin: 0; }
.header-actions { display: flex; align-items: center; gap: 20px; }
.container { width: 100%; margin: 0; padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; }
.image-placeholder { background-color: #E0E0E0; border: 1px solid #CCCCCC; width: 100%; height: 150px; position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden; }
.image-placeholder::before, .image-placeholder::after { content: ''; position: absolute; background-color: #999; }
.image-placeholder::before { width: 1px; height: 100%; transform: rotate(45deg); }
.image-placeholder::after { width: 1px; height: 100%; transform: rotate(-45deg); }
.btn { background-color: #666; color: #fff; border: none; padding: 10px 15px; cursor: pointer; text-decoration: none; display: inline-block; }
.btn-secondary { background-color: #f5f5f5; color: #333; border: 1px solid #ccc; padding: 10px 15px; cursor: pointer; }
table { width: 100%; border-collapse: collapse; background-color: #fff; }
th, td { border: 1px solid #CCCCCC; padding: 8px; text-align: left; }
th { background-color: #E0E0E0; }
.pagination { text-align: right; margin-top: 15px; }
.pagination a, .pagination span { margin: 0 5px; }
input[type="text"] { width: 100%; padding: 8px; border: 1px solid #ccc; box-sizing: border-box; }

/* --- Module-specific Styles --- */
.toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.search-bar { flex-grow: 1; max-width: 400px; }
.bulk-action-bar { display: flex; align-items: center; gap: 15px; padding: 10px; border: 1px solid #ccc; background-color: #e0e0e0; margin-bottom: 20px; }
.status-active, .status-inactive { cursor: pointer; font-weight: bold; }
```
---
### **Module: Company Management**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Company Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="app-layout">
        <aside class="sidebar">
            <h2 class="sidebar-header">OABS</h2>
            <nav class="sidebar-nav">
                <a href="#" class="nav-item">Dashboard</a>
                <a href="#" class="nav-item">Appointments</a>
                <a href="#" class="nav-item">Employee Management</a>
                <a href="#" class="nav-item active">Company Management</a>
                <a href="#" class="nav-item">Store Management</a>
                <a href="#" class="nav-item">Room Management</a>
                <a href="#" class="nav-item">Service Management</a>
                <a href="#" class="nav-item">Role Management</a>
                <a href="#" class="nav-item">Permission Management</a>
            </nav>
        </aside>
        <main class="main-content">
            <header class="main-header">
                <h1>Edit Company Information: Magrabi Retail Group</h1>
                <div class="header-actions">
                    <button class="btn">Save Changes</button>
                    <button class="btn-secondary">Cancel</button>
                </div>
            </header>

            <div class="container">
                <div class="section">
                    <h2>General Information</h2>
                    <div class="info-grid">
                        <div><strong>Company Code:</strong> MRG</div>
                        <div><strong>Company Name:</strong> Magrabi Retail Group</div>
                        <div><strong>Chain Name:</strong> Magrabi</div>
                        <div><strong>Country:</strong> UAE</div>
                    </div>
                </div>

                <div class="section">
                    <div class="section-header">
                        <h2>Public Holidays</h2>
                        <div class="toggle">[toggle on]</div>
                    </div>
                    <div class="form-grid">
                        <div class="form-group">
                            <label for="holidayDate">Date</label>
                            <input type="text" id="holidayDate" placeholder="Select Date">
                        </div>
                        <div class="form-group">
                            <label for="holidayDesc">Description</label>
                            <input type="text" id="holidayDesc" placeholder="e.g., National Day">
                        </div>
                        <button class="btn">Add Holiday</button>
                    </div>
                    <div class="table-container">
                        <table>
                            <thead><tr><th>Date</th><th>Description</th><th>Action</th></tr></thead>
                            <tbody>
                                <tr><td>2024-12-02</td><td>National Day</td><td><a href="#">[delete]</a></td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="section">
                    <div class="section-header">
                        <h2>Special Occasion</h2>
                        <div class="toggle">[toggle on]</div>
                    </div>
                    <div class="form-group">
                        <label for="reason">Reason</label>
                        <input type="text" id="reason" placeholder="e.g., Ramadan Hours">
                    </div>
                    <div class="form-grid-2col">
                        <div class="form-group"><label for="startDate">Start Date</label><input type="text" id="startDate"></div>
                        <div class="form-group"><label for="endDate">End Date</label><input type="text" id="endDate"></div>
                    </div>
                    <div class="form-grid-2col">
                        <div class="form-group"><label>Working Hours</label><input type="text" placeholder="Start Time"></div>
                        <div class="form-group"><label>&nbsp;</label><input type="text" placeholder="End Time"></div>
                    </div>
                    <div class="form-grid-2col">
                        <div class="form-group"><label>Break Hours</label><input type="text" placeholder="Start Time"></div>
                        <div class="form-group"><label>&nbsp;</label><input type="text" placeholder="End Time"></div>
                    </div>
                    <button class="btn">Add Occasion</button>
                    <div class="table-container">
                       <table>
                            <thead><tr><th>Reason</th><th>Date Range</th><th>Action</th></tr></thead>
                            <tbody><tr><td>Ramadan</td><td>2024-03-10 to 2024-04-09</td><td><a href="#">[edit]</a> <a href="#">[delete]</a></td></tr></tbody>
                        </table>
                    </div>
                </div>
            </div>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Company Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 0;
}
.app-layout { display: flex; }
.sidebar { width: 200px; background-color: #F5F5F5; border-right: 1px solid #CCCCCC; min-height: 100vh; padding: 20px; }
.sidebar-header { margin: 0 0 20px 0; }
.sidebar-nav { display: flex; flex-direction: column; }
.nav-item { padding: 10px 0; text-decoration: none; color: #333; }
.nav-item.active { font-weight: bold; }
a:hover { text-decoration: underline; }
.main-content { flex-grow: 1; padding: 20px; }
.main-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #CCCCCC; padding-bottom: 10px; margin-bottom: 20px; }
.main-header h1 { margin: 0; font-size: 1.2em; }
.header-actions { display: flex; align-items: center; gap: 10px; }
.container { width: 100%; margin: 0; padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; }
.image-placeholder { background-color: #E0E0E0; border: 1px solid #CCCCCC; width: 100%; height: 150px; position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden; }
.image-placeholder::before, .image-placeholder::after { content: ''; position: absolute; background-color: #999; }
.image-placeholder::before { width: 1px; height: 100%; transform: rotate(45deg); }
.image-placeholder::after { width: 1px; height: 100%; transform: rotate(-45deg); }
.btn { background-color: #666; color: #fff; border: none; padding: 10px 15px; cursor: pointer; text-decoration: none; display: inline-block; }
.btn-secondary { background-color: #f5f5f5; color: #333; border: 1px solid #ccc; padding: 10px 15px; cursor: pointer; }
table { width: 100%; border-collapse: collapse; background-color: #fff; margin-top: 15px; }
th, td { border: 1px solid #CCCCCC; padding: 8px; text-align: left; }
th { background-color: #E0E0E0; }
.form-group { margin-bottom: 15px; }
label { display: block; margin-bottom: 5px; font-weight: bold; }
input[type="text"] { width: 100%; padding: 8px; border: 1px solid #ccc; box-sizing: border-box; }

/* --- Module-specific Styles --- */
.section { border: 1px solid #ccc; background-color: #fff; padding: 20px; margin-bottom: 20px; }
.section h2 { margin-top: 0; }
.section-header { display: flex; justify-content: space-between; align-items: center; }
.toggle { font-weight: bold; }
.info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.form-grid { display: grid; grid-template-columns: 1fr 2fr auto; gap: 15px; align-items: flex-end; }
.form-grid-2col { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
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
    <div class="app-layout">
        <aside class="sidebar">
            <h2 class="sidebar-header">OABS</h2>
            <nav class="sidebar-nav">
                <a href="#" class="nav-item">Dashboard</a>
                <a href="#" class="nav-item">Appointments</a>
                <a href="#" class="nav-item">Employee Management</a>
                <a href="#" class="nav-item">Company Management</a>
                <a href="#" class="nav-item">Store Management</a>
                <a href="#" class="nav-item active">Room Management</a>
                <a href="#" class="nav-item">Service Management</a>
                <a href="#" class="nav-item">Role Management</a>
                <a href="#" class="nav-item">Permission Management</a>
            </nav>
        </aside>
        <main class="main-content">
            <header class="main-header">
                <h1>Room Management</h1>
                <div class="header-actions">
                    <div class="language-selector">Language [EN]</div>
                    <div class="user-profile">User Name [v]</div>
                </div>
            </header>

            <div class="container">
                <div class="filters-container">
                    <div class="form-group"><label for="company">Company</label><select id="company"><option>All Companies</option></select></div>
                    <div class="form-group"><label for="country">Country</label><select id="country"><option>All Countries</option></select></div>
                    <div class="form-group"><label for="store">Store</label><select id="store"><option>All Stores</option></select></div>
                </div>

                <div class="section">
                    <h2>Add Room</h2>
                    <div class="form-grid">
                        <div class="form-group">
                            <label for="roomName">Room Name*</label>
                            <input type="text" id="roomName" placeholder="e.g., Eye Test Room 1">
                        </div>
                        <div class="form-group">
                            <label for="roomDesc">Room Description</label>
                            <input type="text" id="roomDesc" placeholder="Optional description">
                        </div>
                        <button class="btn">Save</button>
                    </div>
                </div>

                <div class="section">
                    <h2>Rooms List</h2>
                    <div class="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Room Name</th>
                                    <th>Description</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Eye Test Room 1</td>
                                    <td>Main testing room</td>
                                    <td><a href="#">[Edit]</a> <a href="#">[Delete]</a></td>
                                </tr>
                                <tr>
                                    <td>Consultation Room A</td>
                                    <td>-</td>
                                    <td><a href="#">[Edit]</a> <a href="#">[Delete]</a></td>
                                </tr>
                            </tbody>
                        </table>
                        <div class="pagination">
                            <a href="#">Previous</a>
                            <span>Page 1 of 2</span>
                            <a href="#">Next</a>
                        </div>
                    </div>
                </div>
            </div>
        </main>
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
    padding: 0;
}
.app-layout { display: flex; }
.sidebar { width: 200px; background-color: #F5F5F5; border-right: 1px solid #CCCCCC; min-height: 100vh; padding: 20px; }
.sidebar-header { margin: 0 0 20px 0; }
.sidebar-nav { display: flex; flex-direction: column; }
.nav-item { padding: 10px 0; text-decoration: none; color: #333; }
.nav-item.active { font-weight: bold; }
a:hover { text-decoration: underline; }
.main-content { flex-grow: 1; padding: 20px; }
.main-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #CCCCCC; padding-bottom: 10px; margin-bottom: 20px; }
.main-header h1 { margin: 0; }
.header-actions { display: flex; align-items: center; gap: 20px; }
.container { width: 100%; margin: 0; padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; }
.image-placeholder { background-color: #E0E0E0; border: 1px solid #CCCCCC; width: 100%; height: 150px; position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden; }
.image-placeholder::before, .image-placeholder::after { content: ''; position: absolute; background-color: #999; }
.image-placeholder::before { width: 1px; height: 100%; transform: rotate(45deg); }
.image-placeholder::after { width: 1px; height: 100%; transform: rotate(-45deg); }
.btn { background-color: #666; color: #fff; border: none; padding: 10px 15px; cursor: pointer; text-decoration: none; display: inline-block; }
.btn-secondary { background-color: #f5f5f5; color: #333; border: 1px solid #ccc; padding: 10px 15px; cursor: pointer; }
table { width: 100%; border-collapse: collapse; background-color: #fff; }
th, td { border: 1px solid #CCCCCC; padding: 8px; text-align: left; }
th { background-color: #E0E0E0; }
.pagination { text-align: right; margin-top: 15px; }
.pagination a, .pagination span { margin: 0 5px; }
.form-group { margin-bottom: 15px; }
label { display: block; margin-bottom: 5px; font-weight: bold; }
input[type="text"], select { width: 100%; padding: 8px; border: 1px solid #ccc; box-sizing: border-box; }

/* --- Module-specific Styles --- */
.section { border: 1px solid #ccc; background-color: #fff; padding: 20px; margin-bottom: 20px; }
.section h2 { margin-top: 0; }
.filters-container { display: flex; gap: 15px; margin-bottom: 20px; }
.filters-container .form-group { flex: 1; }
.form-grid { display: grid; grid-template-columns: 1fr 2fr auto; gap: 15px; align-items: flex-end; }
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
    <div class="app-layout">
        <aside class="sidebar">
            <h2 class="sidebar-header">OABS</h2>
            <nav class="sidebar-nav">
                <a href="#" class="nav-item">Dashboard</a>
                <a href="#" class="nav-item">Appointments</a>
                <a href="#" class="nav-item">Employee Management</a>
                <a href="#" class="nav-item">Company Management</a>
                <a href="#" class="nav-item active">Store Management</a>
                <a href="#" class="nav-item">Room Management</a>
                <a href="#" class="nav-item">Service Management</a>
                <a href="#" class="nav-item">Role Management</a>
                <a href="#" class="nav-item">Permission Management</a>
            </nav>
        </aside>
        <main class="main-content">
            <header class="main-header">
                <h1>Edit Store: Dubai Mall</h1>
                <div class="header-actions">
                    <span>Store Open / Close [toggle]</span>
                    <button class="btn">Save Changes</button>
                </div>
            </header>

            <div class="container">
                <div class="section">
                    <h2>Working Day</h2>
                    <p>Select Days: [M] [T] [W] [T] [F] [S] [S]</p>
                    <div class="form-grid-2col">
                        <div class="form-group"><label>Working Hours</label><input type="text" placeholder="Start Time"></div>
                        <div class="form-group"><label>&nbsp;</label><input type="text" placeholder="End Time"></div>
                    </div>
                    <div class="form-grid-2col">
                        <div class="form-group"><label>Break Hours</label><input type="text" placeholder="Start Time"></div>
                        <div class="form-group"><label>&nbsp;</label><input type="text" placeholder="End Time"></div>
                    </div>
                    <button class="btn-secondary">Edit</button>
                </div>

                <div class="section">
                    <div class="section-header">
                        <h2>Special Occasion</h2>
                        <div class="toggle">[toggle on]</div>
                    </div>
                    <p>This will override the regular working day schedule.</p>
                </div>
                
                <div class="section">
                    <h2>Assign Service to Room</h2>
                    <div class="form-grid-assign">
                        <div class="form-group"><label>Room*</label><select><option>Eye Test Room 1</option></select></div>
                        <div class="form-group"><label>Services*</label><select><option>Standard Eye Test</option></select></div>
                        <div class="form-group"><label>Service Provider</label><select><option>Dr. John Doe</option></select></div>
                        <div class="form-group"><label>Duration (Mins)</label><input type="text" value="30"></div>
                        <div class="form-group"><label>Buffer (Mins)</label><input type="text" value="5"></div>
                        <button class="btn">Add</button>
                    </div>
                    <div class="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Room</th>
                                    <th>Services</th>
                                    <th>Service Provider</th>
                                    <th>Room-Service Status</th>
                                    <th>Unavailable Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Eye Test Room 1</td>
                                    <td>Standard Eye Test</td>
                                    <td>Dr. John Doe</td>
                                    <td>[toggle on]</td>
                                    <td>-</td>
                                    <td><a href="#">[View Slots]</a> <a href="#">[delete]</a></td>
                                </tr>
                                <tr>
                                    <td>Consultation Room A</td>
                                    <td>Follow-up</td>
                                    <td>-</td>
                                    <td>[toggle off]</td>
                                    <td>2023-11-01 to 2023-11-05</td>
                                    <td><a href="#">[View Slots]</a> <a href="#">[delete]</a></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Store Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 0;
}
.app-layout { display: flex; }
.sidebar { width: 200px; background-color: #F5F5F5; border-right: 1px solid #CCCCCC; min-height: 100vh; padding: 20px; }
.sidebar-header { margin: 0 0 20px 0; }
.sidebar-nav { display: flex; flex-direction: column; }
.nav-item { padding: 10px 0; text-decoration: none; color: #333; }
.nav-item.active { font-weight: bold; }
a:hover { text-decoration: underline; }
.main-content { flex-grow: 1; padding: 20px; }
.main-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #CCCCCC; padding-bottom: 10px; margin-bottom: 20px; }
.main-header h1 { margin: 0; font-size: 1.2em; }
.header-actions { display: flex; align-items: center; gap: 15px; }
.container { width: 100%; margin: 0; padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; }
.image-placeholder { background-color: #E0E0E0; border: 1px solid #CCCCCC; width: 100%; height: 150px; position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden; }
.image-placeholder::before, .image-placeholder::after { content: ''; position: absolute; background-color: #999; }
.image-placeholder::before { width: 1px; height: 100%; transform: rotate(45deg); }
.image-placeholder::after { width: 1px; height: 100%; transform: rotate(-45deg); }
.btn { background-color: #666; color: #fff; border: none; padding: 10px 15px; cursor: pointer; text-decoration: none; display: inline-block; }
.btn-secondary { background-color: #f5f5f5; color: #333; border: 1px solid #ccc; padding: 10px 15px; cursor: pointer; }
table { width: 100%; border-collapse: collapse; background-color: #fff; margin-top: 15px; }
th, td { border: 1px solid #CCCCCC; padding: 8px; text-align: left; }
th { background-color: #E0E0E0; }
.form-group { margin-bottom: 15px; }
label { display: block; margin-bottom: 5px; font-weight: bold; }
input[type="text"], select { width: 100%; padding: 8px; border: 1px solid #ccc; box-sizing: border-box; }

/* --- Module-specific Styles --- */
.section { border: 1px solid #ccc; background-color: #fff; padding: 20px; margin-bottom: 20px; }
.section h2 { margin-top: 0; }
.section-header { display: flex; justify-content: space-between; align-items: center; }
.toggle { font-weight: bold; }
.form-grid-2col { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
.form-grid-assign { display: grid; grid-template-columns: repeat(5, 1fr) auto; gap: 15px; align-items: flex-end; }
```
---
### **Module: Service Management**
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
    <div class="app-layout">
        <aside class="sidebar">
            <h2 class="sidebar-header">OABS</h2>
            <nav class="sidebar-nav">
                <a href="#" class="nav-item">Dashboard</a>
                <a href="#" class="nav-item">Appointments</a>
                <a href="#" class="nav-item">Employee Management</a>
                <a href="#" class="nav-item">Company Management</a>
                <a href="#" class="nav-item">Store Management</a>
                <a href="#" class="nav-item">Room Management</a>
                <a href="#" class="nav-item active">Service Management</a>
                <a href="#" class="nav-item">Role Management</a>
                <a href="#" class="nav-item">Permission Management</a>
            </nav>
        </aside>
        <main class="main-content">
            <header class="main-header">
                <h1>Service Management</h1>
                <div class="header-actions">
                    <button class="btn">+ Add New Service</button>
                </div>
            </header>

            <div class="container">
                <div class="toolbar">
                    <div class="search-bar">
                        <input type="text" placeholder="Search services...">
                    </div>
                </div>
                <div class="table-container">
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
                                <td>Standard Eye Test</td>
                                <td>Comprehensive eye examination.</td>
                                <td>30 minutes</td>
                                <td><a href="#">[Edit]</a> <a href="#">[Delete]</a> <a href="#">[View]</a></td>
                            </tr>
                            <tr>
                                <td>Contact Lens Fitting</td>
                                <td>Fitting session for new contact lenses.</td>
                                <td>45 minutes</td>
                                <td><a href="#">[Edit]</a> <a href="#">[Delete]</a> <a href="#">[View]</a></td>
                            </tr>
                        </tbody>
                    </table>
                    <div class="pagination">
                        <span>Items per page: [10]</span>
                        <a href="#">Previous</a>
                        <span>Page 1 of 3</span>
                        <a href="#">Next</a>
                    </div>
                </div>
            </div>

            <!-- This would typically be a modal or separate page -->
            <div class="container" style="margin-top: 20px;">
                <h2>Create Service</h2>
                <div class="form-group">
                    <label for="serviceName">Service Name*</label>
                    <input type="text" id="serviceName">
                </div>
                <div class="form-group">
                    <label for="serviceDesc">Description</label>
                    <input type="text" id="serviceDesc">
                </div>
                <div class="form-grid-2col">
                    <div class="form-group">
                        <label for="serviceDuration">Service Duration*</label>
                        <input type="text" id="serviceDuration">
                    </div>
                    <div class="form-group">
                        <label for="durationUnit">Duration Unit</label>
                        <select id="durationUnit"><option>minutes</option><option>hours</option></select>
                    </div>
                </div>
                <div class="form-group">
                    <label>Visible to Customers [toggle off]</label>
                </div>
                <div class="form-actions">
                    <button class="btn">Save</button>
                    <button class="btn-secondary">Cancel</button>
                </div>
            </div>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Service Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 0;
}
.app-layout { display: flex; }
.sidebar { width: 200px; background-color: #F5F5F5; border-right: 1px solid #CCCCCC; min-height: 100vh; padding: 20px; }
.sidebar-header { margin: 0 0 20px 0; }
.sidebar-nav { display: flex; flex-direction: column; }
.nav-item { padding: 10px 0; text-decoration: none; color: #333; }
.nav-item.active { font-weight: bold; }
a:hover { text-decoration: underline; }
.main-content { flex-grow: 1; padding: 20px; }
.main-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #CCCCCC; padding-bottom: 10px; margin-bottom: 20px; }
.main-header h1 { margin: 0; }
.header-actions { display: flex; align-items: center; gap: 20px; }
.container { width: 100%; margin: 0; padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; }
.image-placeholder { background-color: #E0E0E0; border: 1px solid #CCCCCC; width: 100%; height: 150px; position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden; }
.image-placeholder::before, .image-placeholder::after { content: ''; position: absolute; background-color: #999; }
.image-placeholder::before { width: 1px; height: 100%; transform: rotate(45deg); }
.image-placeholder::after { width: 1px; height: 100%; transform: rotate(-45deg); }
.btn { background-color: #666; color: #fff; border: none; padding: 10px 15px; cursor: pointer; text-decoration: none; display: inline-block; }
.btn-secondary { background-color: #f5f5f5; color: #333; border: 1px solid #ccc; padding: 10px 15px; cursor: pointer; }
table { width: 100%; border-collapse: collapse; background-color: #fff; }
th, td { border: 1px solid #CCCCCC; padding: 8px; text-align: left; }
th { background-color: #E0E0E0; }
.pagination { display: flex; justify-content: flex-end; align-items: center; gap: 15px; margin-top: 15px; }
.form-group { margin-bottom: 15px; }
label { display: block; margin-bottom: 5px; font-weight: bold; }
input[type="text"], select { width: 100%; padding: 8px; border: 1px solid #ccc; box-sizing: border-box; }

/* --- Module-specific Styles --- */
.toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.search-bar { flex-grow: 1; max-width: 400px; }
.form-grid-2col { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
.form-actions { display: flex; gap: 10px; margin-top: 20px; }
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
    <div class="app-layout">
        <aside class="sidebar">
            <h2 class="sidebar-header">OABS</h2>
            <nav class="sidebar-nav">
                <a href="#" class="nav-item">Dashboard</a>
                <a href="#" class="nav-item active">Appointments</a>
                <a href="#" class="nav-item">Employee Management</a>
                <a href="#" class="nav-item">Company Management</a>
                <a href="#" class="nav-item">Store Management</a>
                <a href="#" class="nav-item">Room Management</a>
                <a href="#" class="nav-item">Service Management</a>
                <a href="#" class="nav-item">Role Management</a>
                <a href="#" class="nav-item">Permission Management</a>
            </nav>
        </aside>
        <main class="main-content">
            <header class="main-header">
                <h1>Appointment Scheduler</h1>
                <div class="header-actions">
                    <button class="btn">+ New Appointment</button>
                </div>
            </header>

            <div class="kpi-grid">
                <div class="kpi-card"><h3>Total</h3><p class="kpi-value">150</p></div>
                <div class="kpi-card"><h3>Completed</h3><p class="kpi-value">120</p></div>
                <div class="kpi-card"><h3>Pending</h3><p class="kpi-value">20</p></div>
                <div class="kpi-card"><h3>Cancelled</h3><p class="kpi-value">5</p></div>
                <div class="kpi-card"><h3>No Show</h3><p class="kpi-value">5</p></div>
            </div>

            <div class="container">
                <div class="calendar-header">
                    <div class="filters-container">
                        <select><option>Country</option></select>
                        <select><option>Company</option></select>
                        <select><option>Store</option></select>
                        <select><option>Service</option></select>
                    </div>
                    <div class="view-controls">
                        <input type="text" value="October 27, 2023" class="date-picker">
                        <button class="btn-secondary">Day</button>
                        <button class="btn-secondary">Work Week</button>
                        <button class="btn-secondary">Week</button>
                        <button class="btn-secondary">Month</button>
                    </div>
                </div>

                <div class="room-schedule">
                    <div class="time-column">
                        <div class="time-slot"></div>
                        <div class="time-slot">09:00 AM</div>
                        <div class="time-slot">10:00 AM</div>
                        <div class="time-slot">11:00 AM</div>
                        <div class="time-slot">12:00 PM</div>
                    </div>
                    <div class="room-column">
                        <div class="room-header">Room 1</div>
                        <div class="appointment-card status-pending">10:00 - John Doe</div>
                    </div>
                    <div class="room-column">
                        <div class="room-header">Room 2</div>
                        <div class="appointment-card status-completed">09:00 - Jane Smith</div>
                    </div>
                    <div class="room-column">
                        <div class="room-header">Room 3</div>
                    </div>
                </div>
            </div>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Appointment Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 0;
}
.app-layout { display: flex; }
.sidebar { width: 200px; background-color: #F5F5F5; border-right: 1px solid #CCCCCC; min-height: 100vh; padding: 20px; }
.sidebar-header { margin: 0 0 20px 0; }
.sidebar-nav { display: flex; flex-direction: column; }
.nav-item { padding: 10px 0; text-decoration: none; color: #333; }
.nav-item.active { font-weight: bold; }
a:hover { text-decoration: underline; }
.main-content { flex-grow: 1; padding: 20px; }
.main-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #CCCCCC; padding-bottom: 10px; margin-bottom: 20px; }
.main-header h1 { margin: 0; }
.header-actions { display: flex; align-items: center; gap: 20px; }
.container { width: 100%; margin: 0; padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; }
.image-placeholder { background-color: #E0E0E0; border: 1px solid #CCCCCC; width: 100%; height: 150px; position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden; }
.image-placeholder::before, .image-placeholder::after { content: ''; position: absolute; background-color: #999; }
.image-placeholder::before { width: 1px; height: 100%; transform: rotate(45deg); }
.image-placeholder::after { width: 1px; height: 100%; transform: rotate(-45deg); }
.btn { background-color: #666; color: #fff; border: none; padding: 10px 15px; cursor: pointer; text-decoration: none; display: inline-block; }
.btn-secondary { background-color: #f5f5f5; color: #333; border: 1px solid #ccc; padding: 10px 15px; cursor: pointer; }
input[type="text"], select { padding: 8px; border: 1px solid #ccc; box-sizing: border-box; }

/* --- Module-specific Styles --- */
.kpi-grid { display: flex; gap: 20px; margin-bottom: 20px; }
.kpi-card { flex: 1; border: 1px solid #ccc; padding: 15px; background-color: #fff; }
.kpi-card h3 { margin: 0 0 10px 0; font-size: 1em; }
.kpi-value { margin: 0; font-size: 1.5em; font-weight: bold; }
.calendar-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.filters-container { display: flex; gap: 10px; }
.view-controls { display: flex; align-items: center; gap: 5px; }
.date-picker { width: 200px; }
.room-schedule { display: flex; border: 1px solid #ccc; background-color: #fff; }
.time-column { width: 100px; border-right: 1px solid #ccc; }
.room-column { flex: 1; border-right: 1px solid #ccc; }
.room-column:last-child { border-right: none; }
.time-slot, .room-header { padding: 10px; border-bottom: 1px solid #ccc; text-align: center; background-color: #E0E0E0; height: 40px; }
.time-slot { background-color: #fff; }
.appointment-card { margin: 5px; padding: 10px; border: 1px solid #333; cursor: pointer; }
.status-pending { background-color: #e0e0e0; }
.status-completed { background-color: #c8c8c8; }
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
    <div class="app-layout">
        <aside class="sidebar">
            <h2 class="sidebar-header">OABS</h2>
            <nav class="sidebar-nav">
                <a href="#" class="nav-item">Dashboard</a>
                <a href="#" class="nav-item">Appointments</a>
                <a href="#" class="nav-item">Employee Management</a>
                <a href="#" class="nav-item">Company Management</a>
                <a href="#" class="nav-item">Store Management</a>
                <a href="#" class="nav-item">Room Management</a>
                <a href="#" class="nav-item">Service Management</a>
                <a href="#" class="nav-item active">Role Management</a>
                <a href="#" class="nav-item">Permission Management</a>
            </nav>
        </aside>
        <main class="main-content">
            <header class="main-header">
                <h1>Role Management</h1>
                <div class="header-actions">
                    <button class="btn">+ Add Role</button>
                </div>
            </header>

            <div class="container">
                <div class="table-container">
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
                                <td>Administrator</td>
                                <td>Full access to all system features.</td>
                                <td><a href="#">[Edit]</a> <a href="#">[Delete]</a></td>
                            </tr>
                            <tr>
                                <td>Store Manager</td>
                                <td>Manages appointments and employees for a single store.</td>
                                <td><a href="#">[Edit]</a> <a href="#">[Delete]</a></td>
                            </tr>
                            <tr>
                                <td>Optometrist</td>
                                <td>View-only access to their schedule.</td>
                                <td><a href="#">[Edit]</a> <a href="#">[Delete]</a></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    </div>
    
    <div class="modal-overlay">
        <div class="modal-content">
            <h2>Create New Role</h2>
            <div class="form-group">
                <label for="roleName">Role Name*</label>
                <input type="text" id="roleName" placeholder="e.g., Content Editor">
            </div>
            <div class="form-group">
                <label for="roleDesc">Description</label>
                <textarea id="roleDesc" rows="4"></textarea>
            </div>
            <div class="form-actions">
                <button class="btn">Create Role</button>
                <button class="btn-secondary">Cancel</button>
            </div>
        </div>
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
    padding: 0;
}
.app-layout { display: flex; }
.sidebar { width: 200px; background-color: #F5F5F5; border-right: 1px solid #CCCCCC; min-height: 100vh; padding: 20px; }
.sidebar-header { margin: 0 0 20px 0; }
.sidebar-nav { display: flex; flex-direction: column; }
.nav-item { padding: 10px 0; text-decoration: none; color: #333; }
.nav-item.active { font-weight: bold; }
a:hover { text-decoration: underline; }
.main-content { flex-grow: 1; padding: 20px; }
.main-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #CCCCCC; padding-bottom: 10px; margin-bottom: 20px; }
.main-header h1 { margin: 0; }
.header-actions { display: flex; align-items: center; gap: 20px; }
.container { width: 100%; margin: 0; padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; }
.image-placeholder { background-color: #E0E0E0; border: 1px solid #CCCCCC; width: 100%; height: 150px; position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden; }
.image-placeholder::before, .image-placeholder::after { content: ''; position: absolute; background-color: #999; }
.image-placeholder::before { width: 1px; height: 100%; transform: rotate(45deg); }
.image-placeholder::after { width: 1px; height: 100%; transform: rotate(-45deg); }
.btn { background-color: #666; color: #fff; border: none; padding: 10px 15px; cursor: pointer; text-decoration: none; display: inline-block; }
.btn-secondary { background-color: #f5f5f5; color: #333; border: 1px solid #ccc; padding: 10px 15px; cursor: pointer; }
table { width: 100%; border-collapse: collapse; background-color: #fff; }
th, td { border: 1px solid #CCCCCC; padding: 8px; text-align: left; }
th { background-color: #E0E0E0; }
.form-group { margin-bottom: 15px; }
label { display: block; margin-bottom: 5px; font-weight: bold; }
input[type="text"], textarea { width: 100%; padding: 8px; border: 1px solid #ccc; box-sizing: border-box; }

/* --- Module-specific Styles --- */
.modal-overlay {
    position: fixed;
    top: 0; left: 0;
    width: 100%; height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
}
.modal-content {
    background-color: #fff;
    padding: 30px;
    border: 1px solid #ccc;
    width: 100%;
    max-width: 500px;
}
.modal-content h2 { margin-top: 0; }
.form-actions { display: flex; justify-content: flex-end; gap: 10px; }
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
    <div class="app-layout">
        <aside class="sidebar">
            <h2 class="sidebar-header">OABS</h2>
            <nav class="sidebar-nav">
                <a href="#" class="nav-item">Dashboard</a>
                <a href="#" class="nav-item">Appointments</a>
                <a href="#" class="nav-item">Employee Management</a>
                <a href="#" class="nav-item">Company Management</a>
                <a href="#" class="nav-item">Store Management</a>
                <a href="#" class="nav-item">Room Management</a>
                <a href="#" class="nav-item">Service Management</a>
                <a href="#" class="nav-item">Role Management</a>
                <a href="#" class="nav-item active">Permission Management</a>
            </nav>
        </aside>
        <main class="main-content">
            <header class="main-header">
                <h1>Add New Permission</h1>
                <div class="header-actions">
                    <button class="btn">Create Permission</button>
                    <button class="btn-secondary">Cancel</button>
                </div>
            </header>

            <div class="container">
                <div class="form-group">
                    <label for="roleSelect">Role*</label>
                    <select id="roleSelect">
                        <option>Select a role...</option>
                        <option>Operation Manager</option>
                        <option>Store Manager</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="permDesc">Description</label>
                    <input type="text" id="permDesc" placeholder="Optional internal notes">
                </div>

                <div class="permission-matrix">
                    <h3>Permissions</h3>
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
                                <td><input type="checkbox"></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Permission Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 0;
}
.app-layout { display: flex; }
.sidebar { width: 200px; background-color: #F5F5F5; border-right: 1px solid #CCCCCC; min-height: 100vh; padding: 20px; }
.sidebar-header { margin: 0 0 20px 0; }
.sidebar-nav { display: flex; flex-direction: column; }
.nav-item { padding: 10px 0; text-decoration: none; color: #333; }
.nav-item.active { font-weight: bold; }
a:hover { text-decoration: underline; }
.main-content { flex-grow: 1; padding: 20px; }
.main-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #CCCCCC; padding-bottom: 10px; margin-bottom: 20px; }
.main-header h1 { margin: 0; }
.header-actions { display: flex; align-items: center; gap: 10px; }
.container { width: 100%; margin: 0; padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; }
.image-placeholder { background-color: #E0E0E0; border: 1px solid #CCCCCC; width: 100%; height: 150px; position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden; }
.image-placeholder::before, .image-placeholder::after { content: ''; position: absolute; background-color: #999; }
.image-placeholder::before { width: 1px; height: 100%; transform: rotate(45deg); }
.image-placeholder::after { width: 1px; height: 100%; transform: rotate(-45deg); }
.btn { background-color: #666; color: #fff; border: none; padding: 10px 15px; cursor: pointer; text-decoration: none; display: inline-block; }
.btn-secondary { background-color: #f5f5f5; color: #333; border: 1px solid #ccc; padding: 10px 15px; cursor: pointer; }
table { width: 100%; border-collapse: collapse; background-color: #fff; }
th, td { border: 1px solid #CCCCCC; padding: 8px; text-align: left; }
th { background-color: #E0E0E0; }
.form-group { margin-bottom: 15px; }
label { display: block; margin-bottom: 5px; font-weight: bold; }
input[type="text"], select { width: 100%; padding: 8px; border: 1px solid #ccc; box-sizing: border-box; }

/* --- Module-specific Styles --- */
.permission-matrix { margin-top: 30px; }
.permission-matrix h3 { margin-bottom: 10px; }
.permission-matrix td, .permission-matrix th { text-align: center; }
.permission-matrix td:first-child, .permission-matrix th:first-child { text-align: left; }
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
    <div class="centered-layout">
        <div class="container">
            <h1>Create New Password</h1>
            <p>Your new password must be different from previous used passwords.</p>
            <div class="form-group">
                <label for="newPassword">New Password*</label>
                <div class="password-wrapper">
                    <input type="password" id="newPassword" value="••••••••">
                    <span>[eye]</span>
                </div>
            </div>
            <div class="form-group">
                <label for="confirmPassword">Confirm Password*</label>
                <div class="password-wrapper">
                    <input type="password" id="confirmPassword" value="••••••••">
                    <span>[eye]</span>
                </div>
                <div class="validation-error">Passwords do not match.</div>
            </div>
            <div class="form-actions">
                <button class="btn">Create Password</button>
                <button class="btn-secondary">Cancel</button>
            </div>
        </div>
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
}
.container {
    width: 100%;
    max-width: 400px;
    margin: auto;
    padding: 30px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.btn { background-color: #666; color: #fff; border: none; padding: 10px 15px; cursor: pointer; text-decoration: none; display: inline-block; width: 100%; box-sizing: border-box; }
.btn-secondary { background-color: #f5f5f5; color: #333; border: 1px solid #ccc; padding: 10px 15px; cursor: pointer; width: 100%; box-sizing: border-box; }
.form-group { margin-bottom: 15px; }
label { display: block; margin-bottom: 5px; font-weight: bold; }
input[type="password"] { width: 100%; padding: 8px; border: 1px solid #ccc; box-sizing: border-box; }

/* --- Module-specific Styles --- */
.centered-layout {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    padding: 20px;
    box-sizing: border-box;
}
.container h1 {
    text-align: center;
    margin-top: 0;
}
.container p {
    text-align: center;
    margin-bottom: 25px;
}
.password-wrapper {
    position: relative;
    display: flex;
    align-items: center;
}
.password-wrapper input {
    padding-right: 40px;
}
.password-wrapper span {
    position: absolute;
    right: 10px;
    cursor: pointer;
}
.validation-error {
    color: #333; /* Using dark gray instead of red for wireframe */
    font-size: 0.9em;
    margin-top: 5px;
    border: 1px solid #333;
    padding: 5px;
    background-color: #e0e0e0;
}
.form-actions {
    margin-top: 25px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}
```