Requirement Analysis:
**Main Goals:**
*   To create a user-friendly, secure, and efficient digital platform for managing community-based thrift savings groups.
*   To digitize group savings activities, including group creation, rule definition, and member invitations.
*   To simplify and track member contributions through integrated payment gateways.
*   To facilitate a transparent withdrawal process with administrative approval.
*   To provide clear administrative oversight and control over users, groups, and financial activities.
*   To ensure timely communication through notifications and reminders.

**User Roles:**
*   **User/Member:** A registered individual who can create, join, and participate in thrift groups. They can manage their profile, contributions, and withdrawals.
*   **Group Admin:** A user who creates a thrift group and has administrative privileges within that specific group.
*   **Platform Admin:** An administrator with system-wide oversight, responsible for managing all users, monitoring all groups, approving withdrawals, and viewing analytics.

**Key User Actions:**
*   **User/Member:** Register (email/phone/social), Login, Verify identity (face/document), Update profile, Link bank account, Create a group, Join a group, Invite others, Make a manual contribution, Set up automatic contributions, View contribution history, Request a withdrawal, Track withdrawal status, Chat within a group.
*   **Platform Admin:** Login, View all users, Approve/Block users, Monitor all groups, Monitor all contributions, Review and approve withdrawal requests, View system-wide reports and analytics.

**Core Features & Data:**
*   **User & Authentication:** User profile (personal details, bank account), OTP verification, Social login, Document/Face verification.
*   **Group Management:** Group details (name, rules, contribution amount/frequency), Member list, Invitations, In-app group chat (with media support).
*   **Financials:** Contribution history, Withdrawal history, Transaction details (amount, fees, date), Payment gateway integration.
*   **Admin Oversight:** User management dashboard, Group monitoring view, Withdrawal approval queue, Analytics dashboard (total savings, contributions, etc.).
*   **Notifications:** Reminders for contributions, Alerts for approvals/group updates.
*   **Reporting:** Transaction history export (PDF), Cycle-end reports.

Identified Modules:
*   User - Registration and Login
*   User - Onboarding & Verification
*   User - Dashboard / Home
*   User - Group Discovery (Search & Join)
*   User - Group Details & Chat
*   User - Contribution Flow
*   User - Transaction History
*   User - Profile Management
*   Admin - Dashboard
*   Admin - User Management
*   Admin - Withdrawal Approval Queue
*   Admin - Reporting & Analytics

### **Module: User - Registration and Login**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - User - Registration and Login</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="mobile-container">
        <header class="header">
            <h1>Thrift App</h1>
        </header>

        <main class="main-content">
            <div class="tabs">
                <button class="tab-button active">Login</button>
                <button class="tab-button">Register</button>
            </div>

            <!-- Login Form -->
            <form class="form-content">
                <h2>Welcome Back</h2>
                <div class="form-group">
                    <label for="login-email">Email or Phone Number</label>
                    <input type="text" id="login-email" class="input-field" placeholder="Enter your email or phone">
                </div>
                <div class="form-group">
                    <label for="login-password">Password</label>
                    <input type="password" id="login-password" class="input-field" placeholder="Enter your password">
                </div>
                <button type="submit" class="button button-primary">Login</button>
                <a href="#" class="form-link">Forgot Password?</a>
            </form>
            
            <div class="divider">OR</div>

            <div class="social-login">
                <button class="button social-button">[G] Continue with Google</button>
                <button class="button social-button">[f] Continue with Facebook</button>
            </div>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: User - Registration and Login */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
}
.mobile-container {
    width: 100%;
    max-width: 400px;
    margin: auto;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.header {
    background-color: #E0E0E0;
    padding: 15px;
    text-align: center;
    border-bottom: 1px solid #CCCCCC;
}
.header h1 {
    margin: 0;
    font-size: 1.5em;
}
.main-content {
    padding: 20px;
}
.button {
    display: block;
    width: 100%;
    padding: 12px;
    border: none;
    text-align: center;
    font-size: 1em;
    cursor: pointer;
    margin-bottom: 10px;
}
.button-primary {
    background-color: #666666;
    color: #FFFFFF;
}
.input-field {
    width: 100%;
    padding: 12px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    box-sizing: border-box;
    margin-top: 5px;
}
.form-group {
    margin-bottom: 15px;
}
.form-group label {
    display: block;
    font-weight: bold;
    margin-bottom: 5px;
}
.form-link {
    display: block;
    text-align: center;
    margin-top: 10px;
    color: #333;
}
a:hover {
    text-decoration: underline;
}
.divider {
    text-align: center;
    margin: 20px 0;
    color: #999;
}

/* --- Module-Specific Styles --- */
.tabs {
    display: flex;
    margin-bottom: 20px;
    border: 1px solid #CCCCCC;
}
.tab-button {
    flex: 1;
    padding: 15px;
    border: none;
    background-color: #E0E0E0;
    cursor: pointer;
    font-size: 1em;
}
.tab-button.active {
    background-color: #FFFFFF;
    border-bottom: 2px solid #333;
}
.social-button {
    background-color: #FFFFFF;
    color: #333;
    border: 1px solid #CCCCCC;
}
```

### **Module: User - Onboarding & Verification**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - User - Onboarding & Verification</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="mobile-container">
        <header class="header">
            <h1>Identity Verification</h1>
        </header>

        <main class="main-content">
            <div class="progress-steps">
                <span>Step 1: Face</span> &gt; <strong>Step 2: Document</strong> &gt; <span>Step 3: Review</span>
            </div>
            
            <div class="verification-step">
                <h2>Upload Your Document</h2>
                <p>Please upload a clear image of your ID card or a recent utility bill.</p>
                
                <div class="form-group">
                    <label for="doc-type">Document Type</label>
                    <select id="doc-type" class="input-field">
                        <option>ID Card (Front)</option>
                        <option>Utility Bill</option>
                    </select>
                </div>
                
                <div class="image-placeholder-upload">
                    <div class="placeholder-content">
                        <span class="placeholder-icon">[upload]</span>
                        <span>Tap to upload document</span>
                    </div>
                </div>
                
                <button class="button button-primary">Submit for Verification</button>
            </div>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: User - Onboarding & Verification */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
}
.mobile-container {
    width: 100%;
    max-width: 400px;
    margin: auto;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.header {
    background-color: #E0E0E0;
    padding: 15px;
    text-align: center;
    border-bottom: 1px solid #CCCCCC;
}
.header h1 {
    margin: 0;
    font-size: 1.5em;
}
.main-content {
    padding: 20px;
}
.button {
    display: block;
    width: 100%;
    padding: 12px;
    border: none;
    text-align: center;
    font-size: 1em;
    cursor: pointer;
    margin-bottom: 10px;
}
.button-primary {
    background-color: #666666;
    color: #FFFFFF;
}
.input-field {
    width: 100%;
    padding: 12px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    box-sizing: border-box;
    margin-top: 5px;
}
.form-group {
    margin-bottom: 15px;
}
.form-group label {
    display: block;
    font-weight: bold;
    margin-bottom: 5px;
}

/* --- Module-Specific Styles --- */
.progress-steps {
    text-align: center;
    margin-bottom: 25px;
    color: #999;
}
.progress-steps strong {
    color: #333;
}
.verification-step h2 {
    text-align: center;
    margin-bottom: 10px;
}
.verification-step p {
    text-align: center;
    color: #666;
    margin-bottom: 25px;
}
.image-placeholder-upload {
    background-color: #E0E0E0;
    border: 2px dashed #CCCCCC;
    width: 100%;
    height: 200px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 20px;
    cursor: pointer;
}
.placeholder-content {
    text-align: center;
    color: #666;
}
.placeholder-icon {
    display: block;
    font-size: 2.5em;
    margin-bottom: 10px;
}
```

### **Module: User - Dashboard / Home**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - User - Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="mobile-container">
        <header class="header">
            <h1>Welcome, User!</h1>
            <div class="header-icons">
                <span>[notif]</span>
                <span>[menu]</span>
            </div>
        </header>

        <main class="main-content">
            <section class="summary-card">
                <h3>Total Savings</h3>
                <p class="amount">$5,250.00</p>
                <div class="summary-details">
                    <span>Next Contribution: <strong>$100 on Oct 5</strong></span>
                    <span>Next Withdrawal: <strong>$1,200 on Nov 1</strong></span>
                </div>
            </section>

            <section class="quick-actions">
                <button class="button action-button">[+] Contribute</button>
                <button class="button action-button">[-] Withdraw</button>
            </section>

            <section class="groups-list">
                <div class="list-header">
                    <h2>My Groups</h2>
                    <a href="#">View All</a>
                </div>
                <div class="list-item">
                    <div class="item-icon">[group]</div>
                    <div class="item-details">
                        <p class="item-title">Family Savings</p>
                        <p class="item-subtitle">$100 / month</p>
                    </div>
                    <div class="item-status">Active</div>
                </div>
                <div class="list-item">
                    <div class="item-icon">[group]</div>
                    <div class="item-details">
                        <p class="item-title">Office Pool</p>
                        <p class="item-subtitle">$50 / week</p>
                    </div>
                    <div class="item-status">Active</div>
                </div>
            </section>

             <section class="recent-activity">
                <div class="list-header">
                    <h2>Recent Activity</h2>
                    <a href="#">View All</a>
                </div>
                <div class="list-item">
                    <div class="item-icon">[+]</div>
                    <div class="item-details">
                        <p class="item-title">Contribution Made</p>
                        <p class="item-subtitle">Family Savings - Sep 28</p>
                    </div>
                    <div class="item-amount positive">+$100.00</div>
                </div>
             </section>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: User - Dashboard */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
}
.mobile-container {
    width: 100%;
    max-width: 400px;
    margin: auto;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
}
.header {
    background-color: #F5F5F5;
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.header h1 {
    margin: 0;
    font-size: 1.2em;
}
.header-icons span {
    margin-left: 15px;
    font-size: 1.2em;
}
.main-content {
    padding: 20px;
}
.button {
    display: block;
    width: 100%;
    padding: 12px;
    border: none;
    text-align: center;
    font-size: 1em;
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
.summary-card {
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 20px;
    text-align: center;
    margin-bottom: 20px;
}
.summary-card h3 {
    margin: 0 0 5px 0;
    font-weight: normal;
    color: #666;
}
.summary-card .amount {
    margin: 0 0 15px 0;
    font-size: 2.5em;
    font-weight: bold;
}
.summary-details {
    display: flex;
    justify-content: space-around;
    font-size: 0.9em;
}
.quick-actions {
    display: flex;
    gap: 15px;
    margin-bottom: 25px;
}
.action-button {
    background-color: #666666;
    color: #FFFFFF;
    flex: 1;
}
.list-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
}
.list-header h2 {
    margin: 0;
    font-size: 1.2em;
}
.list-item {
    display: flex;
    align-items: center;
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 15px;
    margin-bottom: 10px;
}
.item-icon {
    font-size: 1.5em;
    margin-right: 15px;
}
.item-details {
    flex-grow: 1;
}
.item-title {
    margin: 0;
    font-weight: bold;
}
.item-subtitle {
    margin: 0;
    font-size: 0.9em;
    color: #666;
}
.item-status, .item-amount {
    font-weight: bold;
}
.positive {
    color: #333; /* No colors, so just dark gray */
}
```

### **Module: User - Group Discovery (Search & Join)**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - User - Group Discovery</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="mobile-container">
        <header class="header">
             <span class="header-back">[back]</span>
            <h1>Find Groups</h1>
        </header>

        <main class="main-content">
            <div class="search-bar">
                <input type="text" class="input-field" placeholder="Search for groups...">
                <button class="search-button">[search]</button>
            </div>

            <div class="actions-header">
                <button class="button button-primary">Create New Group</button>
            </div>

            <section class="group-results">
                <div class="list-item">
                    <div class="item-icon">[group]</div>
                    <div class="item-details">
                        <p class="item-title">Surat Techies Thrift</p>
                        <p class="item-subtitle">15 members - $200 / month</p>
                    </div>
                    <button class="button-join">Join</button>
                </div>
                 <div class="list-item">
                    <div class="item-icon">[group]</div>
                    <div class="item-details">
                        <p class="item-title">Neighborhood Watch Fund</p>
                        <p class="item-subtitle">32 members - $25 / week</p>
                    </div>
                    <button class="button-join">Join</button>
                </div>
                 <div class="list-item">
                    <div class="item-icon">[group]</div>
                    <div class="item-details">
                        <p class="item-title">Vesu Friends Circle</p>
                        <p class="item-subtitle">8 members - $500 / month</p>
                    </div>
                    <button class="button-join">Join</button>
                </div>
            </section>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: User - Group Discovery */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
}
.mobile-container {
    width: 100%;
    max-width: 400px;
    margin: auto;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
}
.header {
    background-color: #F5F5F5;
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    display: flex;
    align-items: center;
}
.header h1 {
    margin: 0;
    font-size: 1.2em;
    flex-grow: 1;
    text-align: center;
}
.header-back {
    font-size: 1.2em;
}
.main-content {
    padding: 20px;
}
.button {
    display: block;
    width: 100%;
    padding: 12px;
    border: none;
    text-align: center;
    font-size: 1em;
    cursor: pointer;
}
.button-primary {
    background-color: #666666;
    color: #FFFFFF;
}
.input-field {
    width: 100%;
    padding: 12px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    box-sizing: border-box;
}

/* --- Module-Specific Styles --- */
.search-bar {
    display: flex;
    margin-bottom: 20px;
}
.search-bar .input-field {
    flex-grow: 1;
    border-right: none;
}
.search-button {
    padding: 0 15px;
    border: 1px solid #CCCCCC;
    background-color: #E0E0E0;
    cursor: pointer;
}
.actions-header {
    margin-bottom: 20px;
}
.list-item {
    display: flex;
    align-items: center;
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 15px;
    margin-bottom: 10px;
}
.item-icon {
    font-size: 1.5em;
    margin-right: 15px;
}
.item-details {
    flex-grow: 1;
}
.item-title {
    margin: 0;
    font-weight: bold;
}
.item-subtitle {
    margin: 0;
    font-size: 0.9em;
    color: #666;
}
.button-join {
    padding: 8px 15px;
    border: 1px solid #666;
    background-color: #FFFFFF;
    color: #333;
    cursor: pointer;
}
```

### **Module: User - Group Details & Chat**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - User - Group Details & Chat</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="mobile-container">
        <header class="header">
            <span class="header-back">[back]</span>
            <h1>Family Savings</h1>
            <span class="header-menu">[...]</span>
        </header>

        <main class="main-content">
            <div class="group-info">
                <p><strong>Rules:</strong> $100 contribution on the 1st of every month.</p>
                <p><strong>Members:</strong> <a href="#">View All (5)</a></p>
            </div>
            <div class="chat-window">
                <div class="message received">
                    <div class="message-bubble">Hey everyone, just a reminder about this month's contribution!</div>
                    <div class="message-meta">John Doe - 10:30 AM</div>
                </div>
                <div class="message sent">
                    <div class="message-bubble">Got it, thanks! Mine is already scheduled.</div>
                    <div class="message-meta">You - 10:32 AM</div>
                </div>
                <div class="message received">
                    <div class="message-bubble">
                        <div class="image-placeholder"></div>
                        <span>Here's the receipt for the venue booking.</span>
                    </div>
                    <div class="message-meta">Jane Smith - 11:00 AM</div>
                </div>
            </div>
        </main>
        
        <footer class="chat-input-area">
            <button class="attach-button">[attach]</button>
            <input type="text" class="input-field" placeholder="Type a message...">
            <button class="send-button">[send]</button>
        </footer>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: User - Group Details & Chat */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
}
.mobile-container {
    width: 100%;
    max-width: 400px;
    height: 700px; /* Simulate phone height */
    margin: auto;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    display: flex;
    flex-direction: column;
}
.header {
    background-color: #F5F5F5;
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.header h1 {
    margin: 0;
    font-size: 1.2em;
}
.header-back, .header-menu {
    font-size: 1.2em;
}
.main-content {
    padding: 0;
    flex-grow: 1;
    display: flex;
    flex-direction: column;
}
.input-field {
    width: 100%;
    padding: 12px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    box-sizing: border-box;
}
.image-placeholder {
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    width: 100%;
    height: 100px; /* Smaller for chat */
    position: relative;
    margin-bottom: 5px;
}
.image-placeholder::before, .image-placeholder::after {
    content: ''; position: absolute; top: 0; left: 50%; width: 1px; height: 100%; background-color: #999;
}
.image-placeholder::before { transform: rotate(45deg); }
.image-placeholder::after { transform: rotate(-45deg); }

/* --- Module-Specific Styles --- */
.group-info {
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.group-info p { margin: 5px 0; }
.chat-window {
    flex-grow: 1;
    padding: 15px;
    overflow-y: auto;
}
.message {
    margin-bottom: 15px;
    display: flex;
    flex-direction: column;
}
.message.sent {
    align-items: flex-end;
}
.message.received {
    align-items: flex-start;
}
.message-bubble {
    padding: 10px 15px;
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    max-width: 75%;
}
.message.sent .message-bubble {
    background-color: #DFDFDF; /* Slightly different gray for sent */
}
.message-meta {
    font-size: 0.8em;
    color: #999;
    margin-top: 4px;
}
.chat-input-area {
    display: flex;
    padding: 10px;
    border-top: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.chat-input-area .input-field {
    flex-grow: 1;
}
.attach-button, .send-button {
    border: none;
    background: none;
    font-size: 1.5em;
    padding: 0 10px;
    cursor: pointer;
}
```

### **Module: User - Contribution Flow**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - User - Contribution Flow</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="mobile-container">
        <header class="header">
            <span class="header-back">[back]</span>
            <h1>Make Contribution</h1>
        </header>

        <main class="main-content">
            <form>
                <div class="form-group">
                    <label for="group-select">Select Group</label>
                    <select id="group-select" class="input-field">
                        <option>Family Savings ($100.00)</option>
                        <option>Office Pool ($50.00)</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label for="amount">Amount</label>
                    <input type="text" id="amount" class="input-field" value="$100.00" disabled>
                </div>
                
                <div class="summary-box">
                    <div class="summary-line">
                        <span>Contribution Amount</span>
                        <span>$100.00</span>
                    </div>
                    <div class="summary-line">
                        <span>Admin Fee (1.5%)</span>
                        <span>$1.50</span>
                    </div>
                    <div class="summary-line total">
                        <span>Total To Pay</span>
                        <span>$101.50</span>
                    </div>
                </div>

                <div class="form-group">
                    <label>Payment Method</label>
                    <div class="payment-option">
                        <span>[card] Visa **** 4242</span>
                        <a href="#">Change</a>
                    </div>
                </div>

                <button class="button button-primary">Pay $101.50</button>
                
                <div class="auto-deduct-option">
                    <input type="checkbox" id="auto-deduct">
                    <label for="auto-deduct">Set up automatic deduction for this group</label>
                </div>
            </form>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: User - Contribution Flow */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
}
.mobile-container {
    width: 100%;
    max-width: 400px;
    margin: auto;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.header {
    background-color: #E0E0E0;
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    display: flex;
    align-items: center;
}
.header h1 {
    margin: 0;
    font-size: 1.2em;
    flex-grow: 1;
    text-align: center;
}
.header-back {
    font-size: 1.2em;
}
.main-content {
    padding: 20px;
}
.button {
    display: block;
    width: 100%;
    padding: 12px;
    border: none;
    text-align: center;
    font-size: 1em;
    cursor: pointer;
}
.button-primary {
    background-color: #666666;
    color: #FFFFFF;
}
.input-field {
    width: 100%;
    padding: 12px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    box-sizing: border-box;
    margin-top: 5px;
}
.input-field:disabled {
    background-color: #E0E0E0;
}
.form-group {
    margin-bottom: 20px;
}
.form-group label {
    display: block;
    font-weight: bold;
    margin-bottom: 5px;
}

/* --- Module-Specific Styles --- */
.summary-box {
    border: 1px solid #CCCCCC;
    padding: 15px;
    margin-bottom: 20px;
    background-color: #FFFFFF;
}
.summary-line {
    display: flex;
    justify-content: space-between;
    margin-bottom: 10px;
}
.summary-line.total {
    font-weight: bold;
    font-size: 1.1em;
    padding-top: 10px;
    border-top: 1px solid #CCCCCC;
    margin-top: 10px;
}
.payment-option {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
}
.payment-option a {
    color: #333;
}
.auto-deduct-option {
    margin-top: 20px;
    text-align: center;
}
.auto-deduct-option label {
    margin-left: 5px;
}
```

### **Module: User - Transaction History**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - User - Transaction History</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="mobile-container">
        <header class="header">
            <span class="header-back">[back]</span>
            <h1>Transaction History</h1>
        </header>

        <main class="main-content">
            <div class="filters">
                <select class="filter-select">
                    <option>All Transactions</option>
                    <option>Contributions</option>
                    <option>Withdrawals</option>
                </select>
                <button class="button-export">[export] Export as PDF</button>
            </div>

            <div class="transaction-list">
                <div class="date-header">September 2025</div>
                <div class="list-item">
                    <div class="item-icon">[+]</div>
                    <div class="item-details">
                        <p class="item-title">Contribution: Family Savings</p>
                        <p class="item-subtitle">Sep 28, 2025 - Successful</p>
                    </div>
                    <div class="item-amount positive">+$100.00</div>
                </div>
                <div class="list-item">
                    <div class="item-icon">[-]</div>
                    <div class="item-details">
                        <p class="item-title">Withdrawal: Office Pool</p>
                        <p class="item-subtitle">Sep 15, 2025 - Approved</p>
                    </div>
                    <div class="item-amount negative">-$600.00</div>
                </div>

                <div class="date-header">August 2025</div>
                 <div class="list-item">
                    <div class="item-icon">[+]</div>
                    <div class="item-details">
                        <p class="item-title">Contribution: Office Pool</p>
                        <p class="item-subtitle">Aug 28, 2025 - Successful</p>
                    </div>
                    <div class="item-amount positive">+$50.00</div>
                </div>
            </div>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: User - Transaction History */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
}
.mobile-container {
    width: 100%;
    max-width: 400px;
    margin: auto;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
}
.header {
    background-color: #F5F5F5;
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    display: flex;
    align-items: center;
}
.header h1 {
    margin: 0;
    font-size: 1.2em;
    flex-grow: 1;
    text-align: center;
}
.header-back {
    font-size: 1.2em;
}
.main-content {
    padding: 20px;
}

/* --- Module-Specific Styles --- */
.filters {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
}
.filter-select {
    flex-grow: 1;
    padding: 10px;
    border: 1px solid #CCCCCC;
}
.button-export {
    padding: 10px 15px;
    border: 1px solid #CCCCCC;
    background-color: #E0E0E0;
    cursor: pointer;
    white-space: nowrap;
}
.date-header {
    font-weight: bold;
    margin-top: 20px;
    margin-bottom: 10px;
    padding-bottom: 5px;
    border-bottom: 1px solid #CCCCCC;
}
.list-item {
    display: flex;
    align-items: center;
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 15px;
    margin-bottom: 10px;
}
.item-icon {
    font-size: 1.5em;
    margin-right: 15px;
    font-weight: bold;
}
.item-details {
    flex-grow: 1;
}
.item-title {
    margin: 0;
    font-weight: bold;
}
.item-subtitle {
    margin: 0;
    font-size: 0.9em;
    color: #666;
}
.item-amount {
    font-weight: bold;
}
.positive {
    color: #333;
}
.negative {
    color: #333;
}
```

### **Module: User - Profile Management**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - User - Profile Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="mobile-container">
        <header class="header">
            <span class="header-back">[back]</span>
            <h1>Profile & Settings</h1>
        </header>

        <main class="main-content">
            <div class="profile-header">
                <div class="image-placeholder"></div>
                <h2>John Doe</h2>
                <p>john.doe@email.com</p>
            </div>
            
            <form>
                <div class="form-group">
                    <label for="full-name">Full Name</label>
                    <input type="text" id="full-name" class="input-field" value="John Doe">
                </div>
                <div class="form-group">
                    <label for="phone">Phone Number</label>
                    <input type="text" id="phone" class="input-field" value="+1234567890">
                </div>
                
                <hr class="divider">

                <h3>Linked Bank Account</h3>
                <div class="bank-account-info">
                    <p><strong>Bank Name:</strong> First National Bank</p>
                    <p><strong>Account Number:</strong> ********1234</p>
                    <button class="button button-secondary">Update Account</button>
                </div>
                
                <hr class="divider">

                <button class="button button-primary">Save Changes</button>
                <a href="#" class="form-link">Logout</a>
            </form>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: User - Profile Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
}
.mobile-container {
    width: 100%;
    max-width: 400px;
    margin: auto;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.header {
    background-color: #E0E0E0;
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    display: flex;
    align-items: center;
}
.header h1 {
    margin: 0;
    font-size: 1.2em;
    flex-grow: 1;
    text-align: center;
}
.header-back {
    font-size: 1.2em;
}
.main-content {
    padding: 20px;
}
.button {
    display: block;
    width: 100%;
    padding: 12px;
    border: none;
    text-align: center;
    font-size: 1em;
    cursor: pointer;
    margin-bottom: 10px;
}
.button-primary {
    background-color: #666666;
    color: #FFFFFF;
}
.input-field {
    width: 100%;
    padding: 12px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    box-sizing: border-box;
    margin-top: 5px;
}
.form-group {
    margin-bottom: 15px;
}
.form-group label {
    display: block;
    font-weight: bold;
    margin-bottom: 5px;
}
.form-link {
    display: block;
    text-align: center;
    margin-top: 10px;
    color: #333;
}
.divider {
    border: none;
    border-top: 1px solid #CCCCCC;
    margin: 25px 0;
}
.image-placeholder {
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    width: 100px;
    height: 100px;
    position: relative;
    margin: 0 auto 10px auto;
}
.image-placeholder::before, .image-placeholder::after {
    content: ''; position: absolute; top: 0; left: 50%; width: 1px; height: 100%; background-color: #999;
}
.image-placeholder::before { transform: rotate(45deg); }
.image-placeholder::after { transform: rotate(-45deg); }

/* --- Module-Specific Styles --- */
.profile-header {
    text-align: center;
    margin-bottom: 25px;
}
.profile-header h2, .profile-header p {
    margin: 5px 0;
}
.bank-account-info {
    background-color: #FFFFFF;
    border: 1px solid #CCCCCC;
    padding: 15px;
}
.bank-account-info p {
    margin: 0 0 10px 0;
}
.button-secondary {
    background-color: #FFFFFF;
    color: #333;
    border: 1px solid #CCCCCC;
}
```

### **Module: Admin - Dashboard**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin - Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="mobile-container">
        <header class="header">
            <h1>Admin Dashboard</h1>
            <span class="header-icon">[logout]</span>
        </header>

        <main class="main-content">
            <section class="kpi-grid">
                <div class="kpi-card">
                    <h4>Total Users</h4>
                    <p>1,450</p>
                </div>
                <div class="kpi-card">
                    <h4>Active Groups</h4>
                    <p>210</p>
                </div>
                <div class="kpi-card">
                    <h4>Pending Withdrawals</h4>
                    <p>12</p>
                </div>
                <div class="kpi-card">
                    <h4>Total Contributions (Month)</h4>
                    <p>$85,300</p>
                </div>
            </section>
            
            <nav class="admin-nav">
                <a href="#" class="nav-item">
                    <span class="nav-icon">[users]</span>
                    <span>User Management</span>
                </a>
                <a href="#" class="nav-item">
                    <span class="nav-icon">[groups]</span>
                    <span>Group Oversight</span>
                </a>
                <a href="#" class="nav-item">
                    <span class="nav-icon">[approve]</span>
                    <span>Withdrawal Approvals</span>
                </a>
                <a href="#" class="nav-item">
                    <span class="nav-icon">[report]</span>
                    <span>Reporting & Analytics</span>
                </a>
            </nav>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Admin - Dashboard */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
}
.mobile-container {
    width: 100%;
    max-width: 400px;
    margin: auto;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
}
.header {
    background-color: #F5F5F5;
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.header h1 {
    margin: 0;
    font-size: 1.2em;
}
.header-icon {
    font-size: 1.2em;
}
.main-content {
    padding: 20px;
}

/* --- Module-Specific Styles --- */
.kpi-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;
    margin-bottom: 25px;
}
.kpi-card {
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 15px;
    text-align: center;
}
.kpi-card h4 {
    margin: 0 0 5px 0;
    font-size: 0.9em;
    font-weight: normal;
    color: #666;
}
.kpi-card p {
    margin: 0;
    font-size: 1.5em;
    font-weight: bold;
}
.admin-nav {
    display: flex;
    flex-direction: column;
    gap: 10px;
}
.nav-item {
    display: flex;
    align-items: center;
    padding: 20px;
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    text-decoration: none;
    color: #333;
    font-size: 1.1em;
}
.nav-icon {
    font-size: 1.5em;
    margin-right: 15px;
}
```

### **Module: Admin - User Management**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin - User Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="mobile-container">
        <header class="header">
            <span class="header-back">[back]</span>
            <h1>User Management</h1>
        </header>

        <main class="main-content">
            <div class="search-bar">
                <input type="text" class="input-field" placeholder="Search by name, email, or phone...">
                <button class="search-button">[search]</button>
            </div>
            
            <div class="user-list">
                <div class="list-item">
                    <div class="item-details">
                        <p class="item-title">Jane Smith</p>
                        <p class="item-subtitle">jane.s@email.com</p>
                    </div>
                    <div class="item-actions">
                        <button class="button-action">View</button>
                        <button class="button-action button-block">Block</button>
                    </div>
                </div>
                <div class="list-item">
                    <div class="item-details">
                        <p class="item-title">Mike Johnson (Pending)</p>
                        <p class="item-subtitle">+1987654321</p>
                    </div>
                    <div class="item-actions">
                         <button class="button-action button-approve">Approve</button>
                    </div>
                </div>
                <div class="list-item">
                    <div class="item-details">
                        <p class="item-title">Chris Lee (Blocked)</p>
                        <p class="item-subtitle">chris.lee@email.com</p>
                    </div>
                    <div class="item-actions">
                        <button class="button-action">View</button>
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
/* CSS for Wireframe: Admin - User Management */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
}
.mobile-container {
    width: 100%;
    max-width: 400px;
    margin: auto;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
}
.header {
    background-color: #F5F5F5;
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    display: flex;
    align-items: center;
}
.header h1 {
    margin: 0;
    font-size: 1.2em;
    flex-grow: 1;
    text-align: center;
}
.header-back {
    font-size: 1.2em;
}
.main-content {
    padding: 20px;
}
.input-field {
    width: 100%;
    padding: 12px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    box-sizing: border-box;
}

/* --- Module-Specific Styles --- */
.search-bar {
    display: flex;
    margin-bottom: 20px;
}
.search-bar .input-field {
    flex-grow: 1;
    border-right: none;
}
.search-button {
    padding: 0 15px;
    border: 1px solid #CCCCCC;
    background-color: #E0E0E0;
    cursor: pointer;
}
.list-item {
    display: flex;
    align-items: center;
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 15px;
    margin-bottom: 10px;
}
.item-details {
    flex-grow: 1;
}
.item-title {
    margin: 0;
    font-weight: bold;
}
.item-subtitle {
    margin: 0;
    font-size: 0.9em;
    color: #666;
}
.item-actions {
    display: flex;
    gap: 5px;
}
.button-action {
    padding: 6px 10px;
    border: 1px solid #666;
    background-color: #FFFFFF;
    color: #333;
    cursor: pointer;
}
.button-approve, .button-block {
    background-color: #666;
    color: #FFF;
}
```

### **Module: Admin - Withdrawal Approval Queue**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin - Withdrawal Approval</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="mobile-container">
        <header class="header">
            <span class="header-back">[back]</span>
            <h1>Withdrawal Approvals</h1>
        </header>

        <main class="main-content">
            <div class="queue-summary">
                <p><strong>12</strong> Pending Requests</p>
            </div>
            
            <div class="request-list">
                <div class="list-item">
                    <div class="item-details">
                        <p class="item-title"><strong>$1,200.00</strong> - John Doe</p>
                        <p class="item-subtitle">Group: Family Savings</p>
                        <p class="item-subtitle">Requested: Sep 28, 10:00 AM</p>
                    </div>
                    <div class="item-actions">
                        <button class="button-action button-approve">Approve</button>
                        <button class="button-action button-reject">Reject</button>
                    </div>
                </div>
                 <div class="list-item">
                    <div class="item-details">
                        <p class="item-title"><strong>$600.00</strong> - Jane Smith</p>
                        <p class="item-subtitle">Group: Office Pool</p>
                        <p class="item-subtitle">Requested: Sep 28, 09:45 AM</p>
                    </div>
                    <div class="item-actions">
                        <button class="button-action button-approve">Approve</button>
                        <button class="button-action button-reject">Reject</button>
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
/* CSS for Wireframe: Admin - Withdrawal Approval */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
}
.mobile-container {
    width: 100%;
    max-width: 400px;
    margin: auto;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
}
.header {
    background-color: #F5F5F5;
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    display: flex;
    align-items: center;
}
.header h1 {
    margin: 0;
    font-size: 1.2em;
    flex-grow: 1;
    text-align: center;
}
.header-back {
    font-size: 1.2em;
}
.main-content {
    padding: 20px;
}

/* --- Module-Specific Styles --- */
.queue-summary {
    text-align: center;
    font-size: 1.1em;
    padding: 10px;
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    margin-bottom: 20px;
}
.list-item {
    display: flex;
    align-items: center;
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    padding: 15px;
    margin-bottom: 10px;
}
.item-details {
    flex-grow: 1;
}
.item-title {
    margin: 0;
    font-size: 1.1em;
}
.item-subtitle {
    margin: 2px 0 0 0;
    font-size: 0.9em;
    color: #666;
}
.item-actions {
    display: flex;
    flex-direction: column;
    gap: 8px;
}
.button-action {
    padding: 8px 12px;
    border: 1px solid #666;
    background-color: #FFFFFF;
    color: #333;
    cursor: pointer;
}
.button-approve {
    background-color: #666;
    color: #FFF;
}
```

### **Module: Admin - Reporting & Analytics**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin - Reporting & Analytics</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="mobile-container">
        <header class="header">
            <span class="header-back">[back]</span>
            <h1>Reports</h1>
        </header>
        <main class="main-content">
            <div class="form-group">
                <label for="report-type">Report Type</label>
                <select id="report-type" class="input-field">
                    <option>Overall Financial Summary</option>
                    <option>User Activity Report</option>
                    <option>Group Performance Report</option>
                </select>
            </div>
            
            <section class="report-view">
                <h3>Overall Financial Summary</h3>
                <div class="date-range">
                    <span>Date Range: Last 30 Days</span>
                    <a href="#">Change</a>
                </div>
                
                <div class="report-chart">
                    <div class="image-placeholder"></div>
                    <p class="chart-label">Contributions vs. Withdrawals</p>
                </div>
                
                <div class="report-data">
                    <div class="data-item">
                        <span>Total Contributions</span>
                        <strong>$85,300.00</strong>
                    </div>
                    <div class="data-item">
                        <span>Total Withdrawals</span>
                        <strong>$62,100.00</strong>
                    </div>
                     <div class="data-item">
                        <span>Net Savings</span>
                        <strong>$23,200.00</strong>
                    </div>
                    <div class="data-item">
                        <span>Admin Fees Collected</span>
                        <strong>$1,279.50</strong>
                    </div>
                </div>
            </section>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Admin - Reporting & Analytics */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
}
.mobile-container {
    width: 100%;
    max-width: 400px;
    margin: auto;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.header {
    background-color: #E0E0E0;
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    display: flex;
    align-items: center;
}
.header h1 {
    margin: 0;
    font-size: 1.2em;
    flex-grow: 1;
    text-align: center;
}
.header-back {
    font-size: 1.2em;
}
.main-content {
    padding: 20px;
}
.input-field {
    width: 100%;
    padding: 12px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    box-sizing: border-box;
}
.form-group {
    margin-bottom: 20px;
}
.form-group label {
    display: block;
    font-weight: bold;
    margin-bottom: 5px;
}
.image-placeholder {
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    width: 100%;
    height: 180px;
    position: relative;
}
.image-placeholder::before, .image-placeholder::after {
    content: ''; position: absolute; top: 0; left: 50%; width: 1px; height: 100%; background-color: #999;
}
.image-placeholder::before { transform: rotate(25deg); } /* Simulate chart lines */
.image-placeholder::after { transform: rotate(-15deg); }

/* --- Module-Specific Styles --- */
.report-view h3 {
    margin-top: 0;
}
.date-range {
    display: flex;
    justify-content: space-between;
    font-size: 0.9em;
    color: #666;
    margin-bottom: 15px;
}
.date-range a {
    color: #333;
}
.report-chart {
    margin-bottom: 20px;
}
.chart-label {
    text-align: center;
    font-size: 0.9em;
    color: #666;
    margin-top: 5px;
}
.data-item {
    display: flex;
    justify-content: space-between;
    padding: 12px 0;
    border-bottom: 1px solid #CCCCCC;
}
.data-item:last-child {
    border-bottom: none;
}
```