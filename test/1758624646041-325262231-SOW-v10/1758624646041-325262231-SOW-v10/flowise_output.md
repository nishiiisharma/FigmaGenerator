Requirement Analysis:
*   **Main Goals:** To create a secure, centralized platform for Direct Care Australia (DCA) to manage the onboarding, compliance, and lifecycle of third-party service providers. The system aims to streamline service booking, ensure service delivery verification through QR codes and geo-location, and provide accurate data for reporting and financial integration.
*   **User Roles:**
    *   **Admin (DCA):** Manages master data (Services, Regions), invites and verifies providers, manages all user accounts and roles, and views comprehensive reports.
    *   **Care Partner (DCA Staff):** Creates and manages service bookings for clients, assigns providers to bookings, and tracks booking status.
    *   **Provider Admin:** Completes the company's onboarding process, uploads compliance documents, views bookings assigned to their company, and allocates their staff to specific bookings.
    *   **Provider Staff:** Receives booking allocations, travels to client locations, and uses a web-based flow to scan QR codes and upload proof to verify service delivery.
    *   **Finance (DCA):** Accesses and views financial and performance reports.
*   **Key User Actions:**
    *   **Admin:** Add/edit/delete services and regions, invite/approve/reject/deactivate providers, verify documents, create/edit/delete users, assign roles, view reports.
    *   **Care Partner:** Create booking requests, add multiple services to a booking, assign a provider (manually or from a suggested list), download client-specific QR codes.
    *   **Provider Admin:** Fill out onboarding form, upload documents, view assigned bookings, assign staff to bookings.
    *   **Provider Staff:** Receive booking notifications, scan client QR code, scan/upload booking-specific QR code, upload identity proof, submit service validation.
*   **Core Features & Data:**
    *   **Master Data Management:** Lists of services and regions.
    *   **Provider Onboarding:** A workflow for provider registration, document submission, and admin verification, including expiry reminders.
    *   **User Management & RBAC:** Creating users and assigning permissions based on roles.
    *   **Service Booking:** A form to capture client and service details, which generates a Purchase Order (PO) and a client-specific QR code.
    *   **Provider Assignment:** A system to suggest and manually assign compliant providers to bookings.
    *   **Staff Allocation:** An interface for Provider Admins to assign their staff to jobs.
    *   **Service Validation:** A mobile-web workflow using QR code scanning and geo-location to confirm service delivery.
    *   **Reporting:** A dashboard with filterable and exportable reports on provider performance, booking completion, and other key metrics.

Identified Modules:
*   Admin - Service Management
*   Admin - Region Management
*   Admin - Provider Management Dashboard
*   Admin - Provider Onboarding Review
*   Care Partner - Service Booking Creation
*   Care Partner - Booking Details & Provider Assignment
*   Provider Admin - Booking & Staff Allocation
*   Provider Staff - Service Validation Flow
*   Reporting Dashboard

### **Module: Admin - Service Management**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin - Service Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="main-container">
        <header class="header">
            <h1>Admin Portal</h1>
            <nav>
                <span>[user_icon] admin@directcare.com</span>
            </nav>
        </header>

        <main class="content-area">
            <div class="page-header">
                <h2>Manage Services</h2>
                <button class="btn-primary">Add New Service</button>
            </div>

            <div class="data-table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Service Name</th>
                            <th>Service Code/Category</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Nursing</td>
                            <td>NRS-01</td>
                            <td>Active</td>
                            <td><a href="#">Edit</a> | <a href="#">Deactivate</a></td>
                        </tr>
                        <tr>
                            <td>Personal Care</td>
                            <td>PC-05</td>
                            <td>Active</td>
                            <td><a href="#">Edit</a> | <a href="#">Deactivate</a></td>
                        </tr>
                        <tr>
                            <td>Allied Health</td>
                            <td>AH-02</td>
                            <td>Inactive</td>
                            <td><a href="#">Edit</a> | <a href="#">Activate</a></td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div class="form-container">
                <h3>Add/Edit Service</h3>
                <form>
                    <div class="form-group">
                        <label for="service-name">Service Name</label>
                        <input type="text" id="service-name" name="service-name" placeholder="e.g., Nursing">
                    </div>
                    <div class="form-group">
                        <label for="service-code">Service Code (Optional)</label>
                        <input type="text" id="service-code" name="service-code" placeholder="e.g., NRS-01">
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn-primary">Save Service</button>
                        <button type="button" class="btn-secondary">Cancel</button>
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
/* CSS for Wireframe: Admin - Service Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333333;
    margin: 0;
    padding: 20px;
}

h1, h2, h3 {
    margin: 0 0 10px 0;
    font-weight: bold;
}

a {
    color: #333333;
}
a:hover {
    text-decoration: underline;
}

/* --- General Component Styles --- */
.main-container {
    width: 100%;
    max-width: 1200px;
    margin: auto;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
}

.header {
    padding: 20px;
    background-color: #F5F5F5;
    border-bottom: 1px solid #CCCCCC;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.content-area {
    padding: 20px;
}

.page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 1px solid #CCCCCC;
}

.btn-primary {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 14px;
}

.btn-secondary {
    background-color: #F5F5F5;
    color: #333333;
    border: 1px solid #CCCCCC;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 14px;
}

.data-table-container {
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
    padding: 15px;
    margin-bottom: 30px;
}

table {
    width: 100%;
    border-collapse: collapse;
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

.form-container {
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
    padding: 20px;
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

.form-actions button {
    margin-right: 10px;
}
```

### **Module: Admin - Region Management**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin - Region Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="main-container">
        <header class="header">
            <h1>Admin Portal</h1>
            <nav>
                <span>[user_icon] admin@directcare.com</span>
            </nav>
        </header>

        <main class="content-area">
            <div class="page-header">
                <h2>Manage Regions</h2>
                <button class="btn-primary">Add New Region</button>
            </div>

            <div class="data-table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Region Name</th>
                            <th>Region Code/State</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Sydney East</td>
                            <td>SYD-E</td>
                            <td>Active</td>
                            <td><a href="#">Edit</a> | <a href="#">Deactivate</a></td>
                        </tr>
                        <tr>
                            <td>VIC North</td>
                            <td>VIC-N</td>
                            <td>Active</td>
                            <td><a href="#">Edit</a> | <a href="#">Deactivate</a></td>
                        </tr>
                        <tr>
                            <td>Campbelltown SA</td>
                            <td>SA-CAMP</td>
                            <td>Active</td>
                            <td><a href="#">Edit</a> | <a href="#">Deactivate</a></td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div class="form-container">
                <h3>Add/Edit Region</h3>
                <form>
                    <div class="form-group">
                        <label for="region-name">Region Name</label>
                        <input type="text" id="region-name" name="region-name" placeholder="e.g., Sydney East">
                    </div>
                    <div class="form-group">
                        <label for="region-code">Region Code (Optional)</label>
                        <input type="text" id="region-code" name="region-code" placeholder="e.g., SYD-E">
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn-primary">Save Region</button>
                        <button type="button" class="btn-secondary">Cancel</button>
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
/* CSS for Wireframe: Admin - Region Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333333;
    margin: 0;
    padding: 20px;
}

h1, h2, h3 {
    margin: 0 0 10px 0;
    font-weight: bold;
}

a {
    color: #333333;
}
a:hover {
    text-decoration: underline;
}

/* --- General Component Styles --- */
.main-container {
    width: 100%;
    max-width: 1200px;
    margin: auto;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
}

.header {
    padding: 20px;
    background-color: #F5F5F5;
    border-bottom: 1px solid #CCCCCC;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.content-area {
    padding: 20px;
}

.page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 1px solid #CCCCCC;
}

.btn-primary {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 14px;
}

.btn-secondary {
    background-color: #F5F5F5;
    color: #333333;
    border: 1px solid #CCCCCC;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 14px;
}

.data-table-container {
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
    padding: 15px;
    margin-bottom: 30px;
}

table {
    width: 100%;
    border-collapse: collapse;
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

.form-container {
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
    padding: 20px;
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

.form-actions button {
    margin-right: 10px;
}
```

### **Module: Admin - Provider Management Dashboard**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin - Provider Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="main-container">
        <header class="header">
            <h1>Admin Portal</h1>
            <nav>
                <span>[user_icon] admin@directcare.com</span>
            </nav>
        </header>

        <main class="content-area">
            <div class="page-header">
                <h2>Provider Management</h2>
                <button class="btn-primary">Invite New Provider</button>
            </div>

            <div class="filters">
                <input type="text" placeholder="Search by name...">
                <select>
                    <option>Filter by Status</option>
                    <option>Approved</option>
                    <option>Pending Verification</option>
                    <option>Rejected</option>
                    <option>Deactivated</option>
                </select>
                <button class="btn-secondary">Apply Filters</button>
            </div>

            <div class="data-table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Company Name</th>
                            <th>Contact Person</th>
                            <th>Status</th>
                            <th>Onboarded On</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Healthy Homes Care</td>
                            <td>John Doe</td>
                            <td><span class="status-approved">Approved</span></td>
                            <td>25 Aug 2025</td>
                            <td><a href="#">View Details</a></td>
                        </tr>
                        <tr>
                            <td>Elite Nursing Services</td>
                            <td>Jane Smith</td>
                            <td><span class="status-pending">Pending Verification</span></td>
                            <td>28 Aug 2025</td>
                            <td><a href="#">Review Onboarding</a></td>
                        </tr>
                        <tr>
                            <td>Community Support Inc.</td>
                            <td>Peter Jones</td>
                            <td><span class="status-rejected">Rejected</span></td>
                            <td>27 Aug 2025</td>
                            <td><a href="#">View Details</a></td>
                        </tr>
                         <tr>
                            <td>Allied Health Partners</td>
                            <td>Mary Williams</td>
                             <td><span class="status-approved">Approved</span></td>
                            <td>15 Jul 2025</td>
                            <td><a href="#">View Details</a></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Admin - Provider Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333333;
    margin: 0;
    padding: 20px;
}

h1, h2, h3 {
    margin: 0 0 10px 0;
    font-weight: bold;
}

a {
    color: #333333;
}
a:hover {
    text-decoration: underline;
}

/* --- General Component Styles --- */
.main-container {
    width: 100%;
    max-width: 1200px;
    margin: auto;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
}

.header {
    padding: 20px;
    background-color: #F5F5F5;
    border-bottom: 1px solid #CCCCCC;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.content-area {
    padding: 20px;
}

.page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 1px solid #CCCCCC;
}

.btn-primary {
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    padding: 10px 15px;
    cursor: pointer;
    font-size: 14px;
}

.btn-secondary {
    background-color: #F5F5F5;
    color: #333333;
    border: 1px solid #CCCCCC;
    padding: 8px 15px;
    cursor: pointer;
    font-size: 14px;
}

.filters {
    margin-bottom: 20px;
    display: flex;
    gap: 10px;
}

.filters input, .filters select {
    padding: 8px;
    border: 1px solid #CCCCCC;
}

.data-table-container {
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
    padding: 15px;
}

table {
    width: 100%;
    border-collapse: collapse;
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

/* Status styles */
.status-approved, .status-pending, .status-rejected {
    padding: 3px 8px;
    font-size: 12px;
    font-weight: bold;
}

.status-approved {
    background-color: #DFDFDF;
    border: 1px solid #999999;
}
.status-pending {
    background-color: #EFEFEF;
    border: 1px solid #999999;
}
.status-rejected {
    background-color: #F5F5F5;
    border: 1px solid #999999;
}
```

### **Module: Admin - Provider Onboarding Review**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin - Provider Onboarding Review</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="main-container">
        <header class="header">
            <h1>Admin Portal</h1>
            <nav>
                <span>[user_icon] admin@directcare.com</span>
            </nav>
        </header>

        <main class="content-area">
            <div class="page-header">
                <h2>Review Onboarding: Elite Nursing Services</h2>
                <div class="form-actions">
                     <button class="btn-primary">Approve Provider</button>
                     <button class="btn-secondary">Request Resubmission</button>
                     <button class="btn-danger">Reject Provider</button>
                </div>
            </div>

            <div class="grid-container">
                <div class="grid-item">
                    <h3>Company Details</h3>
                    <p><strong>Company Name:</strong> Elite Nursing Services</p>
                    <p><strong>Contact Person:</strong> Jane Smith</p>
                    <p><strong>Email:</strong> jane.s@elitenursing.com</p>
                    <p><strong>Phone:</strong> 0400 123 456</p>
                </div>
                <div class="grid-item">
                    <h3>Services & Regions</h3>
                    <p><strong>Services Offered:</strong> Nursing, Personal Care</p>
                    <p><strong>Service Regions:</strong> Sydney East, VIC North</p>
                </div>
            </div>
            
            <div class="documents-container">
                <h3>Submitted Documents for Verification</h3>
                <div class="document-list">
                    <div class="document-item">
                        <span class="doc-name">[pdf] Business License</span>
                        <span class="doc-expiry">Expires: 12 Jun 2026</span>
                        <a href="#">View Document</a>
                    </div>
                    <div class="document-item">
                        <span class="doc-name">[pdf] Public Liability Insurance</span>
                        <span class="doc-expiry">Expires: 30 Nov 2025</span>
                        <a href="#">View Document</a>
                    </div>
                    <div class="document-item">
                        <span class="doc-name">[pdf] Workers Comp Certificate</span>
                        <span class="doc-expiry">Expires: 01 Oct 2025</span>
                        <a href="#">View Document</a>
                    </div>
                </div>
            </div>

            <div class="audit-trail">
                <h3>Audit Trail</h3>
                <ul>
                    <li><strong>28 Aug 2025, 10:05 AM:</strong> Provider submitted onboarding form.</li>
                    <li><strong>28 Aug 2025, 09:30 AM:</strong> Admin (admin@dca.com) sent invitation.</li>
                </ul>
            </div>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Admin - Provider Onboarding Review */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333333;
    margin: 0;
    padding: 20px;
}
h1, h2, h3 { margin: 0 0 10px 0; font-weight: bold; }
p { margin: 0 0 8px 0; }
a { color: #333333; }
a:hover { text-decoration: underline; }

/* --- General Component Styles --- */
.main-container { max-width: 1200px; margin: auto; border: 1px solid #CCCCCC; }
.header { padding: 20px; background-color: #F5F5F5; border-bottom: 1px solid #CCCCCC; display: flex; justify-content: space-between; align-items: center; }
.content-area { padding: 20px; }
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; padding-bottom: 10px; border-bottom: 1px solid #CCCCCC; }

.btn-primary { background-color: #666666; color: #FFFFFF; border: none; padding: 10px 15px; cursor: pointer; font-size: 14px; }
.btn-secondary { background-color: #F5F5F5; color: #333333; border: 1px solid #CCCCCC; padding: 10px 15px; cursor: pointer; font-size: 14px; }
.btn-danger { background-color: #E0E0E0; color: #333333; border: 1px solid #999999; padding: 10px 15px; cursor: pointer; font-size: 14px; }
.form-actions button { margin-left: 10px; }

/* --- Module Specific Styles --- */
.grid-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-bottom: 30px;
}
.grid-item {
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 15px;
}
.documents-container, .audit-trail {
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 15px;
    margin-bottom: 20px;
}
.document-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
}
.document-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
}
.doc-name { font-weight: bold; }
.doc-expiry { color: #666666; }
.audit-trail ul {
    list-style-type: none;
    padding: 0;
    margin: 0;
}
.audit-trail li {
    padding: 5px 0;
}
```

### **Module: Care Partner - Service Booking Creation**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Care Partner - New Booking</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="main-container">
        <header class="header">
            <h1>Care Partner Portal</h1>
            <nav>
                <span>[user_icon] care.partner@directcare.com</span>
            </nav>
        </header>

        <main class="content-area">
            <div class="page-header">
                <h2>Create New Service Booking</h2>
            </div>
            
            <form class="booking-form">
                <section class="form-section">
                    <h3>Step 1: Client Details</h3>
                    <div class="form-group">
                        <label for="client-name">Client Name</label>
                        <input type="text" id="client-name" placeholder="Enter client's full name">
                    </div>
                    <div class="form-group">
                        <label for="client-contact">Client Contact Info</label>
                        <input type="text" id="client-contact" placeholder="Phone or Email">
                    </div>
                    <div class="form-group">
                        <label for="client-address">Client Address (for QR Code & Geo-location)</label>
                        <input type="text" id="client-address" placeholder="Full service address">
                    </div>
                </section>

                <section class="form-section">
                    <h3>Step 2: Required Services</h3>
                    <div id="service-items">
                        <div class="service-item">
                            <select>
                                <option>Select Service Type</option>
                                <option>Nursing</option>
                                <option>Personal Care</option>
                            </select>
                            <select>
                                <option>Select Service Region</option>
                                <option>Sydney East</option>
                                <option>VIC North</option>
                            </select>
                            <button type="button" class="btn-remove">[remove]</button>
                        </div>
                    </div>
                    <button type="button" class="btn-secondary">Add Another Service</button>
                </section>
                
                <section class="form-section submission-area">
                    <h3>Step 3: Confirm and Schedule</h3>
                    <p>A unique Purchase Order (PO) and Client QR Code will be generated upon submission.</p>
                    <div class="form-actions">
                        <button type="submit" class="btn-primary">Create Booking & Generate PO</button>
                        <button type="button" class="btn-secondary">Save as Draft</button>
                    </div>
                </section>
            </form>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Care Partner - Service Booking Creation */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333333; margin: 0; padding: 20px; }
h1, h2, h3 { margin: 0 0 10px 0; font-weight: bold; }
/* --- General Component Styles --- */
.main-container { max-width: 900px; margin: auto; border: 1px solid #CCCCCC; }
.header { padding: 20px; background-color: #F5F5F5; border-bottom: 1px solid #CCCCCC; display: flex; justify-content: space-between; align-items: center; }
.content-area { padding: 20px; }
.page-header { margin-bottom: 20px; padding-bottom: 10px; border-bottom: 1px solid #CCCCCC; }
.btn-primary { background-color: #666666; color: #FFFFFF; border: none; padding: 10px 15px; cursor: pointer; font-size: 14px; }
.btn-secondary { background-color: #F5F5F5; color: #333333; border: 1px solid #CCCCCC; padding: 10px 15px; cursor: pointer; font-size: 14px; }
.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.form-group input, .form-group select { width: 100%; padding: 8px; border: 1px solid #CCCCCC; box-sizing: border-box; }
.form-actions { margin-top: 20px; }
.form-actions button { margin-right: 10px; }

/* --- Module Specific Styles --- */
.booking-form { display: flex; flex-direction: column; gap: 30px; }
.form-section { background-color: #F5F5F5; border: 1px solid #CCCCCC; padding: 20px; }
#service-items { display: flex; flex-direction: column; gap: 10px; margin-bottom: 15px; }
.service-item { display: flex; gap: 10px; align-items: center; }
.service-item select { flex-grow: 1; }
.btn-remove { background: none; border: none; color: #666666; cursor: pointer; font-weight: bold; }
.submission-area p { margin-bottom: 20px; }
```

### **Module: Care Partner - Booking Details & Provider Assignment**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Care Partner - Booking Details</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="main-container">
        <header class="header">
            <h1>Care Partner Portal</h1>
            <nav>
                <span>[user_icon] care.partner@directcare.com</span>
            </nav>
        </header>

        <main class="content-area">
            <div class="page-header">
                <h2>Booking Details: BK-2025-08-001</h2>
                <span class="status-unassigned">Status: Unassigned</span>
            </div>

            <div class="grid-container">
                <div class="grid-item">
                    <h3>Booking Information</h3>
                    <p><strong>Client:</strong> John Citizen</p>
                    <p><strong>Address:</strong> 123 Sample St, Campbelltown SA</p>
                    <p><strong>PO Number:</strong> PO-98765</p>
                    <p><strong>Services:</strong> Nursing, Personal Care</p>
                </div>
                <div class="grid-item">
                    <h3>Client QR Code</h3>
                    <div class="qr-placeholder">
                         <div class="image-placeholder"></div>
                    </div>
                    <button class="btn-secondary">Download QR Code</button>
                </div>
            </div>

            <div class="assignment-container">
                <h3>Provider Assignment</h3>
                <div class="suggestion-box">
                    <strong>[lightbulb] System Suggestion (Compliant & Available):</strong>
                    <p>Healthy Homes Care</p>
                </div>
                <div class="form-group">
                    <label for="provider-assign">Manually Assign Provider</label>
                    <select id="provider-assign">
                        <option>Choose from compliant providers...</option>
                        <option>Healthy Homes Care</option>
                        <option>Allied Health Partners</option>
                    </select>
                </div>
                <div class="form-actions">
                    <button class="btn-primary">Assign Provider & Notify</button>
                </div>
            </div>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Care Partner - Booking Details */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333333; margin: 0; padding: 20px; }
h1, h2, h3 { margin: 0 0 10px 0; font-weight: bold; }
p { margin: 0 0 8px 0; }
/* --- General Component Styles --- */
.main-container { max-width: 1000px; margin: auto; border: 1px solid #CCCCCC; }
.header { padding: 20px; background-color: #F5F5F5; border-bottom: 1px solid #CCCCCC; display: flex; justify-content: space-between; align-items: center; }
.content-area { padding: 20px; }
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; padding-bottom: 10px; border-bottom: 1px solid #CCCCCC; }
.btn-primary { background-color: #666666; color: #FFFFFF; border: none; padding: 10px 15px; cursor: pointer; font-size: 14px; }
.btn-secondary { background-color: #F5F5F5; color: #333333; border: 1px solid #CCCCCC; padding: 10px 15px; cursor: pointer; font-size: 14px; }
.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.form-group select { width: 100%; padding: 8px; border: 1px solid #CCCCCC; box-sizing: border-box; }
.form-actions { margin-top: 20px; }
.image-placeholder { background-color: #E0E0E0; border: 1px solid #CCCCCC; width: 150px; height: 150px; position: relative; }
.image-placeholder::before, .image-placeholder::after { content: ''; position: absolute; background-color: #999; }
.image-placeholder::before { width: 1px; top: 0; bottom: 0; left: 50%; transform: translateX(-50%) rotate(45deg); }
.image-placeholder::after { height: 1px; left: 0; right: 0; top: 50%; transform: translateY(-50%) rotate(45deg); }

/* --- Module Specific Styles --- */
.status-unassigned { background-color: #EFEFEF; border: 1px solid #999999; padding: 3px 8px; font-size: 12px; font-weight: bold; }
.grid-container { display: grid; grid-template-columns: 2fr 1fr; gap: 20px; margin-bottom: 30px; }
.grid-item { background-color: #F5F5F5; border: 1px solid #CCCCCC; padding: 15px; }
.qr-placeholder { margin-bottom: 10px; display: flex; justify-content: center; }
.assignment-container { background-color: #F5F5F5; border: 1px solid #CCCCCC; padding: 20px; }
.suggestion-box { border: 1px solid #CCCCCC; padding: 10px; margin-bottom: 20px; background-color: #FFFFFF; }
.suggestion-box p { margin-top: 5px; }
```

### **Module: Provider Admin - Booking & Staff Allocation**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Provider - Staff Allocation</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="main-container">
        <header class="header">
            <h1>Provider Portal: Healthy Homes Care</h1>
            <nav>
                <span>[user_icon] j.doe@healthyhomes.com</span>
            </nav>
        </header>

        <main class="content-area">
            <div class="page-header">
                <h2>New & Unallocated Bookings</h2>
            </div>
            
            <div class="data-table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Booking ID</th>
                            <th>Client Address</th>
                            <th>Services</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>BK-2025-08-002</td>
                            <td>456 Oak Ave, Sydney East</td>
                            <td>Personal Care</td>
                            <td><span class="status-unallocated">Unallocated</span></td>
                            <td><a href="#">Allocate Staff</a></td>
                        </tr>
                        <tr>
                            <td>BK-2025-08-003</td>
                            <td>789 Pine Ln, VIC North</td>
                            <td>Nursing</td>
                            <td><span class="status-unallocated">Unallocated</span></td>
                            <td><a href="#">Allocate Staff</a></td>
                        </tr>
                        <tr>
                            <td>BK-2025-08-001</td>
                            <td>123 Sample St, Campbelltown</td>
                            <td>Nursing, Personal Care</td>
                            <td><span class="status-allocated">Allocated: A. Smith, B. Jones</span></td>
                            <td><a href="#">View/Edit Allocation</a></td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- This would typically be a modal -->
            <div class="modal-container">
                <h3>Allocate Staff to Booking BK-2025-08-002</h3>
                <div class="form-group">
                    <label>Select Staff Member(s)</label>
                    <div class="checkbox-group">
                        <div><input type="checkbox" id="staff1"><label for="staff1">Alice Smith</label></div>
                        <div><input type="checkbox" id="staff2"><label for="staff2">Bob Jones</label></div>
                        <div><input type="checkbox" id="staff3"><label for="staff3">Charlie Day</label></div>
                    </div>
                </div>
                 <div class="form-actions">
                    <button class="btn-primary">Confirm & Notify Staff</button>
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
/* CSS for Wireframe: Provider Admin - Staff Allocation */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333333; margin: 0; padding: 20px; }
h1, h2, h3 { margin: 0 0 10px 0; font-weight: bold; }
a { color: #333333; }
/* --- General Component Styles --- */
.main-container { max-width: 1200px; margin: auto; border: 1px solid #CCCCCC; }
.header { padding: 20px; background-color: #F5F5F5; border-bottom: 1px solid #CCCCCC; display: flex; justify-content: space-between; align-items: center; }
.content-area { padding: 20px; }
.page-header { margin-bottom: 20px; padding-bottom: 10px; border-bottom: 1px solid #CCCCCC; }
.btn-primary { background-color: #666666; color: #FFFFFF; border: none; padding: 10px 15px; cursor: pointer; font-size: 14px; }
.btn-secondary { background-color: #F5F5F5; color: #333333; border: 1px solid #CCCCCC; padding: 10px 15px; cursor: pointer; font-size: 14px; }
.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.form-actions { margin-top: 20px; }
.data-table-container { border: 1px solid #CCCCCC; background-color: #F5F5F5; padding: 15px; margin-bottom: 30px; }
table { width: 100%; border-collapse: collapse; }
th, td { border: 1px solid #CCCCCC; padding: 8px; text-align: left; }
th { background-color: #E0E0E0; font-weight: bold; }
.status-unallocated, .status-allocated { padding: 3px 8px; font-size: 12px; font-weight: bold; }
.status-unallocated { background-color: #EFEFEF; border: 1px solid #999999; }
.status-allocated { background-color: #DFDFDF; border: 1px solid #999999; }

/* --- Module Specific Styles --- */
.modal-container { background-color: #F5F5F5; border: 1px solid #CCCCCC; padding: 20px; }
.checkbox-group { display: flex; flex-direction: column; gap: 5px; }
.checkbox-group div { display: flex; align-items: center; }
.checkbox-group input { margin-right: 8px; }
```

### **Module: Provider Staff - Service Validation Flow**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Staff - Service Validation</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="mobile-container">
        <header class="mobile-header">
             <h3>Service Validation</h3>
        </header>

        <!-- Step 1: Scan Client QR -->
        <main class="mobile-content active-step" id="step1">
            <h4>Step 1: Check-in at Client Location</h4>
            <p>Please scan the QR code located at the client's residence to begin.</p>
            <div class="qr-placeholder">
                [QR_SCAN_ICON]
            </div>
            <button class="btn-primary btn-full">Scan Client QR Code</button>
        </main>
        
        <!-- Step 2: Geo-location check -->
        <main class="mobile-content" id="step2">
             <h4>Step 2: Location Verification</h4>
             <div class="map-placeholder image-placeholder"></div>
             <p><strong>Status:</strong> Location Matched Successfully.</p>
             <button class="btn-primary btn-full">Continue</button>
        </main>

        <!-- Step 3: Upload Booking QR -->
        <main class="mobile-content" id="step3">
            <h4>Step 3: Upload Booking Details</h4>
            <p>Upload the booking-specific QR code you received via email or SMS.</p>
            <button class="btn-primary btn-full">Upload Booking QR</button>
        </main>

        <!-- Step 4: Upload ID -->
        <main class="mobile-content" id="step4">
            <h4>Step 4: Identity Verification</h4>
            <p>Please upload a valid identity proof to confirm you are the assigned staff member.</p>
            <button class="btn-primary btn-full">Upload Identity Proof</button>
        </main>

        <!-- Step 5: Complete -->
        <main class="mobile-content" id="step5">
            <h4>Validation Complete!</h4>
            <p>Your check-in has been successfully recorded. Thank you.</p>
            <p><strong>Booking ID:</strong> BK-2025-08-002</p>
            <p><strong>Timestamp:</strong> 29 Aug 2025, 09:02 AM</p>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Provider Staff - Service Validation */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #E0E0E0; color: #333333; margin: 0; padding: 20px; display: flex; justify-content: center; align-items: flex-start; }
h3, h4 { margin: 0 0 10px 0; font-weight: bold; }
p { margin: 0 0 15px 0; line-height: 1.5; }
/* --- General Component Styles --- */
.btn-primary { background-color: #666666; color: #FFFFFF; border: none; padding: 15px; cursor: pointer; font-size: 16px; font-weight: bold; }
.image-placeholder { background-color: #E0E0E0; border: 1px solid #CCCCCC; width: 100%; height: 150px; position: relative; display: flex; align-items: center; justify-content: center; box-sizing: border-box; }
.image-placeholder::before, .image-placeholder::after { content: ''; position: absolute; background-color: #999; }
.image-placeholder::before { width: 1px; top: 0; bottom: 0; left: 50%; transform: translateX(-50%) rotate(45deg); }
.image-placeholder::after { height: 1px; left: 0; right: 0; top: 50%; transform: translateY(-50%) rotate(45deg); }

/* --- Module Specific Styles --- */
.mobile-container {
    width: 100%;
    max-width: 375px;
    background-color: #FFFFFF;
    border: 1px solid #CCCCCC;
}
.mobile-header {
    background-color: #F5F5F5;
    padding: 15px;
    text-align: center;
    border-bottom: 1px solid #CCCCCC;
}
.mobile-content {
    padding: 20px;
    text-align: center;
    border-bottom: 1px solid #CCCCCC;
}
/* This is a simple way to show/hide steps for the wireframe */
.mobile-content:not(.active-step) {
    display: none;
}
.qr-placeholder {
    font-size: 48px;
    padding: 40px;
    background-color: #F5F5F5;
    border: 1px dashed #999999;
    margin: 20px auto;
    width: 60%;
}
.btn-full {
    width: 100%;
}
.map-placeholder {
    margin-bottom: 15px;
}
```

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
    <div class="main-container">
        <header class="header">
            <h1>Admin Portal - Reports</h1>
            <nav>
                <span>[user_icon] finance@directcare.com</span>
            </nav>
        </header>

        <main class="content-area">
            <div class="page-header">
                <h2>Provider Booking Tracing</h2>
                <button class="btn-secondary">Export to CSV</button>
            </div>

            <div class="filters">
                <select>
                    <option>All Providers</option>
                    <option>Healthy Homes Care</option>
                    <option>Allied Health Partners</option>
                </select>
                <select>
                    <option>All Regions</option>
                    <option>Sydney East</option>
                    <option>VIC North</option>
                </select>
                <input type="text" placeholder="Start Date">
                <input type="text" placeholder="End Date">
                <button class="btn-primary">Generate Report</button>
            </div>

            <div class="chart-container">
                <h3>Bookings by Provider</h3>
                <div class="chart-placeholder image-placeholder"></div>
            </div>

            <div class="data-table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Provider</th>
                            <th>Region</th>
                            <th>Service</th>
                            <th>Total Bookings</th>
                            <th>On-Time Completion %</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Healthy Homes Care</td>
                            <td>Sydney East</td>
                            <td>Personal Care</td>
                            <td>45</td>
                            <td>98%</td>
                        </tr>
                        <tr>
                            <td>Healthy Homes Care</td>
                            <td>VIC North</td>
                            <td>Nursing</td>
                            <td>22</td>
                            <td>95%</td>
                        </tr>
                        <tr>
                            <td>Allied Health Partners</td>
                            <td>Sydney East</td>
                            <td>Allied Health</td>
                            <td>31</td>
                            <td>100%</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Reporting Dashboard */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333333; margin: 0; padding: 20px; }
h1, h2, h3 { margin: 0 0 10px 0; font-weight: bold; }
/* --- General Component Styles --- */
.main-container { max-width: 1200px; margin: auto; border: 1px solid #CCCCCC; }
.header { padding: 20px; background-color: #F5F5F5; border-bottom: 1px solid #CCCCCC; display: flex; justify-content: space-between; align-items: center; }
.content-area { padding: 20px; }
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; padding-bottom: 10px; border-bottom: 1px solid #CCCCCC; }
.btn-primary { background-color: #666666; color: #FFFFFF; border: none; padding: 8px 15px; cursor: pointer; font-size: 14px; }
.btn-secondary { background-color: #F5F5F5; color: #333333; border: 1px solid #CCCCCC; padding: 10px 15px; cursor: pointer; font-size: 14px; }
.data-table-container { border: 1px solid #CCCCCC; background-color: #F5F5F5; padding: 15px; }
table { width: 100%; border-collapse: collapse; }
th, td { border: 1px solid #CCCCCC; padding: 8px; text-align: left; }
th { background-color: #E0E0E0; font-weight: bold; }
.image-placeholder { background-color: #E0E0E0; border: 1px solid #CCCCCC; width: 100%; height: 150px; position: relative; display: flex; align-items: center; justify-content: center; box-sizing: border-box; }
.image-placeholder::before, .image-placeholder::after { content: ''; position: absolute; background-color: #999; }
.image-placeholder::before { width: 1px; top: 0; bottom: 0; left: 50%; transform: translateX(-50%) rotate(45deg); }
.image-placeholder::after { height: 1px; left: 0; right: 0; top: 50%; transform: translateY(-50%) rotate(45deg); }

/* --- Module Specific Styles --- */
.filters {
    margin-bottom: 30px;
    padding: 15px;
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    display: flex;
    gap: 10px;
    align-items: center;
}
.filters input, .filters select {
    padding: 8px;
    border: 1px solid #CCCCCC;
}
.chart-container {
    margin-bottom: 30px;
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 15px;
}
.chart-placeholder {
    height: 250px;
}
```