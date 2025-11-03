### Identified Modules:
- Admin: Service Management
- Admin: Region Management
- Admin: Provider Management Dashboard
- Provider: Onboarding Form
- Admin: Provider Verification Screen
- Admin: User Management
- Care Partner: New Service Booking Form
- Care Partner: Booking Details & Provider Assignment
- Provider Admin: Staff Allocation Dashboard
- Provider Staff: Service Validation (Mobile View)
- Reporting Dashboard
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
    <div class="container">
        <header class="module-header">
            <h1>Service Management</h1>
            <button class="btn-primary">[+] Add New Service</button>
        </header>

        <div class="content-box">
            <h2>Existing Services</h2>
            <table class="data-table">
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
                        <td><a href="#">Edit</a> | <a href="#">Deactivate</a></td>
                    </tr>
                    <tr>
                        <td>Personal Care</td>
                        <td>PC-002</td>
                        <td><a href="#">Edit</a> | <a href="#">Deactivate</a></td>
                    </tr>
                    <tr>
                        <td>Allied Health</td>
                        <td>AH-003</td>
                        <td><a href="#">Edit</a> | <a href="#">Deactivate</a></td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="content-box form-section">
            <h2>Add/Edit Service</h2>
            <form>
                <div class="form-group">
                    <label for="service-name">Service Name</label>
                    <input type="text" id="service-name" name="service-name" placeholder="e.g., Nursing">
                </div>
                <div class="form-group">
                    <label for="service-code">Service Code (Optional)</label>
                    <input type="text" id="service-code" name="service-code" placeholder="e.g., NRS-001">
                </div>
                <div class="form-actions">
                    <button type="submit" class="btn-primary">Save Service</button>
                    <button type="button" class="btn-secondary">Cancel</button>
                </div>
            </form>
        </div>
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
}
.container {
    width: 100%;
    max-width: 900px;
    margin: auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1, h2 {
    margin-top: 0;
}
a {
    color: #333;
}
a:hover {
    text-decoration: underline;
}

/* --- General Component Styles --- */
.btn-primary {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 14px;
}
.btn-secondary {
    background-color: #FFFFFF;
    color: #333;
    border: 1px solid #CCCCCC;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 14px;
}
.data-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 15px;
}
.data-table th, .data-table td {
    border: 1px solid #CCCCCC;
    padding: 8px;
    text-align: left;
}
.data-table th {
    background-color: #E0E0E0;
    font-weight: bold;
}
.form-group {
    margin-bottom: 15px;
}
.form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
}
.form-group input[type="text"] {
    width: 100%;
    padding: 8px;
    border: 1px solid #CCCCCC;
    box-sizing: border-box;
}
.form-actions {
    margin-top: 20px;
}

/* --- Module-Specific Styles --- */
.module-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.content-box {
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
    margin-bottom: 20px;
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
    <div class="container">
        <header class="module-header">
            <h1>Region Management</h1>
            <button class="btn-primary">[+] Add New Region</button>
        </header>

        <div class="content-box">
            <h2>Existing Regions</h2>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Region Name</th>
                        <th>Region Code</th>
                        <th>State Association</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Sydney East</td>
                        <td>SYD-E</td>
                        <td>NSW</td>
                        <td><a href="#">Edit</a> | <a href="#">Deactivate</a></td>
                    </tr>
                    <tr>
                        <td>VIC North</td>
                        <td>VIC-N</td>
                        <td>VIC</td>
                        <td><a href="#">Edit</a> | <a href="#">Deactivate</a></td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="content-box form-section">
            <h2>Add/Edit Region</h2>
            <form>
                <div class="form-group">
                    <label for="region-name">Region Name</label>
                    <input type="text" id="region-name" name="region-name" placeholder="e.g., Sydney East">
                </div>
                <div class="form-group">
                    <label for="region-code">Region Code (Optional)</label>
                    <input type="text" id="region-code" name="region-code" placeholder="e.g., SYD-E">
                </div>
                 <div class="form-group">
                    <label for="state-assoc">State Association (Optional)</label>
                    <input type="text" id="state-assoc" name="state-assoc" placeholder="e.g., NSW">
                </div>
                <div class="form-actions">
                    <button type="submit" class="btn-primary">Save Region</button>
                    <button type="button" class="btn-secondary">Cancel</button>
                </div>
            </form>
        </div>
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
}
.container {
    width: 100%;
    max-width: 900px;
    margin: auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1, h2 {
    margin-top: 0;
}
a {
    color: #333;
}
a:hover {
    text-decoration: underline;
}

/* --- General Component Styles --- */
.btn-primary {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 14px;
}
.btn-secondary {
    background-color: #FFFFFF;
    color: #333;
    border: 1px solid #CCCCCC;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 14px;
}
.data-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 15px;
}
.data-table th, .data-table td {
    border: 1px solid #CCCCCC;
    padding: 8px;
    text-align: left;
}
.data-table th {
    background-color: #E0E0E0;
    font-weight: bold;
}
.form-group {
    margin-bottom: 15px;
}
.form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
}
.form-group input[type="text"] {
    width: 100%;
    padding: 8px;
    border: 1px solid #CCCCCC;
    box-sizing: border-box;
}
.form-actions {
    margin-top: 20px;
}

/* --- Module-Specific Styles --- */
.module-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.content-box {
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
    margin-bottom: 20px;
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
    <div class="container">
        <header class="module-header">
            <h1>Provider Management</h1>
            <button class="btn-primary">[+] Invite New Provider</button>
        </header>

        <div class="content-box filters">
            <div class="filter-group">
                <label for="status-filter">Status:</label>
                <select id="status-filter">
                    <option>All</option>
                    <option>Approved</option>
                    <option>Pending Verification</option>
                    <option>Rejected</option>
                </select>
            </div>
            <div class="filter-group">
                <label for="search-filter">Search by Name:</label>
                <input type="text" id="search-filter" placeholder="Provider name...">
            </div>
            <button class="btn-secondary">Apply Filters</button>
        </div>

        <div class="content-box">
            <h2>All Providers</h2>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Company Name</th>
                        <th>Contact Email</th>
                        <th>Status</th>
                        <th>Onboarded Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>HealthCare Solutions Inc.</td>
                        <td>contact@hcs.com</td>
                        <td><span class="status-approved">Approved</span></td>
                        <td>2025-08-15</td>
                        <td><a href="#">View Details</a> | <a href="#">Deactivate</a></td>
                    </tr>
                    <tr>
                        <td>Wellness Partners</td>
                        <td>admin@wellness.com</td>
                        <td><span class="status-pending">Pending Verification</span></td>
                        <td>2025-08-20</td>
                        <td><a href="#">Verify</a></td>
                    </tr>
                    <tr>
                        <td>Mobile Medics</td>
                        <td>info@mobilemedics.au</td>
                        <td><span class="status-rejected">Rejected</span></td>
                        <td>2025-08-18</td>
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
/* CSS for Wireframe: Admin: Provider Management */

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
    max-width: 1100px;
    margin: auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1, h2 {
    margin-top: 0;
}
a {
    color: #333;
}
a:hover {
    text-decoration: underline;
}

/* --- General Component Styles --- */
.btn-primary {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 14px;
}
.btn-secondary {
    background-color: #FFFFFF;
    color: #333;
    border: 1px solid #CCCCCC;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 14px;
}
.data-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 15px;
}
.data-table th, .data-table td {
    border: 1px solid #CCCCCC;
    padding: 8px;
    text-align: left;
}
.data-table th {
    background-color: #E0E0E0;
    font-weight: bold;
}

/* --- Module-Specific Styles --- */
.module-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.content-box {
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
    margin-bottom: 20px;
}
.filters {
    display: flex;
    gap: 20px;
    align-items: center;
}
.filter-group label {
    margin-right: 5px;
}
.filter-group input, .filter-group select {
    padding: 8px;
    border: 1px solid #CCCCCC;
}
.status-approved, .status-pending, .status-rejected {
    padding: 3px 8px;
    font-weight: bold;
    font-size: 12px;
}
.status-approved { background-color: #D4EDDA; border: 1px solid #C3E6CB; } /* Simulating color with shades of gray */
.status-pending { background-color: #FFF3CD; border: 1px solid #FFEEBA; } /* Simulating color with shades of gray */
.status-rejected { background-color: #F8D7DA; border: 1px solid #F5C6CB; } /* Simulating color with shades of gray */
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
    <div class="container">
        <header class="module-header">
            <h1>Complete Your Onboarding</h1>
        </header>

        <form>
            <div class="content-box">
                <h2>Company Details</h2>
                <div class="form-group">
                    <label for="company-name">Company Name</label>
                    <input type="text" id="company-name" name="company-name">
                </div>
                <div class="form-group">
                    <label for="contact-email">Contact Email</label>
                    <input type="text" id="contact-email" name="contact-email">
                </div>
                 <div class="form-group">
                    <label for="address">Address</label>
                    <input type="text" id="address" name="address">
                </div>
            </div>

            <div class="content-box">
                <h2>Services & Regions</h2>
                 <div class="form-group">
                    <label for="services">Services Offered (select multiple)</label>
                    <select id="services" name="services" multiple size="4">
                        <option>Nursing</option>
                        <option>Personal Care</option>
                        <option>Allied Health</option>
                    </select>
                </div>
                 <div class="form-group">
                    <label for="regions">Service Regions (select multiple)</label>
                    <select id="regions" name="regions" multiple size="4">
                        <option>Sydney East</option>
                        <option>VIC North</option>
                    </select>
                </div>
            </div>

            <div class="content-box">
                <h2>Document Uploads</h2>
                <p>Please upload all required compliance documents.</p>
                <div class="form-group">
                    <label for="doc-license">Business License</label>
                    <input type="file" id="doc-license" name="doc-license">
                </div>
                <div class="form-group">
                    <label for="doc-insurance">Insurance Certificate</label>
                    <input type="file" id="doc-insurance" name="doc-insurance">
                </div>
                <div class="form-group">
                    <label for="doc-other">Other Certificates</label>
                    <input type="file" id="doc-other" name="doc-other">
                </div>
            </div>

            <div class="form-actions-main">
                <button type="submit" class="btn-primary">Submit for Verification</button>
            </div>
        </form>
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
h1, h2 {
    margin-top: 0;
}

/* --- General Component Styles --- */
.btn-primary {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 16px;
}
.form-group {
    margin-bottom: 15px;
}
.form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
}
.form-group input[type="text"], .form-group select {
    width: 100%;
    padding: 8px;
    border: 1px solid #CCCCCC;
    box-sizing: border-box;
}
.form-group input[type="file"] {
    width: 100%;
    border: 1px solid #CCCCCC;
    padding: 5px;
}

/* --- Module-Specific Styles --- */
.module-header {
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
    text-align: center;
}
.content-box {
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
    margin-bottom: 20px;
}
.form-actions-main {
    text-align: right;
    margin-top: 20px;
}
```
---
### **Module: Admin: Provider Verification Screen**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin: Provider Verification</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header class="module-header">
            <h1>Verify Provider: Wellness Partners</h1>
        </header>

        <div class="verification-layout">
            <div class="content-box provider-details">
                <h2>Provider Details</h2>
                <p><strong>Company Name:</strong> Wellness Partners</p>
                <p><strong>Contact Email:</strong> admin@wellness.com</p>
                <p><strong>Address:</strong> 123 Health St, Melbourne VIC 3000</p>
                <p><strong>Services:</strong> Nursing, Personal Care</p>
                <p><strong>Regions:</strong> VIC North</p>
            </div>

            <div class="content-box document-review">
                <h2>Documents for Review</h2>
                <ul class="document-list">
                    <li>
                        <span>Business License.pdf</span>
                        <div class="doc-actions">
                            <a href="#">View</a>
                        </div>
                    </li>
                    <li>
                        <span>Insurance_Cert.pdf</span>
                         <div class="doc-actions">
                            <a href="#">View</a>
                        </div>
                    </li>
                    <li>
                        <span>Missing Document: Police Check</span>
                         <div class="doc-actions">
                            <span>[!] Missing</span>
                        </div>
                    </li>
                </ul>
                <div class="form-group">
                    <label for="rejection-reason">Rejection/Resubmission Reason (if applicable)</label>
                    <textarea id="rejection-reason" rows="3"></textarea>
                </div>
            </div>
        </div>

        <div class="form-actions-main">
            <button class="btn-primary btn-approve">Approve Provider</button>
            <button class="btn-reject">Reject (Request Resubmission)</button>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Admin: Provider Verification */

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
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1, h2 {
    margin-top: 0;
}
a {
    color: #333;
}
a:hover {
    text-decoration: underline;
}

/* --- General Component Styles --- */
.btn-primary {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 14px;
}
.content-box {
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
    margin-bottom: 20px;
}
.form-group {
    margin-bottom: 15px;
}
.form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
}
.form-group textarea {
    width: 100%;
    padding: 8px;
    border: 1px solid #CCCCCC;
    box-sizing: border-box;
}

/* --- Module-Specific Styles --- */
.module-header {
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.verification-layout {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
}
.provider-details p {
    margin: 5px 0 10px;
}
.document-list {
    list-style: none;
    padding: 0;
}
.document-list li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    border: 1px solid #CCCCCC;
    margin-bottom: 10px;
}
.form-actions-main {
    text-align: right;
    margin-top: 10px;
    padding-top: 20px;
    border-top: 1px solid #CCCCCC;
}
.btn-approve { background-color: #3a5e3a; } /* Simulated green */
.btn-reject { background-color: #8B0000; color: #FFFFFF; border: none; padding: 10px 15px; cursor: pointer; } /* Simulated red */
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
    <div class="container">
        <header class="module-header">
            <h1>User Management</h1>
            <button class="btn-primary">[+] Create New User</button>
        </header>

        <div class="content-box">
            <h2>System Users</h2>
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
                        <td>john.doe@directcare.com.au</td>
                        <td>Admin</td>
                        <td>Active</td>
                        <td><a href="#">Edit</a> | <a href="#">Deactivate</a></td>
                    </tr>
                    <tr>
                        <td>Jane Smith</td>
                        <td>jane.s@directcare.com.au</td>
                        <td>Care Partner</td>
                        <td>Active</td>
                        <td><a href="#">Edit</a> | <a href="#">Deactivate</a></td>
                    </tr>
                    <tr>
                        <td>Peter Jones</td>
                        <td>peter@hcs.com</td>
                        <td>Provider Admin</td>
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
/* CSS for Wireframe: Admin: User Management */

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
    max-width: 900px;
    margin: auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1, h2 {
    margin-top: 0;
}
a {
    color: #333;
}
a:hover {
    text-decoration: underline;
}

/* --- General Component Styles --- */
.btn-primary {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 14px;
}
.data-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 15px;
}
.data-table th, .data-table td {
    border: 1px solid #CCCCCC;
    padding: 8px;
    text-align: left;
}
.data-table th {
    background-color: #E0E0E0;
    font-weight: bold;
}

/* --- Module-Specific Styles --- */
.module-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.content-box {
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
    margin-bottom: 20px;
}
```
---
### **Module: Care Partner: New Service Booking Form**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - New Service Booking</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header class="module-header">
            <h1>Create New Service Booking</h1>
        </header>

        <form>
            <div class="content-box">
                <h2>Client Details</h2>
                <div class="form-group">
                    <label for="client-name">Client Name</label>
                    <input type="text" id="client-name" name="client-name" placeholder="Search or enter new client...">
                </div>
                <div class="form-group">
                    <label for="client-address">Client Address</label>
                    <input type="text" id="client-address" name="client-address">
                </div>
            </div>

            <div class="content-box" id="services-container">
                <h2>Service Details</h2>
                <div class="service-item">
                    <div class="form-group">
                        <label>Service Type</label>
                        <select>
                            <option>-- Select Service --</option>
                            <option>Nursing</option>
                            <option>Personal Care</option>
                        </select>
                    </div>
                     <div class="form-group">
                        <label>Service Date & Time</label>
                        <input type="text" placeholder="YYYY-MM-DD HH:MM">
                    </div>
                </div>
            </div>
            <button type="button" class="btn-secondary">Add Another Service</button>

            <div class="form-actions-main">
                <button type="submit" class="btn-primary">Create Booking & Generate PO</button>
            </div>
        </form>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: New Service Booking */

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
h1, h2 {
    margin-top: 0;
}

/* --- General Component Styles --- */
.btn-primary {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 16px;
}
.btn-secondary {
    background-color: #FFFFFF;
    color: #333;
    border: 1px solid #CCCCCC;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 14px;
}
.form-group {
    margin-bottom: 15px;
}
.form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
}
.form-group input[type="text"], .form-group select {
    width: 100%;
    padding: 8px;
    border: 1px solid #CCCCCC;
    box-sizing: border-box;
}

/* --- Module-Specific Styles --- */
.module-header {
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.content-box {
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
    margin-bottom: 20px;
}
.service-item {
    border-bottom: 1px solid #E0E0E0;
    padding-bottom: 15px;
    margin-bottom: 15px;
}
.service-item:last-child {
    border-bottom: none;
    margin-bottom: 0;
}
.form-actions-main {
    text-align: right;
    margin-top: 20px;
}
```
---
### **Module: Care Partner: Booking Details & Provider Assignment**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Booking Details</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header class="module-header">
            <h1>Booking Details - ID: BK-1024</h1>
            <span class="status-badge">Status: Awaiting Assignment</span>
        </header>

        <div class="content-box">
            <h2>Booking Summary</h2>
            <p><strong>Client:</strong> Alice Williams</p>
            <p><strong>Service:</strong> Personal Care</p>
            <p><strong>Date:</strong> 2025-09-15 at 10:00 AM</p>
            <p><strong>Purchase Order:</strong> PO-98765</p>
        </div>

        <div class="content-box qr-section">
             <h2>Client QR Code</h2>
             <div class="qr-placeholder-wrapper">
                <div class="image-placeholder qr-placeholder"></div>
             </div>
             <button class="btn-secondary">Download QR Code</button>
        </div>

        <div class="content-box">
            <h2>Provider Assignment</h2>
            <div class="assignment-section">
                <h3>System Suggested Providers</h3>
                <ul class="provider-list">
                    <li>HealthCare Solutions Inc. (Compliant, Available) <button class="btn-small">Assign</button></li>
                    <li>CareFirst Group (Compliant, Available) <button class="btn-small">Assign</button></li>
                </ul>
            </div>
            <div class="assignment-section">
                <h3>Manual Assignment</h3>
                <div class="form-group">
                    <label for="provider-search">Search for a provider</label>
                    <input type="text" id="provider-search" placeholder="Type provider name...">
                </div>
                <button class="btn-primary">Assign Manually</button>
            </div>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Booking Details */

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
h1, h2, h3 {
    margin-top: 0;
}
.image-placeholder {
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    width: 100%;
    height: 150px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
}
.image-placeholder::before, .image-placeholder::after {
    content: '';
    position: absolute;
    top: 0; left: 50%;
    width: 1px;
    height: 100%;
    background-color: #999;
}
.image-placeholder::before { transform: rotate(45deg); }
.image-placeholder::after { transform: rotate(-45deg); }


/* --- General Component Styles --- */
.btn-primary {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 14px;
}
.btn-secondary {
    background-color: #FFFFFF;
    color: #333;
    border: 1px solid #CCCCCC;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 14px;
}
.form-group {
    margin-bottom: 15px;
}
.form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
}
.form-group input[type="text"] {
    width: 100%;
    padding: 8px;
    border: 1px solid #CCCCCC;
    box-sizing: border-box;
}

/* --- Module-Specific Styles --- */
.module-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.status-badge {
    background-color: #E0E0E0;
    padding: 5px 10px;
    border: 1px solid #CCCCCC;
}
.content-box {
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
    margin-bottom: 20px;
}
.qr-section { text-align: center; }
.qr-placeholder-wrapper {
    max-width: 150px;
    margin: 0 auto 15px auto;
}
.qr-placeholder { height: 150px; }
.assignment-section {
    margin-top: 20px;
    padding-top: 20px;
    border-top: 1px solid #E0E0E0;
}
.provider-list {
    list-style: none;
    padding: 0;
}
.provider-list li {
    display: flex;
    justify-content: space-between;
    padding: 10px;
    border: 1px solid #CCCCCC;
    margin-bottom: 5px;
}
.btn-small {
    padding: 5px 8px;
    font-size: 12px;
    background-color: #666;
    color: #fff;
    border: none;
}
```
---
### **Module: Provider Admin: Staff Allocation Dashboard**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Staff Allocation</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header class="module-header">
            <h1>Incoming Bookings</h1>
        </header>

        <div class="content-box">
            <h2>New & Unallocated Bookings</h2>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Booking ID</th>
                        <th>Client Name</th>
                        <th>Service</th>
                        <th>Date & Time</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>BK-1024</td>
                        <td>Alice Williams</td>
                        <td>Personal Care</td>
                        <td>2025-09-15 10:00</td>
                        <td><a href="#">Allocate Staff</a></td>
                    </tr>
                    <tr>
                        <td>BK-1025</td>
                        <td>Bob Johnson</td>
                        <td>Nursing</td>
                        <td>2025-09-16 14:00</td>
                        <td><a href="#">Allocate Staff</a></td>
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
/* CSS for Wireframe: Staff Allocation Dashboard */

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
    max-width: 900px;
    margin: auto;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1, h2 {
    margin-top: 0;
}
a {
    color: #333;
}
a:hover {
    text-decoration: underline;
}

/* --- General Component Styles --- */
.data-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 15px;
}
.data-table th, .data-table td {
    border: 1px solid #CCCCCC;
    padding: 8px;
    text-align: left;
}
.data-table th {
    background-color: #E0E0E0;
    font-weight: bold;
}

/* --- Module-Specific Styles --- */
.module-header {
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.content-box {
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
    margin-bottom: 20px;
}
```
---
### **Module: Provider Staff: Service Validation (Mobile View)**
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
        <div class="content-box step-card">
            <header class="step-header">
                <h2>Service Check-in: Step 1/3</h2>
            </header>
            <p class="instruction">Scan the QR code at the client's location to verify your arrival.</p>
            <p class="geo-info">[i] Your location will be captured for validation.</p>
            <button class="btn-primary btn-full">[camera] Scan Client QR Code</button>
        </div>

        <!-- Step 2: Upload Booking QR -->
        <div class="content-box step-card">
            <header class="step-header">
                <h2>Service Check-in: Step 2/3</h2>
            </header>
            <p class="instruction">Upload the booking-specific QR code sent to you via Email/SMS.</p>
            <div class="validation-message">
                [✓] Location Matched: 123 Health St
            </div>
            <button class="btn-primary btn-full">[upload] Upload Booking QR</button>
        </div>

        <!-- Step 3: Upload ID -->
        <div class="content-box step-card">
            <header class="step-header">
                <h2>Service Check-in: Step 3/3</h2>
            </header>
            <p class="instruction">Upload a photo of your identity proof to confirm you are the assigned staff member.</p>
            <div class="validation-message">
                [✓] Booking Details Matched
            </div>
            <button class="btn-primary btn-full">[upload] Upload ID Proof</button>
            <button class="btn-secondary btn-full">Submit & Start Service</button>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Service Validation (Mobile View) */

/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
}

/* --- General Component Styles --- */
.btn-primary {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 12px 15px;
    cursor: pointer;
    font-size: 16px;
    font-weight: bold;
}
.btn-secondary {
    background-color: #FFFFFF;
    color: #333;
    border: 1px solid #CCCCCC;
    padding: 12px 15px;
    cursor: pointer;
    font-size: 16px;
    margin-top: 10px;
}
.btn-full {
    width: 100%;
}
.content-box {
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
    margin-bottom: 20px;
}

/* --- Module-Specific Styles --- */
.mobile-container {
    max-width: 400px;
    margin: auto;
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 15px;
}
.step-card {
    text-align: center;
}
.step-header {
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 10px;
    margin-bottom: 15px;
}
.step-header h2 {
    font-size: 18px;
    margin: 0;
}
.instruction {
    font-size: 14px;
    margin-bottom: 20px;
}
.geo-info {
    font-size: 12px;
    color: #666;
    margin-bottom: 20px;
}
.validation-message {
    font-size: 14px;
    padding: 10px;
    border: 1px solid #CCCCCC;
    background-color: #E0E0E0;
    margin-bottom: 20px;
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
    <div class="container">
        <header class="module-header">
            <h1>Reporting Dashboard</h1>
            <button class="btn-primary">Export to CSV</button>
        </header>

        <div class="content-box filters">
            <div class="filter-group">
                <label for="report-type">Report Type:</label>
                <select id="report-type">
                    <option>Provider Booking Tracing</option>
                    <option>% of On-time Completion</option>
                    <option>Bookings Outside Configured Time</option>
                </select>
            </div>
            <div class="filter-group">
                <label for="date-range">Date Range:</label>
                <input type="text" id="date-range" value="Last 30 Days">
            </div>
            <button class="btn-secondary">Generate Report</button>
        </div>

        <div class="content-box">
            <h2>Provider Booking Tracing</h2>
            <div class="chart-placeholder image-placeholder">
                <span class="placeholder-text">Chart: Bookings per Provider</span>
            </div>
        </div>

        <div class="content-box">
            <h2>Detailed Data</h2>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Provider</th>
                        <th>Bookings Allocated</th>
                        <th>Services</th>
                        <th>Regions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>HealthCare Solutions Inc.</td>
                        <td>45</td>
                        <td>Nursing, Personal Care</td>
                        <td>VIC North</td>
                    </tr>
                    <tr>
                        <td>CareFirst Group</td>
                        <td>32</td>
                        <td>Allied Health</td>
                        <td>Sydney East</td>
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
/* CSS for Wireframe: Reporting Dashboard */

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
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1, h2 {
    margin-top: 0;
}
.image-placeholder {
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    width: 100%;
    height: 150px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #666;
    font-size: 18px;
    font-weight: bold;
}
.image-placeholder::before, .image-placeholder::after {
    content: '';
    position: absolute;
    top: 0; left: 50%;
    width: 1px;
    height: 100%;
    background-color: #999;
}
.image-placeholder::before { transform: rotate(45deg); }
.image-placeholder::after { transform: rotate(-45deg); }


/* --- General Component Styles --- */
.btn-primary {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 14px;
}
.btn-secondary {
    background-color: #FFFFFF;
    color: #333;
    border: 1px solid #CCCCCC;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 14px;
}
.data-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 15px;
}
.data-table th, .data-table td {
    border: 1px solid #CCCCCC;
    padding: 8px;
    text-align: left;
}
.data-table th {
    background-color: #E0E0E0;
    font-weight: bold;
}

/* --- Module-Specific Styles --- */
.module-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.content-box {
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
    margin-bottom: 20px;
}
.filters {
    display: flex;
    gap: 20px;
    align-items: center;
}
.filter-group label {
    margin-right: 5px;
}
.filter-group input, .filter-group select {
    padding: 8px;
    border: 1px solid #CCCCCC;
}
.chart-placeholder {
    height: 250px;
}
.placeholder-text {
    z-index: 1; /* To appear above the cross lines */
}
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
    <title>Wireframe - Role & Permission Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header class="module-header">
            <h1>Role & Permission Management</h1>
        </header>

        <div class="rbac-layout">
            <div class="content-box role-list-panel">
                <h2>Roles</h2>
                <ul class="role-list">
                    <li class="active">Admin</li>
                    <li>Care Partner</li>
                    <li>Provider Admin</li>
                    <li>Finance</li>
                </ul>
                <button class="btn-secondary btn-full">[+] Add New Role</button>
            </div>

            <div class="content-box permission-panel">
                <h2>Permissions for: Care Partner</h2>
                <div class="permission-group">
                    <h3>Service Booking</h3>
                    <label><input type="checkbox" checked> Create Bookings</label>
                    <label><input type="checkbox" checked> View Own Bookings</label>
                    <label><input type="checkbox" checked> Assign Providers</label>
                    <label><input type="checkbox"> Delete Bookings</label>
                </div>
                <div class="permission-group">
                    <h3>Provider Management</h3>
                    <label><input type="checkbox"> View Providers</label>
                    <label><input type="checkbox"> Onboard Providers</label>
                    <label><input type="checkbox"> Approve/Reject Providers</label>
                </div>
                <div class="permission-group">
                    <h3>Reporting</h3>
                    <label><input type="checkbox" checked> View Basic Reports</label>
                    <label><input type="checkbox"> View Financial Reports</label>
                </div>
                 <div class="form-actions">
                    <button class="btn-primary">Save Permissions</button>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Role & Permission Management */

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
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
h1, h2, h3 {
    margin-top: 0;
}

/* --- General Component Styles --- */
.btn-primary {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 14px;
}
.btn-secondary {
    background-color: #FFFFFF;
    color: #333;
    border: 1px solid #CCCCCC;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 14px;
}
.btn-full {
    width: 100%;
    margin-top: 15px;
}
.content-box {
    border: 1px solid #CCCCCC;
    padding: 20px;
    background-color: #FFFFFF;
}
.form-actions {
    margin-top: 20px;
    padding-top: 20px;
    border-top: 1px solid #E0E0E0;
}

/* --- Module-Specific Styles --- */
.module-header {
    border-bottom: 1px solid #CCCCCC;
    padding-bottom: 15px;
    margin-bottom: 20px;
}
.rbac-layout {
    display: grid;
    grid-template-columns: 250px 1fr;
    gap: 20px;
    align-items: start;
}
.role-list {
    list-style: none;
    padding: 0;
    margin: 15px 0;
}
.role-list li {
    padding: 10px;
    border: 1px solid #CCCCCC;
    margin-bottom: -1px;
    cursor: pointer;
}
.role-list li.active {
    background-color: #E0E0E0;
    font-weight: bold;
}
.permission-group {
    margin-bottom: 20px;
}
.permission-group h3 {
    font-size: 16px;
    border-bottom: 1px solid #E0E0E0;
    padding-bottom: 5px;
    margin-bottom: 10px;
}
.permission-group label {
    display: block;
    margin-bottom: 8px;
}
```