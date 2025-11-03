### Identified Modules:
- Admin: Service Management
- Admin: Region Management
- Admin: Provider Management Dashboard
- Provider: Onboarding Form
- Admin: User Management
- Care Partner: Booking Dashboard
- Care Partner: Create Booking Form
- Provider Admin: Booking Allocation
- Provider Staff: Service Validation Flow
- Reporting Dashboard
- Admin: Role Management
---
### **Module: Admin: Service Management**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin: Service Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>Service Management</h1>
            <div class="header-actions">
                <button class="btn">Add New Service</button>
            </div>
        </header>

        <main>
            <section class="add-service-form" style="display: none;">
                <h2>Add/Edit Service</h2>
                <form>
                    <div class="form-group">
                        <label for="service-name">Service Name</label>
                        <input type="text" id="service-name" placeholder="e.g., Nursing, Personal Care">
                    </div>
                    <div class="form-group">
                        <label for="service-code">Service Code / Category (Optional)</label>
                        <input type="text" id="service-code" placeholder="e.g., NUR-01">
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn">Save Service</button>
                        <button type="button" class="btn btn-secondary">Cancel</button>
                    </div>
                </form>
            </section>

            <section class="service-list">
                <h2>Existing Services</h2>
                <table class="table-container">
                    <thead>
                        <tr>
                            <th>Service Name</th>
                            <th>Service Code</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Nursing</td>
                            <td>NUR-01</td>
                            <td><a href="#">Edit</a> | <a href="#">Remove</a></td>
                        </tr>
                        <tr>
                            <td>Personal Care</td>
                            <td>PC-05</td>
                            <td><a href="#">Edit</a> | <a href="#">Remove</a></td>
                        </tr>
                        <tr>
                            <td>Allied Health</td>
                            <td>AH-03</td>
                            <td><a href="#">Edit</a> | <a href="#">Remove</a></td>
                        </tr>
                    </tbody>
                </table>
            </section>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Admin: Service Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    font-size: 14px;
}
.wireframe-container {
    width: 100%;
    max-width: 1000px;
    margin: auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1, h2, h3 { margin-top: 0; }
h1 { font-size: 24px; }
h2 { font-size: 20px; }
a { color: #333; }
a:hover { text-decoration: underline; }

/* --- General Component Styles --- */
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 20px;
    border-bottom: 1px solid #CCCCCC;
    margin-bottom: 20px;
}
.btn {
    display: inline-block;
    padding: 10px 15px;
    background-color: #666666;
    color: #FFFFFF;
    text-decoration: none;
    border: none;
    cursor: pointer;
    font-size: 14px;
}
.btn-secondary {
    background-color: #e0e0e0;
    color: #333;
    border: 1px solid #ccc;
}
.table-container {
    width: 100%;
    border-collapse: collapse;
    margin-top: 20px;
    background-color: #FFFFFF;
}
.table-container th, .table-container td {
    border: 1px solid #CCCCCC;
    padding: 8px;
    text-align: left;
}
.table-container th {
    background-color: #E0E0E0;
    font-weight: bold;
}
.form-group { margin-bottom: 15px; }
.form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
}
.form-group input[type="text"] {
    width: 100%;
    padding: 8px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    box-sizing: border-box;
}
.form-actions { margin-top: 20px; display: flex; gap: 10px; }

/* --- Module-Specific Styles --- */
.add-service-form {
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    margin-bottom: 20px;
}
.service-list {
    margin-top: 20px;
}
```
---
### **Module: Admin: Region Management**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin: Region Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>Region Management</h1>
            <div class="header-actions">
                <button class="btn">Add New Region</button>
            </div>
        </header>

        <main>
            <section class="add-region-form" style="display: none;">
                <h2>Add/Edit Region</h2>
                <form>
                    <div class="form-group">
                        <label for="region-name">Region Name</label>
                        <input type="text" id="region-name" placeholder="e.g., Sydney East, VIC North">
                    </div>
                    <div class="form-group">
                        <label for="region-code">Region Code / State (Optional)</label>
                        <input type="text" id="region-code" placeholder="e.g., SYD-E, VIC">
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn">Save Region</button>
                        <button type="button" class="btn btn-secondary">Cancel</button>
                    </div>
                </form>
            </section>

            <section class="region-list">
                <h2>Existing Regions</h2>
                <table class="table-container">
                    <thead>
                        <tr>
                            <th>Region Name</th>
                            <th>Region Code / State</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Sydney East</td>
                            <td>SYD-E</td>
                            <td><a href="#">Edit</a> | <a href="#">Remove</a></td>
                        </tr>
                        <tr>
                            <td>VIC North</td>
                            <td>VIC-N</td>
                            <td><a href="#">Edit</a> | <a href="#">Remove</a></td>
                        </tr>
                        <tr>
                            <td>SA Metro</td>
                            <td>SA-M</td>
                            <td><a href="#">Edit</a> | <a href="#">Remove</a></td>
                        </tr>
                    </tbody>
                </table>
            </section>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Admin: Region Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    font-size: 14px;
}
.wireframe-container {
    width: 100%;
    max-width: 1000px;
    margin: auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1, h2, h3 { margin-top: 0; }
h1 { font-size: 24px; }
h2 { font-size: 20px; }
a { color: #333; }
a:hover { text-decoration: underline; }

/* --- General Component Styles --- */
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 20px;
    border-bottom: 1px solid #CCCCCC;
    margin-bottom: 20px;
}
.btn {
    display: inline-block;
    padding: 10px 15px;
    background-color: #666666;
    color: #FFFFFF;
    text-decoration: none;
    border: none;
    cursor: pointer;
    font-size: 14px;
}
.btn-secondary {
    background-color: #e0e0e0;
    color: #333;
    border: 1px solid #ccc;
}
.table-container {
    width: 100%;
    border-collapse: collapse;
    margin-top: 20px;
    background-color: #FFFFFF;
}
.table-container th, .table-container td {
    border: 1px solid #CCCCCC;
    padding: 8px;
    text-align: left;
}
.table-container th {
    background-color: #E0E0E0;
    font-weight: bold;
}
.form-group { margin-bottom: 15px; }
.form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
}
.form-group input[type="text"] {
    width: 100%;
    padding: 8px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    box-sizing: border-box;
}
.form-actions { margin-top: 20px; display: flex; gap: 10px; }

/* --- Module-Specific Styles --- */
.add-region-form {
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    margin-bottom: 20px;
}
.region-list {
    margin-top: 20px;
}
```
---
### **Module: Admin: Provider Management Dashboard**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin: Provider Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>Provider Management</h1>
            <div class="header-actions">
                <button class="btn">Invite New Provider</button>
            </div>
        </header>

        <main>
            <section class="filters">
                <input type="text" placeholder="Search by provider name...">
                <select>
                    <option>Filter by Status</option>
                    <option>Approved</option>
                    <option>Pending Verification</option>
                    <option>Rejected</option>
                    <option>Deactivated</option>
                </select>
            </section>
            
            <table class="table-container">
                <thead>
                    <tr>
                        <th>Provider Name</th>
                        <th>Contact Email</th>
                        <th>Status</th>
                        <th>Onboarded Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Care Solutions Inc.</td>
                        <td>contact@caresolutions.com</td>
                        <td><span class="status status-approved">Approved</span></td>
                        <td>25 Aug 2025</td>
                        <td><a href="#">View</a> | <a href="#">Deactivate</a></td>
                    </tr>
                    <tr>
                        <td>Health First Pty Ltd</td>
                        <td>admin@healthfirst.com</td>
                        <td><span class="status status-pending">Pending Verification</span></td>
                        <td>28 Aug 2025</td>
                        <td><a href="#">Review</a> | <a href="#">Reject</a></td>
                    </tr>
                    <tr>
                        <td>Elderly Assistance Co.</td>
                        <td>support@elderlyassist.com</td>
                        <td><span class="status status-rejected">Rejected</span></td>
                        <td>20 Aug 2025</td>
                        <td><a href="#">View History</a></td>
                    </tr>
                     <tr>
                        <td>Community Helpers</td>
                        <td>info@communityhelpers.org</td>
                        <td><span class="status status-deactivated">Deactivated</span></td>
                        <td>15 Jul 2025</td>
                        <td><a href="#">View</a> | <a href="#">Activate</a></td>
                    </tr>
                </tbody>
            </table>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Admin: Provider Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    font-size: 14px;
}
.wireframe-container {
    width: 100%;
    max-width: 1200px;
    margin: auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1 { margin-top: 0; font-size: 24px; }
a { color: #333; }
a:hover { text-decoration: underline; }

/* --- General Component Styles --- */
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 20px;
    border-bottom: 1px solid #CCCCCC;
    margin-bottom: 20px;
}
.btn {
    display: inline-block;
    padding: 10px 15px;
    background-color: #666666;
    color: #FFFFFF;
    text-decoration: none;
    border: none;
    cursor: pointer;
    font-size: 14px;
}
.table-container {
    width: 100%;
    border-collapse: collapse;
    margin-top: 20px;
    background-color: #FFFFFF;
}
.table-container th, .table-container td {
    border: 1px solid #CCCCCC;
    padding: 8px;
    text-align: left;
}
.table-container th {
    background-color: #E0E0E0;
    font-weight: bold;
}
.filters {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
}
.filters input, .filters select {
    padding: 8px;
    border: 1px solid #ccc;
}

/* --- Module-Specific Styles --- */
.status {
    padding: 3px 8px;
    font-weight: bold;
    font-size: 12px;
}
.status-approved { background-color: #e0e0e0; border: 1px solid #999; }
.status-pending { background-color: #e0e0e0; border: 1px solid #999; }
.status-rejected { background-color: #e0e0e0; border: 1px solid #999; }
.status-deactivated { background-color: #e0e0e0; border: 1px solid #999; }
```
---
### **Module: Provider: Onboarding Form**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Provider Onboarding</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>Provider Onboarding</h1>
            <p>Welcome, Health First Pty Ltd. Please complete your profile.</p>
        </header>

        <main>
            <form>
                <section class="card">
                    <h2>Company Details</h2>
                    <div class="form-group">
                        <label for="company-name">Company Name</label>
                        <input type="text" id="company-name" value="Health First Pty Ltd" disabled>
                    </div>
                    <div class="form-group">
                        <label for="contact-person">Primary Contact Person</label>
                        <input type="text" id="contact-person">
                    </div>
                    <div class="form-group">
                        <label for="contact-email">Contact Email</label>
                        <input type="email" id="contact-email" value="admin@healthfirst.com" disabled>
                    </div>
                    <div class="form-group">
                        <label for="phone">Phone Number</label>
                        <input type="text" id="phone">
                    </div>
                </section>

                <section class="card">
                    <h2>Services & Regions</h2>
                    <div class="form-group">
                        <label for="services">Services Offered (select multiple)</label>
                        <select id="services" multiple size="4">
                            <option>Nursing</option>
                            <option>Personal Care</option>
                            <option>Allied Health</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="regions">Service Regions (select multiple)</label>
                        <select id="regions" multiple size="4">
                            <option>Sydney East</option>
                            <option>VIC North</option>
                            <option>SA Metro</option>
                        </select>
                    </div>
                </section>

                <section class="card">
                    <h2>Required Documents</h2>
                    <div class="document-upload">
                        <label>Business License (Expires: [Date])</label>
                        <input type="file">
                    </div>
                    <div class="document-upload">
                        <label>Public Liability Insurance (Expires: [Date])</label>
                        <input type="file">
                    </div>
                    <div class="document-upload">
                        <label>Professional Indemnity Insurance (Expires: [Date])</label>
                        <input type="file">
                    </div>
                </section>
                
                <div class="form-actions">
                    <button type="submit" class="btn">Submit for Verification</button>
                </div>
            </form>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Provider Onboarding Form */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    font-size: 14px;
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
h1 { font-size: 24px; }
h2 { font-size: 20px; }

/* --- General Component Styles --- */
.header {
    padding-bottom: 20px;
    border-bottom: 1px solid #CCCCCC;
    margin-bottom: 20px;
}
.btn {
    padding: 10px 15px;
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    cursor: pointer;
    font-size: 14px;
}
.card {
    padding: 15px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    margin-bottom: 20px;
}
.form-group { margin-bottom: 15px; }
.form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
}
.form-group input, .form-group select {
    width: 100%;
    padding: 8px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    box-sizing: border-box;
}
.form-group input:disabled {
    background-color: #E0E0E0;
}
.form-actions { margin-top: 20px; }

/* --- Module-Specific Styles --- */
.document-upload {
    margin-bottom: 15px;
    padding: 10px;
    border: 1px solid #E0E0E0;
}
.document-upload label {
    display: block;
    margin-bottom: 8px;
    font-weight: bold;
}
```
---
### **Module: Admin: User Management**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin: User Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>User Management</h1>
            <div class="header-actions">
                <button class="btn">Add New User</button>
            </div>
        </header>

        <main>
            <section class="add-user-form" style="display: none;">
                <h2>Add/Edit User</h2>
                <form>
                    <div class="form-group">
                        <label for="user-name">Full Name</label>
                        <input type="text" id="user-name">
                    </div>
                    <div class="form-group">
                        <label for="user-email">Email</label>
                        <input type="email" id="user-email">
                    </div>
                    <div class="form-group">
                        <label for="user-role">Role</label>
                        <select id="user-role">
                            <option>Admin</option>
                            <option>Care Partner</option>
                            <option>Provider Admin</option>
                            <option>Provider Staff</option>
                            <option>Finance</option>
                        </select>
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn">Save User</button>
                        <button type="button" class="btn btn-secondary">Cancel</button>
                    </div>
                </form>
            </section>

            <section class="user-list">
                <h2>Existing Users</h2>
                <table class="table-container">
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
                            <td>Alice Admin</td>
                            <td>alice@directcare.com.au</td>
                            <td>Admin</td>
                            <td>Active</td>
                            <td><a href="#">Edit</a> | <a href="#">Deactivate</a></td>
                        </tr>
                        <tr>
                            <td>Bob Partner</td>
                            <td>bob@directcare.com.au</td>
                            <td>Care Partner</td>
                            <td>Active</td>
                            <td><a href="#">Edit</a> | <a href="#">Deactivate</a></td>
                        </tr>
                        <tr>
                            <td>Charlie Provider</td>
                            <td>charlie@caresolutions.com</td>
                            <td>Provider Admin</td>
                            <td>Active</td>
                            <td><a href="#">Edit</a> | <a href="#">Deactivate</a></td>
                        </tr>
                    </tbody>
                </table>
            </section>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Admin: User Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    font-size: 14px;
}
.wireframe-container {
    width: 100%;
    max-width: 1000px;
    margin: auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1, h2 { margin-top: 0; }
h1 { font-size: 24px; }
h2 { font-size: 20px; }
a { color: #333; }
a:hover { text-decoration: underline; }

/* --- General Component Styles --- */
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 20px;
    border-bottom: 1px solid #CCCCCC;
    margin-bottom: 20px;
}
.btn {
    padding: 10px 15px;
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    cursor: pointer;
    font-size: 14px;
}
.btn-secondary {
    background-color: #e0e0e0;
    color: #333;
    border: 1px solid #ccc;
}
.table-container {
    width: 100%;
    border-collapse: collapse;
    margin-top: 20px;
    background-color: #FFFFFF;
}
.table-container th, .table-container td {
    border: 1px solid #CCCCCC;
    padding: 8px;
    text-align: left;
}
.table-container th {
    background-color: #E0E0E0;
    font-weight: bold;
}
.form-group { margin-bottom: 15px; }
.form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
}
.form-group input, .form-group select {
    width: 100%;
    padding: 8px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    box-sizing: border-box;
}
.form-actions { margin-top: 20px; display: flex; gap: 10px; }

/* --- Module-Specific Styles --- */
.add-user-form {
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    margin-bottom: 20px;
}
```
---
### **Module: Care Partner: Booking Dashboard**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Booking Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>Service Bookings</h1>
            <div class="header-actions">
                <button class="btn">Create New Booking</button>
            </div>
        </header>

        <main>
            <section class="filters">
                <input type="text" placeholder="Search by Client Name or PO#...">
                <select>
                    <option>Filter by Status</option>
                    <option>Created</option>
                    <option>Assigned</option>
                    <option>In-Progress</option>
                    <option>Completed</option>
                    <option>Cancelled</option>
                </select>
            </section>
            
            <table class="table-container">
                <thead>
                    <tr>
                        <th>PO Number</th>
                        <th>Client Name</th>
                        <th>Service</th>
                        <th>Assigned Provider</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>PO-2025-001</td>
                        <td>John Smith</td>
                        <td>Nursing</td>
                        <td>Care Solutions Inc.</td>
                        <td><span class="status">Completed</span></td>
                        <td><a href="#">View</a></td>
                    </tr>
                    <tr>
                        <td>PO-2025-002</td>
                        <td>Jane Doe</td>
                        <td>Personal Care</td>
                        <td>Health First Pty Ltd</td>
                        <td><span class="status">In-Progress</span></td>
                        <td><a href="#">View</a></td>
                    </tr>
                    <tr>
                        <td>PO-2025-003</td>
                        <td>Peter Jones</td>
                        <td>Allied Health</td>
                        <td>Care Solutions Inc.</td>
                        <td><span class="status">Assigned</span></td>
                        <td><a href="#">View</a> | <a href="#">Cancel</a></td>
                    </tr>
                     <tr>
                        <td>PO-2025-004</td>
                        <td>Mary Williams</td>
                        <td>Nursing</td>
                        <td>(Unassigned)</td>
                        <td><span class="status">Created</span></td>
                        <td><a href="#">Assign</a> | <a href="#">Edit</a></td>
                    </tr>
                </tbody>
            </table>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Care Partner: Booking Dashboard */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    font-size: 14px;
}
.wireframe-container {
    width: 100%;
    max-width: 1200px;
    margin: auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1 { margin-top: 0; font-size: 24px; }
a { color: #333; }
a:hover { text-decoration: underline; }

/* --- General Component Styles --- */
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 20px;
    border-bottom: 1px solid #CCCCCC;
    margin-bottom: 20px;
}
.btn {
    padding: 10px 15px;
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    cursor: pointer;
    font-size: 14px;
}
.table-container {
    width: 100%;
    border-collapse: collapse;
    margin-top: 20px;
    background-color: #FFFFFF;
}
.table-container th, .table-container td {
    border: 1px solid #CCCCCC;
    padding: 8px;
    text-align: left;
}
.table-container th {
    background-color: #E0E0E0;
    font-weight: bold;
}
.filters {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
}
.filters input, .filters select {
    padding: 8px;
    border: 1px solid #ccc;
}

/* --- Module-Specific Styles --- */
.status {
    padding: 3px 8px;
    font-size: 12px;
    background-color: #e0e0e0;
    border: 1px solid #999;
}
```
---
### **Module: Care Partner: Create Booking Form**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Create Booking</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>Create New Service Booking</h1>
        </header>

        <main>
            <form class="flex-container">
                <div class="flex-item-main">
                    <section class="card">
                        <h2>Client Details</h2>
                        <div class="form-group">
                            <label for="client-name">Client Name</label>
                            <input type="text" id="client-name" placeholder="Search for existing or add new client...">
                        </div>
                        <div class="form-group">
                            <label for="client-address">Client Address</label>
                            <textarea id="client-address" rows="3"></textarea>
                        </div>
                        <div class="form-group">
                            <label for="client-contact">Client Contact Info</label>
                            <input type="text" id="client-contact">
                        </div>
                    </section>

                    <section class="card">
                        <h2>Service Details</h2>
                        <div class="form-group">
                            <label for="service-type">Service Type</label>
                            <select id="service-type">
                                <option>-- Select Service --</option>
                                <option>Nursing</option>
                                <option>Personal Care</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="service-region">Service Region</label>
                            <select id="service-region">
                                <option>-- Select Region --</option>
                                <option>Sydney East</option>
                                <option>VIC North</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="service-date">Scheduled Date & Time</label>
                            <input type="text" id="service-date" placeholder="DD/MM/YYYY HH:MM">
                        </div>
                         <button type="button" class="btn btn-secondary">Add Another Service</button>
                    </section>
                </div>

                <div class="flex-item-sidebar">
                    <section class="card">
                        <h2>Provider Assignment</h2>
                        <div class="provider-suggestion">
                            <h3>Suggested Providers</h3>
                            <ul>
                                <li>Care Solutions Inc. (Best Fit) <button class="btn-sm">Assign</button></li>
                                <li>Health First Pty Ltd <button class="btn-sm">Assign</button></li>
                            </ul>
                        </div>
                        <div class="form-group">
                            <label for="manual-assign">Manually Assign Provider</label>
                            <select id="manual-assign">
                                <option>-- Select a Provider --</option>
                                <option>Care Solutions Inc.</option>
                                <option>Health First Pty Ltd</option>
                                <option>Community Helpers</option>
                            </select>
                        </div>
                    </section>
                    <section class="card">
                        <h3>Generated QR Code</h3>
                        <div class="image-placeholder">Client QR</div>
                        <a href="#">Download QR Code</a>
                    </section>
                </div>
            </form>
            <div class="form-actions">
                <button type="submit" class="btn">Create Booking & Generate PO</button>
                <button type="button" class="btn btn-secondary">Cancel</button>
            </div>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Care Partner: Create Booking Form */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    font-size: 14px;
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
h1 { font-size: 24px; }
h2 { font-size: 20px; }
h3 { font-size: 16px; font-weight: bold; }
a { color: #333; }
a:hover { text-decoration: underline; }

/* --- General Component Styles --- */
.header { padding-bottom: 20px; border-bottom: 1px solid #CCCCCC; margin-bottom: 20px; }
.btn {
    padding: 10px 15px;
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    cursor: pointer;
    font-size: 14px;
}
.btn-secondary {
    background-color: #e0e0e0;
    color: #333;
    border: 1px solid #ccc;
}
.btn-sm { padding: 4px 8px; font-size: 12px; }
.card {
    padding: 15px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    margin-bottom: 20px;
}
.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.form-group input, .form-group select, .form-group textarea {
    width: 100%;
    padding: 8px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    box-sizing: border-box;
}
.form-actions { margin-top: 20px; display: flex; gap: 10px; }
.image-placeholder {
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    width: 120px;
    height: 120px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #666;
    font-size: 12px;
    margin-bottom: 10px;
}
.image-placeholder::before, .image-placeholder::after {
    content: '';
    position: absolute;
    background-color: #999;
    width: 100%;
    height: 1px;
}
.image-placeholder::before { transform: rotate(45deg); }
.image-placeholder::after { transform: rotate(-45deg); }

/* --- Module-Specific Styles --- */
.flex-container { display: flex; gap: 20px; }
.flex-item-main { flex: 2; }
.flex-item-sidebar { flex: 1; }
.provider-suggestion ul { list-style: none; padding: 0; margin: 0 0 15px 0; }
.provider-suggestion li {
    padding: 8px;
    border: 1px solid #E0E0E0;
    margin-bottom: 5px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}
```
---
### **Module: Provider Admin: Booking Allocation**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Booking Allocation</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>Booking Allocation</h1>
            <p>Provider: Care Solutions Inc.</p>
        </header>

        <main>
            <section class="filters">
                <select>
                    <option>Filter by Status</option>
                    <option>Unallocated</option>
                    <option>Allocated</option>
                    <option>In-Progress</option>
                </select>
            </section>
            
            <table class="table-container">
                <thead>
                    <tr>
                        <th>PO Number</th>
                        <th>Client Details</th>
                        <th>Service</th>
                        <th>Scheduled Date</th>
                        <th>Allocated Staff</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>PO-2025-003</td>
                        <td>Peter Jones, Sydney</td>
                        <td>Allied Health</td>
                        <td>30 Aug 2025, 10:00 AM</td>
                        <td>(Unallocated)</td>
                        <td><a href="#">Allocate Staff</a></td>
                    </tr>
                    <tr>
                        <td>PO-2025-005</td>
                        <td>Susan Brown, Melbourne</td>
                        <td>Personal Care</td>
                        <td>31 Aug 2025, 02:00 PM</td>
                        <td>David Miller</td>
                        <td><a href="#">Re-allocate</a></td>
                    </tr>
                    <tr>
                        <td>PO-2025-006</td>
                        <td>Chris Green, Sydney</td>
                        <td>Nursing (2 Staff)</td>
                        <td>01 Sep 2025, 09:00 AM</td>
                        <td>(1 of 2 Allocated)</td>
                        <td><a href="#">Allocate Staff</a></td>
                    </tr>
                </tbody>
            </table>
            
            <div class="allocation-modal" style="display: none;">
                <h3>Allocate Staff for PO-2025-003</h3>
                <div class="form-group">
                    <label for="staff-select">Select Staff Member</label>
                    <select id="staff-select">
                        <option>-- Choose Staff --</option>
                        <option>David Miller</option>
                        <option>Sarah Chen</option>
                        <option>Michael Scott</option>
                    </select>
                </div>
                <div class="form-actions">
                    <button class="btn">Confirm Allocation</button>
                    <button class="btn btn-secondary">Cancel</button>
                </div>
            </div>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Provider Admin: Booking Allocation */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    font-size: 14px;
}
.wireframe-container {
    width: 100%;
    max-width: 1200px;
    margin: auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1, h3 { margin-top: 0; }
h1 { font-size: 24px; }
h3 { font-size: 18px; }
a { color: #333; }
a:hover { text-decoration: underline; }

/* --- General Component Styles --- */
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 20px;
    border-bottom: 1px solid #CCCCCC;
    margin-bottom: 20px;
}
.btn {
    padding: 10px 15px;
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    cursor: pointer;
    font-size: 14px;
}
.btn-secondary {
    background-color: #e0e0e0;
    color: #333;
    border: 1px solid #ccc;
}
.table-container {
    width: 100%;
    border-collapse: collapse;
    margin-top: 20px;
    background-color: #FFFFFF;
}
.table-container th, .table-container td {
    border: 1px solid #CCCCCC;
    padding: 8px;
    text-align: left;
}
.table-container th {
    background-color: #E0E0E0;
    font-weight: bold;
}
.filters {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
}
.filters select { padding: 8px; border: 1px solid #ccc; }
.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.form-group select { width: 100%; padding: 8px; border: 1px solid #CCCCCC; box-sizing: border-box; }
.form-actions { margin-top: 20px; display: flex; gap: 10px; }

/* --- Module-Specific Styles --- */
.allocation-modal {
    margin-top: 30px;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
}
```
---
### **Module: Provider Staff: Service Validation Flow**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Service Validation</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="mobile-container">
        <!-- Step 1: Scan Client QR -->
        <div class="validation-step">
            <h2>Service Check-in</h2>
            <p>Scan the client's QR code to begin.</p>
            <div class="qr-scanner-placeholder">[QR Scanner View]</div>
            <button class="btn">Scan QR Code</button>
        </div>

        <!-- Step 2: Geo-location Check (System action) -->
        <div class="validation-step" style="display:none;">
             <h2>Location Verified</h2>
             <p>[Checkmark Icon] Geo-location matches booking address.</p>
             <button class="btn">Next</button>
        </div>

        <!-- Step 3: Upload Booking QR -->
        <div class="validation-step" style="display:none;">
            <h2>Upload Your QR Code</h2>
            <p>Upload the booking-specific QR code sent to you via email/SMS.</p>
            <button class="btn btn-secondary">Upload from Phone</button>
        </div>
        
        <!-- Step 4: Upload ID -->
        <div class="validation-step" style="display:none;">
            <h2>Verify Identity</h2>
            <p>Upload a photo of your identity proof.</p>
            <button class="btn btn-secondary">Take Photo / Upload</button>
        </div>
        
        <!-- Step 5: Confirmation -->
        <div class="validation-step" style="display:none;">
            <h2>Check-in Complete</h2>
            <p>Your service check-in is verified and recorded.</p>
            <p>Booking: PO-2025-002</p>
            <p>Client: Jane Doe</p>
            <p>Time: 29 Aug 2025, 02:05 PM</p>
            <button class="btn">Done</button>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Provider Staff: Service Validation Flow */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #E0E0E0;
    color: #333;
    margin: 0;
    padding: 20px;
    font-size: 16px;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
}
h2 { margin-top: 0; font-size: 22px; }

/* --- General Component Styles --- */
.btn {
    display: block;
    width: 100%;
    padding: 12px 15px;
    background-color: #666666;
    color: #FFFFFF;
    text-decoration: none;
    border: none;
    cursor: pointer;
    font-size: 16px;
    text-align: center;
    box-sizing: border-box;
}
.btn-secondary {
    background-color: #e0e0e0;
    color: #333;
    border: 1px solid #ccc;
}

/* --- Module-Specific Styles --- */
.mobile-container {
    width: 100%;
    max-width: 375px;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.validation-step {
    text-align: center;
}
.validation-step p {
    margin-bottom: 20px;
}
.qr-scanner-placeholder {
    width: 100%;
    height: 200px;
    background-color: #333;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 20px;
    border: 1px solid #666;
}
```
---
### **Module: Reporting Dashboard**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Reporting Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>Reporting Dashboard</h1>
            <div class="header-actions">
                <button class="btn">Export All to CSV</button>
            </div>
        </header>

        <main>
            <section class="filters card">
                <h3>Filters</h3>
                <div class="filter-controls">
                    <div class="form-group">
                        <label>Date Range</label>
                        <input type="text" placeholder="Start Date - End Date">
                    </div>
                    <div class="form-group">
                        <label>Provider</label>
                        <select><option>All Providers</option></select>
                    </div>
                    <div class="form-group">
                        <label>Region</label>
                        <select><option>All Regions</option></select>
                    </div>
                    <div class="form-group">
                        <label>Service Type</label>
                        <select><option>All Services</option></select>
                    </div>
                    <button class="btn">Apply Filters</button>
                </div>
            </section>
            
            <section class="reports-grid">
                <div class="report-widget card">
                    <h3>Provider Booking Tracing</h3>
                    <div class="chart-placeholder">[Bar Chart: Bookings per Provider]</div>
                </div>
                <div class="report-widget card">
                    <h3>% On-time Completion</h3>
                    <div class="chart-placeholder">[Pie Chart: On-time vs. Late]</div>
                </div>
                <div class="report-widget card">
                    <h3>Booking Completion Outside Configured Time</h3>
                    <table class="table-container">
                        <thead><tr><th>Booking ID</th><th>Provider</th><th>Time Diff.</th></tr></thead>
                        <tbody><tr><td>PO-001</td><td>Provider A</td><td>+15 min</td></tr></tbody>
                    </table>
                </div>
                <div class="report-widget card">
                    <h3>Distance from Scheduled Location</h3>
                     <table class="table-container">
                        <thead><tr><th>Booking ID</th><th>Provider</th><th>Distance</th></tr></thead>
                        <tbody><tr><td>PO-002</td><td>Provider B</td><td>1.2 km</td></tr></tbody>
                    </table>
                </div>
            </section>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Reporting Dashboard */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    font-size: 14px;
}
.wireframe-container {
    width: 100%;
    max-width: 1200px;
    margin: auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1, h3 { margin-top: 0; }
h1 { font-size: 24px; }
h3 { font-size: 18px; font-weight: bold; }

/* --- General Component Styles --- */
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 20px;
    border-bottom: 1px solid #CCCCCC;
    margin-bottom: 20px;
}
.btn {
    padding: 10px 15px;
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    cursor: pointer;
    font-size: 14px;
}
.card {
    padding: 15px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    margin-bottom: 20px;
}
.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.form-group input, .form-group select {
    width: 100%;
    padding: 8px;
    border: 1px solid #CCCCCC;
    box-sizing: border-box;
}
.table-container {
    width: 100%;
    border-collapse: collapse;
    margin-top: 10px;
}
.table-container th, .table-container td {
    border: 1px solid #CCCCCC;
    padding: 6px;
    text-align: left;
    font-size: 12px;
}
.table-container th {
    background-color: #E0E0E0;
    font-weight: bold;
}

/* --- Module-Specific Styles --- */
.filter-controls {
    display: flex;
    gap: 15px;
    align-items: flex-end;
}
.filter-controls .form-group {
    flex: 1;
    margin-bottom: 0;
}
.reports-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
}
.report-widget {
    margin-bottom: 0;
}
.chart-placeholder {
    width: 100%;
    height: 200px;
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #666;
    margin-top: 10px;
}
```
---
### **Module: Admin: Role Management**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin: Role Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>Role & Permission Management</h1>
            <div class="header-actions">
                <button class="btn">Create New Role</button>
            </div>
        </header>

        <main class="flex-container">
            <div class="flex-item-sidebar">
                <h2>Roles</h2>
                <ul class="role-list">
                    <li class="active">Admin</li>
                    <li>Care Partner</li>
                    <li>Provider Admin</li>
                    <li>Provider Staff</li>
                    <li>Finance</li>
                </ul>
            </div>
            <div class="flex-item-main">
                <h2>Permissions for: Admin</h2>
                <form>
                    <div class="permission-category">
                        <h3>User Management</h3>
                        <label><input type="checkbox" checked> Create Users</label>
                        <label><input type="checkbox" checked> Edit Users</label>
                        <label><input type="checkbox" checked> Deactivate Users</label>
                    </div>
                    <div class="permission-category">
                        <h3>Provider Onboarding</h3>
                        <label><input type="checkbox" checked> Invite Providers</label>
                        <label><input type="checkbox" checked> Approve/Reject Providers</label>
                        <label><input type="checkbox" checked> Deactivate Providers</label>
                    </div>
                    <div class="permission-category">
                        <h3>Booking Management</h3>
                        <label><input type="checkbox" checked> View All Bookings</label>
                        <label><input type="checkbox"> Create Bookings</label>
                        <label><input type="checkbox" checked> Cancel Any Booking</label>
                    </div>
                    <div class="permission-category">
                        <h3>Reporting</h3>
                        <label><input type="checkbox" checked> Access All Reports</label>
                        <label><input type="checkbox" checked> Export Reports</label>
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn">Save Permissions</button>
                    </div>
                </form>
            </div>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Admin: Role Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    font-size: 14px;
}
.wireframe-container {
    width: 100%;
    max-width: 1000px;
    margin: auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1, h2, h3 { margin-top: 0; }
h1 { font-size: 24px; }
h2 { font-size: 20px; padding-bottom: 10px; border-bottom: 1px solid #ccc; }
h3 { font-size: 16px; font-weight: bold; }

/* --- General Component Styles --- */
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 20px;
    border-bottom: 1px solid #CCCCCC;
    margin-bottom: 20px;
}
.btn {
    padding: 10px 15px;
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    cursor: pointer;
    font-size: 14px;
}
.form-actions { margin-top: 20px; }

/* --- Module-Specific Styles --- */
.flex-container { display: flex; gap: 20px; }
.flex-item-sidebar { flex: 1; }
.flex-item-main { flex: 3; padding: 20px; background-color: #fff; border: 1px solid #ccc; }

.role-list {
    list-style: none;
    padding: 0;
    margin: 0;
}
.role-list li {
    padding: 10px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    margin-bottom: -1px;
    cursor: pointer;
}
.role-list li.active {
    background-color: #E0E0E0;
    font-weight: bold;
}
.permission-category {
    margin-bottom: 20px;
}
.permission-category label {
    display: block;
    margin-bottom: 8px;
}
```