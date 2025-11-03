### Identified Modules:
- Admin: Service Management
- Admin: Region Management
- Admin: Provider Management
- Provider: Onboarding Form
- Admin: User Management
- Care Partner: New Service Booking
- Care Partner: Booking Dashboard
- Provider Admin: Booking Allocation
- Provider Staff: Service Validation Flow
- Admin/Finance: Reporting Dashboard
- Admin: Role & Permission Management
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
            <button class="btn">Add New Service</button>
        </header>

        <section class="content">
            <h2>Existing Services</h2>
            <table class="wireframe-table">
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
                        <td>NRS-001</td>
                        <td><a href="#">Edit</a> / <a href="#">Deactivate</a></td>
                    </tr>
                    <tr>
                        <td>Personal Care</td>
                        <td>PC-045</td>
                        <td><a href="#">Edit</a> / <a href="#">Deactivate</a></td>
                    </tr>
                    <tr>
                        <td>Allied Health</td>
                        <td>AH-102</td>
                        <td><a href="#">Edit</a> / <a href="#">Deactivate</a></td>
                    </tr>
                </tbody>
            </table>
        </section>

        <section class="form-section">
            <h2>Add/Edit Service</h2>
            <div class="form-group">
                <label for="service-name">Service Name</label>
                <input type="text" id="service-name" class="form-control" placeholder="e.g., Nursing">
            </div>
            <div class="form-group">
                <label for="service-code">Service Code (Optional)</label>
                <input type="text" id="service-code" class="form-control" placeholder="e.g., NRS-001">
            </div>
            <div class="form-actions">
                <button class="btn">Save Service</button>
                <button class="btn btn-secondary">Cancel</button>
            </div>
        </section>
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
    color: #333333;
    margin: 0;
    padding: 20px;
    box-sizing: border-box;
}

* { box-sizing: border-box; }

.wireframe-container {
    width: 100%;
    max-width: 960px;
    margin: 20px auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}

.header {
    padding-bottom: 20px;
    margin-bottom: 20px;
    border-bottom: 1px solid #CCCCCC;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

h1 { font-size: 24px; font-weight: bold; margin: 0; }
h2 { font-size: 20px; font-weight: bold; margin-top: 30px; margin-bottom: 15px; }

.btn {
    display: inline-block;
    padding: 10px 15px;
    border: none;
    background-color: #666666;
    color: #FFFFFF;
    text-align: center;
    font-size: 14px;
    cursor: pointer;
}

.btn-secondary {
    background-color: transparent;
    border: 1px solid #666666;
    color: #333333;
}

.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.form-control { width: 100%; padding: 8px; border: 1px solid #CCCCCC; background-color: #FFFFFF; font-size: 14px; }
.form-actions { margin-top: 20px; }

.wireframe-table { width: 100%; border-collapse: collapse; margin-top: 20px; }
.wireframe-table th, .wireframe-table td { border: 1px solid #CCCCCC; padding: 10px; text-align: left; }
.wireframe-table th { background-color: #E0E0E0; font-weight: bold; }
.wireframe-table td a { color: #333333; text-decoration: underline; }
.wireframe-table td a:hover { text-decoration: none; }

.form-section {
    margin-top: 40px;
    padding-top: 20px;
    border-top: 1px solid #CCCCCC;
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
            <button class="btn">Add New Region</button>
        </header>

        <section class="content">
            <h2>Existing Regions</h2>
            <table class="wireframe-table">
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
                        <td>NSW</td>
                        <td><a href="#">Edit</a> / <a href="#">Deactivate</a></td>
                    </tr>
                    <tr>
                        <td>VIC North</td>
                        <td>VIC</td>
                        <td><a href="#">Edit</a> / <a href="#">Deactivate</a></td>
                    </tr>
                    <tr>
                        <td>Campbelltown</td>
                        <td>SA</td>
                        <td><a href="#">Edit</a> / <a href="#">Deactivate</a></td>
                    </tr>
                </tbody>
            </table>
        </section>

        <section class="form-section">
            <h2>Add/Edit Region</h2>
            <div class="form-group">
                <label for="region-name">Region Name</label>
                <input type="text" id="region-name" class="form-control" placeholder="e.g., Sydney East">
            </div>
            <div class="form-group">
                <label for="region-code">Region Code or State (Optional)</label>
                <input type="text" id="region-code" class="form-control" placeholder="e.g., NSW">
            </div>
            <div class="form-actions">
                <button class="btn">Save Region</button>
                <button class="btn btn-secondary">Cancel</button>
            </div>
        </section>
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
    color: #333333;
    margin: 0;
    padding: 20px;
    box-sizing: border-box;
}

* { box-sizing: border-box; }

.wireframe-container {
    width: 100%;
    max-width: 960px;
    margin: 20px auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}

.header {
    padding-bottom: 20px;
    margin-bottom: 20px;
    border-bottom: 1px solid #CCCCCC;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

h1 { font-size: 24px; font-weight: bold; margin: 0; }
h2 { font-size: 20px; font-weight: bold; margin-top: 30px; margin-bottom: 15px; }

.btn {
    display: inline-block;
    padding: 10px 15px;
    border: none;
    background-color: #666666;
    color: #FFFFFF;
    text-align: center;
    font-size: 14px;
    cursor: pointer;
}

.btn-secondary {
    background-color: transparent;
    border: 1px solid #666666;
    color: #333333;
}

.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.form-control { width: 100%; padding: 8px; border: 1px solid #CCCCCC; background-color: #FFFFFF; font-size: 14px; }
.form-actions { margin-top: 20px; }

.wireframe-table { width: 100%; border-collapse: collapse; margin-top: 20px; }
.wireframe-table th, .wireframe-table td { border: 1px solid #CCCCCC; padding: 10px; text-align: left; }
.wireframe-table th { background-color: #E0E0E0; font-weight: bold; }
.wireframe-table td a { color: #333333; text-decoration: underline; }
.wireframe-table td a:hover { text-decoration: none; }

.form-section {
    margin-top: 40px;
    padding-top: 20px;
    border-top: 1px solid #CCCCCC;
}
```
---
### **Module: Admin: Provider Management**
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
            <button class="btn">Invite New Provider</button>
        </header>

        <section class="content">
            <h2>All Providers</h2>
            <table class="wireframe-table">
                <thead>
                    <tr>
                        <th>Company Name</th>
                        <th>Contact Email</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Healthy Homes Care</td>
                        <td>contact@hhc.com</td>
                        <td><span class="status-approved">Approved</span></td>
                        <td><a href="#">View</a> / <a href="#">Deactivate</a></td>
                    </tr>
                    <tr>
                        <td>Elite Nursing Co.</td>
                        <td>admin@elitenursing.com</td>
                        <td><span class="status-pending">Pending Approval</span></td>
                        <td><a href="#">View</a> / <a href="#">Approve</a> / <a href="#">Reject</a></td>
                    </tr>
                    <tr>
                        <td>Careforce One</td>
                        <td>info@careforce.com</td>
                        <td><span class="status-rejected">Rejected</span></td>
                        <td><a href="#">View</a> / <a href="#">Re-invite</a></td>
                    </tr>
                     <tr>
                        <td>Compassion Services</td>
                        <td>onboarding@compassion.com</td>
                        <td><span class="status-invited">Invited</span></td>
                        <td><a href="#">View</a> / <a href="#">Resend Invite</a></td>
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
/* CSS for Wireframe: Admin: Provider Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333333;
    margin: 0;
    padding: 20px;
    box-sizing: border-box;
}

* { box-sizing: border-box; }

.wireframe-container {
    width: 100%;
    max-width: 960px;
    margin: 20px auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}

.header {
    padding-bottom: 20px;
    margin-bottom: 20px;
    border-bottom: 1px solid #CCCCCC;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

h1 { font-size: 24px; font-weight: bold; margin: 0; }
h2 { font-size: 20px; font-weight: bold; margin-top: 30px; margin-bottom: 15px; }

.btn {
    display: inline-block;
    padding: 10px 15px;
    border: none;
    background-color: #666666;
    color: #FFFFFF;
    text-align: center;
    font-size: 14px;
    cursor: pointer;
}

.wireframe-table { width: 100%; border-collapse: collapse; margin-top: 20px; }
.wireframe-table th, .wireframe-table td { border: 1px solid #CCCCCC; padding: 10px; text-align: left; }
.wireframe-table th { background-color: #E0E0E0; font-weight: bold; }
.wireframe-table td a { color: #333333; text-decoration: underline; }
.wireframe-table td a:hover { text-decoration: none; }

/* --- Specific Module Styles --- */
.status-approved, .status-pending, .status-rejected, .status-invited {
    font-weight: bold;
    padding: 2px 6px;
    border: 1px solid #333333;
}
.status-approved { color: #333333; }
.status-pending { color: #333333; }
.status-rejected { color: #333333; }
.status-invited { color: #333333; }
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
    <title>Wireframe - Provider: Onboarding Form</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>Provider Onboarding</h1>
        </header>

        <section class="form-section">
            <h2>Company Details</h2>
            <div class="form-group">
                <label for="company-name">Company Name</label>
                <input type="text" id="company-name" class="form-control">
            </div>
            <div class="form-group">
                <label for="contact-person">Primary Contact Person</label>
                <input type="text" id="contact-person" class="form-control">
            </div>
             <div class="form-group">
                <label for="contact-email">Contact Email</label>
                <input type="email" id="contact-email" class="form-control">
            </div>
            <div class="form-group">
                <label for="contact-phone">Contact Phone</label>
                <input type="tel" id="contact-phone" class="form-control">
            </div>
        </section>

        <section class="form-section">
            <h2>Services & Regions</h2>
             <div class="form-group">
                <label>Services Offered</label>
                <div class="checkbox-group">
                    <label><input type="checkbox"> Nursing</label>
                    <label><input type="checkbox"> Personal Care</label>
                    <label><input type="checkbox"> Allied Health</label>
                </div>
            </div>
             <div class="form-group">
                <label>Service Regions</label>
                <div class="checkbox-group">
                    <label><input type="checkbox"> Sydney East</label>
                    <label><input type="checkbox"> VIC North</label>
                    <label><input type="checkbox"> Campbelltown</label>
                </div>
            </div>
        </section>
        
        <section class="form-section">
            <h2>Document Uploads</h2>
            <p>Please upload all required compliance documents.</p>
            <div class="document-upload">
                <label>Business License</label>
                <div class="upload-control">
                    <input type="text" class="form-control" placeholder="No file selected" readonly>
                    <button class="btn btn-secondary">Browse...</button>
                </div>
            </div>
             <div class="document-upload">
                <label>Insurance Certificate (Expiry: DD/MM/YYYY)</label>
                <div class="upload-control">
                    <input type="text" class="form-control" placeholder="No file selected" readonly>
                    <button class="btn btn-secondary">Browse...</button>
                </div>
            </div>
             <div class="document-upload">
                <label>Staff Certifications (Expiry: DD/MM/YYYY)</label>
                <div class="upload-control">
                    <input type="text" class="form-control" placeholder="No file selected" readonly>
                    <button class="btn btn-secondary">Browse...</button>
                </div>
            </div>
        </section>

        <div class="form-actions">
            <button class="btn">Submit for Approval</button>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Provider: Onboarding Form */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333333;
    margin: 0;
    padding: 20px;
    box-sizing: border-box;
}

* { box-sizing: border-box; }

.wireframe-container {
    width: 100%;
    max-width: 960px;
    margin: 20px auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}

.header { padding-bottom: 20px; margin-bottom: 20px; border-bottom: 1px solid #CCCCCC; }
h1 { font-size: 24px; font-weight: bold; margin: 0; }
h2 { font-size: 20px; font-weight: bold; margin-bottom: 15px; }

.btn {
    display: inline-block;
    padding: 10px 15px;
    border: none;
    background-color: #666666;
    color: #FFFFFF;
    text-align: center;
    font-size: 14px;
    cursor: pointer;
}
.btn-secondary { background-color: transparent; border: 1px solid #666666; color: #333333; }

.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.form-control { width: 100%; padding: 8px; border: 1px solid #CCCCCC; background-color: #FFFFFF; font-size: 14px; }
.form-actions { margin-top: 40px; text-align: right; }
.form-section { padding-bottom: 20px; margin-bottom: 20px; border-bottom: 1px solid #CCCCCC; }
.form-section:last-of-type { border-bottom: none; }

/* --- Specific Module Styles --- */
.checkbox-group label { display: block; margin-bottom: 5px; font-weight: normal; }
.document-upload { margin-bottom: 15px; }
.document-upload label { display: block; margin-bottom: 5px; font-weight: bold; }
.upload-control { display: flex; }
.upload-control .form-control { border-right: none; }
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
            <button class="btn">Add New User</button>
        </header>

        <section class="content">
            <h2>Existing Users</h2>
            <table class="wireframe-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>John Doe</td>
                        <td>john.doe@directcare.au</td>
                        <td>Admin</td>
                        <td><a href="#">Edit</a> / <a href="#">Deactivate</a></td>
                    </tr>
                    <tr>
                        <td>Jane Smith</td>
                        <td>jane.smith@directcare.au</td>
                        <td>Care Partner</td>
                        <td><a href="#">Edit</a> / <a href="#">Deactivate</a></td>
                    </tr>
                    <tr>
                        <td>Peter Jones</td>
                        <td>peter@hhc.com</td>
                        <td>Provider Admin</td>
                        <td><a href="#">Edit</a> / <a href="#">Deactivate</a></td>
                    </tr>
                    <tr>
                        <td>Alice Williams</td>
                        <td>finance@directcare.au</td>
                        <td>Finance</td>
                        <td><a href="#">Edit</a> / <a href="#">Deactivate</a></td>
                    </tr>
                </tbody>
            </table>
        </section>

        <section class="form-section">
            <h2>Add/Edit User</h2>
            <div class="form-group">
                <label for="user-name">Full Name</label>
                <input type="text" id="user-name" class="form-control">
            </div>
            <div class="form-group">
                <label for="user-email">Email Address</label>
                <input type="email" id="user-email" class="form-control">
            </div>
            <div class="form-group">
                <label for="user-role">Assign Role</label>
                <select id="user-role" class="form-control">
                    <option>Select a role...</option>
                    <option>Admin</option>
                    <option>Care Partner</option>
                    <option>Provider Admin</option>
                    <option>Provider Staff</option>
                    <option>Finance</option>
                </select>
            </div>
            <div class="form-actions">
                <button class="btn">Save User</button>
                <button class="btn btn-secondary">Cancel</button>
            </div>
        </section>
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
    color: #333333;
    margin: 0;
    padding: 20px;
    box-sizing: border-box;
}

* { box-sizing: border-box; }

.wireframe-container {
    width: 100%;
    max-width: 960px;
    margin: 20px auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}

.header {
    padding-bottom: 20px;
    margin-bottom: 20px;
    border-bottom: 1px solid #CCCCCC;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

h1 { font-size: 24px; font-weight: bold; margin: 0; }
h2 { font-size: 20px; font-weight: bold; margin-top: 30px; margin-bottom: 15px; }

.btn {
    display: inline-block;
    padding: 10px 15px;
    border: none;
    background-color: #666666;
    color: #FFFFFF;
    text-align: center;
    font-size: 14px;
    cursor: pointer;
}
.btn-secondary { background-color: transparent; border: 1px solid #666666; color: #333333; }

.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.form-control { width: 100%; padding: 8px; border: 1px solid #CCCCCC; background-color: #FFFFFF; font-size: 14px; }
.form-actions { margin-top: 20px; }

select.form-control {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23333' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
    background-repeat: no-repeat;
    background-position: right 8px center;
    background-size: 1em;
}

.wireframe-table { width: 100%; border-collapse: collapse; margin-top: 20px; }
.wireframe-table th, .wireframe-table td { border: 1px solid #CCCCCC; padding: 10px; text-align: left; }
.wireframe-table th { background-color: #E0E0E0; font-weight: bold; }
.wireframe-table td a { color: #333333; text-decoration: underline; }
.wireframe-table td a:hover { text-decoration: none; }

.form-section { margin-top: 40px; padding-top: 20px; border-top: 1px solid #CCCCCC; }
```
---
### **Module: Care Partner: New Service Booking**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Care Partner: New Service Booking</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>New Service Booking</h1>
        </header>

        <section class="form-section">
            <h2>Client Details</h2>
            <div class="form-group">
                <label for="client-name">Client Name</label>
                <input type="text" id="client-name" class="form-control" placeholder="Search existing or enter new...">
            </div>
            <div class="form-group">
                <label for="client-contact">Client Contact Info</label>
                <input type="text" id="client-contact" class="form-control">
            </div>
            <div class="form-group">
                <label for="client-address">Client Address</label>
                <textarea id="client-address" class="form-control" rows="3"></textarea>
            </div>
        </section>

        <section class="form-section">
            <h2>Booking Details</h2>
            <div class="service-item">
                <div class="form-group">
                    <label for="service-type-1">Service 1</label>
                    <select id="service-type-1" class="form-control">
                        <option>Select Service Type...</option>
                        <option>Nursing</option>
                        <option>Personal Care</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="service-region-1">Service Region</label>
                    <select id="service-region-1" class="form-control">
                        <option>Select Service Region...</option>
                        <option>Sydney East</option>
                        <option>VIC North</option>
                    </select>
                </div>
            </div>
            <button class="btn btn-secondary">[+] Add Another Service</button>
        </section>
        
        <section class="form-section">
            <h2>Provider Assignment</h2>
            <p>System suggestion: <strong>Healthy Homes Care</strong> (Compliant, available)</p>
            <div class="form-group">
                <label for="provider-assign">Assign Provider</label>
                <select id="provider-assign" class="form-control">
                    <option>Choose from suggested list or manually assign...</option>
                    <option>Healthy Homes Care</option>
                    <option>Elite Nursing Co.</option>
                </select>
            </div>
        </section>

        <div class="form-actions">
            <button class="btn">Create Booking & Generate PO</button>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Care Partner: New Service Booking */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333333;
    margin: 0;
    padding: 20px;
    box-sizing: border-box;
}

* { box-sizing: border-box; }

.wireframe-container {
    width: 100%;
    max-width: 960px;
    margin: 20px auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}

.header { padding-bottom: 20px; margin-bottom: 20px; border-bottom: 1px solid #CCCCCC; }
h1 { font-size: 24px; font-weight: bold; margin: 0; }
h2 { font-size: 20px; font-weight: bold; margin-bottom: 15px; }

.btn {
    display: inline-block;
    padding: 10px 15px;
    border: none;
    background-color: #666666;
    color: #FFFFFF;
    text-align: center;
    font-size: 14px;
    cursor: pointer;
}
.btn-secondary { background-color: transparent; border: 1px solid #666666; color: #333333; }

.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.form-control { width: 100%; padding: 8px; border: 1px solid #CCCCCC; background-color: #FFFFFF; font-size: 14px; }
.form-actions { margin-top: 40px; text-align: right; }
.form-section { padding-bottom: 20px; margin-bottom: 20px; border-bottom: 1px solid #CCCCCC; }
.form-section:last-of-type { border-bottom: none; }

select.form-control {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23333' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
    background-repeat: no-repeat;
    background-position: right 8px center;
    background-size: 1em;
}

/* --- Specific Module Styles --- */
.service-item {
    padding: 15px;
    border: 1px solid #CCCCCC;
    margin-bottom: 15px;
    background-color: #FFFFFF;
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
    <title>Wireframe - Care Partner: Booking Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>Booking Dashboard</h1>
            <button class="btn">Create New Booking</button>
        </header>

        <section class="filters">
            <div class="filter-group">
                <label for="filter-status">Status:</label>
                <select id="filter-status" class="form-control">
                    <option>All</option>
                    <option>Created</option>
                    <option>Assigned</option>
                    <option>In-Progress</option>
                    <option>Completed</option>
                </select>
            </div>
            <div class="filter-group">
                <label for="filter-provider">Provider:</label>
                <select id="filter-provider" class="form-control">
                    <option>All Providers</option>
                </select>
            </div>
            <div class="filter-group">
                <label>Date Range:</label>
                <input type="text" class="form-control" placeholder="DD/MM/YYYY - DD/MM/YYYY">
            </div>
        </section>

        <section class="content">
            <table class="wireframe-table">
                <thead>
                    <tr>
                        <th>Booking ID</th>
                        <th>Client Name</th>
                        <th>Assigned Provider</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>BK-00123</td>
                        <td>Robert Paulson</td>
                        <td>Healthy Homes Care</td>
                        <td>Completed</td>
                        <td><a href="#">View Details</a></td>
                    </tr>
                    <tr>
                        <td>BK-00124</td>
                        <td>Maria Garcia</td>
                        <td>Elite Nursing Co.</td>
                        <td>In-Progress</td>
                        <td><a href="#">View Details</a></td>
                    </tr>
                    <tr>
                        <td>BK-00125</td>
                        <td>Chen Wei</td>
                        <td>Healthy Homes Care</td>
                        <td>Assigned</td>
                        <td><a href="#">View Details</a> / <a href="#">Download Client QR</a></td>
                    </tr>
                    <tr>
                        <td>BK-00126</td>
                        <td>Emily Carter</td>
                        <td>-</td>
                        <td>Created</td>
                        <td><a href="#">View Details</a> / <a href="#">Assign Provider</a></td>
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
/* CSS for Wireframe: Care Partner: Booking Dashboard */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333333;
    margin: 0;
    padding: 20px;
    box-sizing: border-box;
}

* { box-sizing: border-box; }

.wireframe-container {
    width: 100%;
    max-width: 1100px;
    margin: 20px auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}

.header {
    padding-bottom: 20px;
    margin-bottom: 20px;
    border-bottom: 1px solid #CCCCCC;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

h1 { font-size: 24px; font-weight: bold; margin: 0; }

.btn {
    display: inline-block;
    padding: 10px 15px;
    border: none;
    background-color: #666666;
    color: #FFFFFF;
    text-align: center;
    font-size: 14px;
    cursor: pointer;
}

.form-control { width: 100%; padding: 8px; border: 1px solid #CCCCCC; background-color: #FFFFFF; font-size: 14px; }

select.form-control {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23333' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
    background-repeat: no-repeat;
    background-position: right 8px center;
    background-size: 1em;
}

.wireframe-table { width: 100%; border-collapse: collapse; margin-top: 20px; }
.wireframe-table th, .wireframe-table td { border: 1px solid #CCCCCC; padding: 10px; text-align: left; }
.wireframe-table th { background-color: #E0E0E0; font-weight: bold; }
.wireframe-table td a { color: #333333; text-decoration: underline; }
.wireframe-table td a:hover { text-decoration: none; }

/* --- Specific Module Styles --- */
.filters {
    display: flex;
    gap: 20px;
    margin-bottom: 20px;
    padding-bottom: 20px;
    border-bottom: 1px solid #CCCCCC;
}
.filter-group { flex: 1; }
.filter-group label { display: block; margin-bottom: 5px; font-weight: bold; }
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
    <title>Wireframe - Provider Admin: Booking Allocation</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>Booking Allocation</h1>
        </header>

        <section class="content">
            <h2>New & Unallocated Bookings</h2>
            
            <div class="booking-card">
                <div class="booking-details">
                    <h3>Booking BK-00125</h3>
                    <p><strong>Client:</strong> Chen Wei</p>
                    <p><strong>Service:</strong> Personal Care</p>
                    <p><strong>Date:</strong> 15 Oct 2025, 10:00 AM</p>
                </div>
                <div class="allocation-form">
                    <label>Allocate Staff (1 of 1 required)</label>
                    <div class="staff-allocation-item">
                        <select class="form-control">
                            <option>Select staff member...</option>
                            <option>Sarah Connor</option>
                            <option>Kyle Reese</option>
                        </select>
                        <button class="btn">[+]</button>
                    </div>
                    <button class="btn btn-primary">Allocate & Notify Staff</button>
                </div>
            </div>

            <div class="booking-card">
                <div class="booking-details">
                    <h3>Booking BK-00127</h3>
                    <p><strong>Client:</strong> David Kim</p>
                    <p><strong>Service:</strong> Nursing (2 staff required)</p>
                    <p><strong>Date:</strong> 16 Oct 2025, 02:00 PM</p>
                </div>
                <div class="allocation-form">
                    <label>Allocate Staff (0 of 2 required)</label>
                    <div class="staff-allocation-item">
                        <select class="form-control">
                            <option>Select staff member...</option>
                        </select>
                         <button class="btn">[+]</button>
                    </div>
                    <button class="btn btn-primary">Allocate & Notify Staff</button>
                </div>
            </div>
        </section>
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
    color: #333333;
    margin: 0;
    padding: 20px;
    box-sizing: border-box;
}

* { box-sizing: border-box; }

.wireframe-container {
    width: 100%;
    max-width: 960px;
    margin: 20px auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}

.header { padding-bottom: 20px; margin-bottom: 20px; border-bottom: 1px solid #CCCCCC; }
h1 { font-size: 24px; font-weight: bold; margin: 0; }
h2 { font-size: 20px; font-weight: bold; margin-bottom: 15px; }
h3 { font-size: 16px; font-weight: bold; margin: 0 0 10px 0; }

.btn {
    display: inline-block;
    padding: 10px 15px;
    border: none;
    background-color: #666666;
    color: #FFFFFF;
    text-align: center;
    font-size: 14px;
    cursor: pointer;
}

.form-control { width: 100%; padding: 8px; border: 1px solid #CCCCCC; background-color: #FFFFFF; font-size: 14px; }

select.form-control {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23333' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
    background-repeat: no-repeat;
    background-position: right 8px center;
    background-size: 1em;
}

/* --- Specific Module Styles --- */
.booking-card {
    background-color: #FFFFFF;
    border: 1px solid #CCCCCC;
    padding: 20px;
    margin-bottom: 20px;
    display: flex;
    justify-content: space-between;
    gap: 20px;
}
.booking-details { flex: 1; }
.booking-details p { margin: 5px 0; }
.allocation-form { flex: 1; }
.allocation-form label { display: block; margin-bottom: 5px; font-weight: bold; }
.allocation-form .btn-primary { margin-top: 10px; width: 100%; }
.staff-allocation-item { display: flex; gap: 5px; margin-bottom: 10px; }
.staff-allocation-item .form-control { flex-grow: 1; }
.staff-allocation-item .btn { padding: 8px; flex-shrink: 0; }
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
    <title>Wireframe - Provider Staff: Service Validation</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container mobile-view">
        <header class="header">
            <h1>Service Validation</h1>
            <p>Booking BK-00125 for Chen Wei</p>
        </header>

        <div class="validation-step">
            <h2>Step 1: Location Check-in</h2>
            <div class="image-placeholder map-placeholder">
                <span class="image-placeholder-text">[ Map View Placeholder ]</span>
            </div>
            <p class="status-message">Geo-location matches booking address. [check]</p>
        </div>

        <div class="validation-step">
            <h2>Step 2: Scan Booking QR Code</h2>
            <p>Please scan the booking-specific QR code you received.</p>
            <button class="btn btn-full">Upload / Scan Booking QR</button>
        </div>
        
        <div class="validation-step">
            <h2>Step 3: Scan Identity Proof</h2>
            <p>Please upload a photo of your staff ID for verification.</p>
            <button class="btn btn-full">Upload / Scan ID</button>
        </div>

        <div class="form-actions">
            <button class="btn btn-full">Submit Verification</button>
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
    background-color: #FFFFFF;
    color: #333333;
    margin: 0;
    padding: 20px;
    box-sizing: border-box;
}

* { box-sizing: border-box; }

.wireframe-container {
    width: 100%;
    margin: 20px auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}

.header { text-align: center; padding-bottom: 15px; margin-bottom: 20px; border-bottom: 1px solid #CCCCCC; }
h1 { font-size: 22px; font-weight: bold; margin: 0; }
h2 { font-size: 18px; font-weight: bold; margin-bottom: 10px; }
.header p { margin: 5px 0 0 0; }

.btn {
    display: inline-block;
    padding: 10px 15px;
    border: none;
    background-color: #666666;
    color: #FFFFFF;
    text-align: center;
    font-size: 16px;
    cursor: pointer;
}
.btn-full { width: 100%; }

.form-actions { margin-top: 30px; }

.image-placeholder {
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    width: 100%;
    height: 150px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
}
.image-placeholder::before, .image-placeholder::after {
    content: '';
    position: absolute;
    background-color: #999999;
    width: 1px;
    left: 50%;
    top: -50%;
    bottom: -50%;
    transform-origin: center;
}
.image-placeholder::before { transform: rotate(45deg); }
.image-placeholder::after { transform: rotate(-45deg); }
.image-placeholder-text { color: #666666; }

/* --- Specific Module Styles --- */
.mobile-view { max-width: 400px; }
.validation-step { margin-bottom: 30px; text-align: center; }
.validation-step p { margin: 10px 0; }
.map-placeholder { height: 200px; }
.status-message { font-weight: bold; }
```
---
### **Module: Admin/Finance: Reporting Dashboard**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin/Finance: Reporting Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>Reporting Dashboard</h1>
            <button class="btn">Export [PDF/CSV]</button>
        </header>

        <section class="filters">
            <div class="filter-group">
                <label for="filter-report">Report Type:</label>
                <select id="filter-report" class="form-control">
                    <option>Provider Booking Tracing</option>
                    <option>% On-Time Completion</option>
                </select>
            </div>
            <div class="filter-group">
                <label>Date Range:</label>
                <input type="text" class="form-control" placeholder="DD/MM/YYYY - DD/MM/YYYY">
            </div>
             <div class="filter-group">
                <label for="filter-provider">Provider:</label>
                <select id="filter-provider" class="form-control">
                    <option>All Providers</option>
                </select>
            </div>
        </section>

        <section class="reports-grid">
            <div class="report-widget">
                <h2>Provider Booking Tracing</h2>
                <div class="image-placeholder">
                    <span class="image-placeholder-text">[ Bar Chart: Bookings per Provider ]</span>
                </div>
            </div>
            <div class="report-widget">
                <h2>% On-Time Completion</h2>
                <div class="image-placeholder">
                    <span class="image-placeholder-text">[ Pie Chart: On-Time vs. Late ]</span>
                </div>
            </div>
            <div class="report-widget">
                <h2>Distance Deviation</h2>
                <div class="image-placeholder">
                    <span class="image-placeholder-text">[ Table: Avg. Distance from Scheduled Location ]</span>
                </div>
            </div>
            <div class="report-widget">
                <h2>Flagged Submissions</h2>
                <p>Late: 12 | Missed: 3 | Cancelled: 5</p>
                <div class="image-placeholder">
                    <span class="image-placeholder-text">[ List of Flagged Bookings ]</span>
                </div>
            </div>
        </section>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Admin/Finance: Reporting Dashboard */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333333;
    margin: 0;
    padding: 20px;
    box-sizing: border-box;
}

* { box-sizing: border-box; }

.wireframe-container {
    width: 100%;
    max-width: 1200px;
    margin: 20px auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}

.header {
    padding-bottom: 20px;
    margin-bottom: 20px;
    border-bottom: 1px solid #CCCCCC;
    display: flex;
    justify-content: space-between;
    align-items: center;
}
h1 { font-size: 24px; font-weight: bold; margin: 0; }
h2 { font-size: 18px; font-weight: bold; margin: 0 0 15px 0; }

.btn {
    display: inline-block;
    padding: 10px 15px;
    border: none;
    background-color: #666666;
    color: #FFFFFF;
    text-align: center;
    font-size: 14px;
    cursor: pointer;
}
.form-control { width: 100%; padding: 8px; border: 1px solid #CCCCCC; background-color: #FFFFFF; font-size: 14px; }
select.form-control {
    -webkit-appearance: none; -moz-appearance: none; appearance: none;
    background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23333' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
    background-repeat: no-repeat; background-position: right 8px center; background-size: 1em;
}

.image-placeholder {
    background-color: #E0E0E0; border: 1px solid #CCCCCC; width: 100%; height: 200px; position: relative;
    display: flex; align-items: center; justify-content: center; overflow: hidden;
}
.image-placeholder::before, .image-placeholder::after {
    content: ''; position: absolute; background-color: #999999; width: 1px;
    left: 50%; top: -50%; bottom: -50%; transform-origin: center;
}
.image-placeholder::before { transform: rotate(45deg); }
.image-placeholder::after { transform: rotate(-45deg); }
.image-placeholder-text { color: #666666; padding: 10px; text-align: center;}

/* --- Specific Module Styles --- */
.filters { display: flex; gap: 20px; margin-bottom: 20px; padding-bottom: 20px; border-bottom: 1px solid #CCCCCC; }
.filter-group { flex: 1; }
.filter-group label { display: block; margin-bottom: 5px; font-weight: bold; }

.reports-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.report-widget { background-color: #FFFFFF; border: 1px solid #CCCCCC; padding: 15px; }
.report-widget p { margin: 0 0 10px 0; font-size: 18px; }
```
---
### **Module: Admin: Role & Permission Management**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin: Role & Permission Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="wireframe-container">
        <header class="header">
            <h1>Role & Permission Management</h1>
        </header>

        <div class="rbac-layout">
            <aside class="role-list">
                <h2>Roles</h2>
                <ul>
                    <li class="active"><a href="#">Admin</a></li>
                    <li><a href="#">Care Partner</a></li>
                    <li><a href="#">Provider Admin</a></li>
                    <li><a href="#">Provider Staff</a></li>
                    <li><a href="#">Finance</a></li>
                </ul>
                <button class="btn btn-secondary">[+] Add New Role</button>
            </aside>
            <main class="permission-details">
                <h2>Permissions for: Care Partner</h2>
                <div class="permission-group">
                    <h3>Service Booking</h3>
                    <label><input type="checkbox" checked> Create Bookings</label>
                    <label><input type="checkbox" checked> View Own Bookings</label>
                    <label><input type="checkbox" checked> Update Bookings</label>
                    <label><input type="checkbox"> Delete Bookings</label>
                </div>
                 <div class="permission-group">
                    <h3>Provider Management</h3>
                    <label><input type="checkbox"> View Providers</label>
                    <label><input type="checkbox"> Onboard Providers</label>
                </div>
                 <div class="permission-group">
                    <h3>Reporting</h3>
                    <label><input type="checkbox"> View Basic Reports</label>
                    <label><input type="checkbox"> View Financial Reports</label>
                </div>
                <div class="form-actions">
                    <button class="btn">Save Permissions</button>
                </div>
            </main>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Admin: Role & Permission Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333333;
    margin: 0;
    padding: 20px;
    box-sizing: border-box;
}

* { box-sizing: border-box; }

.wireframe-container {
    width: 100%;
    max-width: 960px;
    margin: 20px auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}

.header { padding-bottom: 20px; margin-bottom: 20px; border-bottom: 1px solid #CCCCCC; }
h1 { font-size: 24px; font-weight: bold; margin: 0; }
h2 { font-size: 20px; font-weight: bold; margin: 0 0 15px 0; }
h3 { font-size: 16px; font-weight: bold; margin-bottom: 10px; }

.btn {
    display: inline-block;
    padding: 10px 15px;
    border: none;
    background-color: #666666;
    color: #FFFFFF;
    text-align: center;
    font-size: 14px;
    cursor: pointer;
}
.btn-secondary { background-color: transparent; border: 1px solid #666666; color: #333333; width: 100%; margin-top: 15px; }
.form-actions { margin-top: 30px; text-align: right; }

/* --- Specific Module Styles --- */
.rbac-layout { display: flex; gap: 20px; }
.role-list { width: 250px; flex-shrink: 0; }
.role-list ul { list-style: none; padding: 0; margin: 0; border: 1px solid #CCCCCC; background-color: #FFFFFF; }
.role-list li a { display: block; padding: 10px; text-decoration: none; color: #333333; border-bottom: 1px solid #CCCCCC; }
.role-list li:last-child a { border-bottom: none; }
.role-list li.active a { font-weight: bold; background-color: #E0E0E0; }
.role-list li a:hover { background-color: #F0F0F0; }

.permission-details { flex-grow: 1; }
.permission-group { margin-bottom: 20px; }
.permission-group label { display: block; margin-bottom: 8px; font-size: 14px; }
```