### Identified Modules:
- Login Page
- Member Registration Page
- Admin Dashboard
- Admin - Book Management
- Admin - Member Management
- Admin - Circulation Desk
- Admin - Reports Page
- Member - Book Catalog & Search
- Member - My Account / Borrowing History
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
        <h1>Library Management System</h1>
        <h2>Login</h2>
        <form action="#" method="post">
            <div class="form-group">
                <label for="username">Username / Member ID</label>
                <input type="text" id="username" name="username">
            </div>
            <div class="form-group">
                <label for="password">Password</label>
                <input type="password" id="password" name="password">
            </div>
            <button type="submit" class="btn">Login</button>
        </form>
        <div class="footer-link">
            <p>New member? <a href="#">Register here</a></p>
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
    justify-content: center;
    align-items: center;
    height: 100vh;
}
h1, h2 {
    font-weight: bold;
    margin-top: 0;
}
a {
    color: #333;
}
a:hover {
    text-decoration: underline;
}

/* --- General Component Styles --- */
.btn {
    display: block;
    width: 100%;
    padding: 10px;
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    text-align: center;
    font-size: 16px;
    cursor: pointer;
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
    padding: 8px;
    border: 1px solid #CCCCCC;
    box-sizing: border-box;
}

/* --- Module-Specific Styles --- */
.login-container {
    width: 100%;
    max-width: 400px;
    margin: auto;
    padding: 30px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.login-container h1 {
    font-size: 24px;
    text-align: center;
    margin-bottom: 10px;
}
.login-container h2 {
    font-size: 20px;
    text-align: center;
    margin-bottom: 25px;
    font-weight: normal;
}
.footer-link {
    text-align: center;
    margin-top: 20px;
}
```
---
### **Module: Member Registration Page**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Member Registration Page</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="registration-container">
        <h1>Library Management System</h1>
        <h2>Member Registration</h2>
        <form action="#" method="post">
            <div class="form-group">
                <label for="name">Full Name</label>
                <input type="text" id="name" name="name">
            </div>
            <div class="form-group">
                <label for="member-id">Member ID</label>
                <input type="text" id="member-id" name="member-id">
            </div>
            <div class="form-group">
                <label for="contact">Contact Info (Email or Phone)</label>
                <input type="text" id="contact" name="contact">
            </div>
            <div class="form-group">
                <label for="password">Password</label>
                <input type="password" id="password" name="password">
            </div>
            <div class="form-group">
                <label for="confirm-password">Confirm Password</label>
                <input type="password" id="confirm-password" name="confirm-password">
            </div>
            <button type="submit" class="btn">Register</button>
        </form>
        <div class="footer-link">
            <p>Already have an account? <a href="#">Login here</a></p>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Member Registration Page */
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
    height: 100vh;
}
h1, h2 {
    font-weight: bold;
    margin-top: 0;
}
a {
    color: #333;
}
a:hover {
    text-decoration: underline;
}

/* --- General Component Styles --- */
.btn {
    display: block;
    width: 100%;
    padding: 10px;
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    text-align: center;
    font-size: 16px;
    cursor: pointer;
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
    padding: 8px;
    border: 1px solid #CCCCCC;
    box-sizing: border-box;
}

/* --- Module-Specific Styles --- */
.registration-container {
    width: 100%;
    max-width: 450px;
    margin: auto;
    padding: 30px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.registration-container h1 {
    font-size: 24px;
    text-align: center;
    margin-bottom: 10px;
}
.registration-container h2 {
    font-size: 20px;
    text-align: center;
    margin-bottom: 25px;
    font-weight: normal;
}
.footer-link {
    text-align: center;
    margin-top: 20px;
}
```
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
    <header class="main-header">
        <div class="logo">LMS</div>
        <div class="user-info">Admin [Logout]</div>
    </header>
    <div class="page-wrapper">
        <nav class="side-nav">
            <ul>
                <li class="active"><a href="#">[icon] Dashboard</a></li>
                <li><a href="#">[icon] Book Management</a></li>
                <li><a href="#">[icon] Member Management</a></li>
                <li><a href="#">[icon] Circulation Desk</a></li>
                <li><a href="#">[icon] Reports</a></li>
            </ul>
        </nav>
        <main class="main-content">
            <h1>Admin Dashboard</h1>
            <section class="stats-container">
                <div class="stat-box">
                    <h3>Total Books</h3>
                    <p class="stat-number">10,450</p>
                </div>
                <div class="stat-box">
                    <h3>Total Members</h3>
                    <p class="stat-number">2,180</p>
                </div>
                <div class="stat-box">
                    <h3>Books on Loan</h3>
                    <p class="stat-number">350</p>
                </div>
                <div class="stat-box">
                    <h3>Overdue Books</h3>
                    <p class="stat-number">15</p>
                </div>
            </section>
            <section class="quick-actions">
                <h2>Quick Actions</h2>
                <div class="action-buttons">
                    <button class="btn">[+] Add New Book</button>
                    <button class="btn">[+] Register New Member</button>
                    <button class="btn">[->] Issue a Book</button>
                </div>
            </section>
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
h1, h2, h3 {
    font-weight: bold;
    margin-top: 0;
}
a {
    color: #333;
    text-decoration: none;
}
a:hover {
    text-decoration: underline;
}

/* --- General Component Styles --- */
.btn {
    padding: 10px 15px;
    background-color: #666666;
    color: #FFFFFF;
    border: none;
    text-align: center;
    font-size: 14px;
    cursor: pointer;
}

/* --- Layout Styles --- */
.page-wrapper {
    display: flex;
}
.main-header {
    background-color: #F5F5F5;
    border-bottom: 1px solid #CCCCCC;
    padding: 15px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.main-header .logo {
    font-size: 24px;
    font-weight: bold;
}
.side-nav {
    width: 220px;
    background-color: #F5F5F5;
    border-right: 1px solid #CCCCCC;
    min-height: calc(100vh - 57px);
}
.side-nav ul {
    list-style: none;
    padding: 20px 0;
    margin: 0;
}
.side-nav li a {
    display: block;
    padding: 12px 20px;
}
.side-nav li.active {
    background-color: #E0E0E0;
    font-weight: bold;
}
.main-content {
    flex-grow: 1;
    padding: 30px;
}

/* --- Module-Specific Styles --- */
.stats-container {
    display: flex;
    gap: 20px;
    margin-bottom: 30px;
}
.stat-box {
    flex: 1;
    padding: 20px;
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
}
.stat-box h3 {
    margin-bottom: 10px;
    font-size: 16px;
}
.stat-number {
    font-size: 36px;
    font-weight: bold;
    margin: 0;
}
.quick-actions h2 {
    margin-bottom: 15px;
}
.action-buttons {
    display: flex;
    gap: 15px;
}
```
---
### **Module: Admin - Book Management**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin - Book Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header class="main-header">
        <div class="logo">LMS</div>
        <div class="user-info">Admin [Logout]</div>
    </header>
    <div class="page-wrapper">
        <nav class="side-nav">
            <ul>
                <li><a href="#">[icon] Dashboard</a></li>
                <li class="active"><a href="#">[icon] Book Management</a></li>
                <li><a href="#">[icon] Member Management</a></li>
                <li><a href="#">[icon] Circulation Desk</a></li>
                <li><a href="#">[icon] Reports</a></li>
            </ul>
        </nav>
        <main class="main-content">
            <h1>Book Management</h1>
            <section class="module-section">
                <h2>Add New Book</h2>
                <form class="add-book-form">
                    <div class="form-row">
                        <div class="form-group"><label for="title">Title</label><input type="text" id="title"></div>
                        <div class="form-group"><label for="author">Author</label><input type="text" id="author"></div>
                    </div>
                    <div class="form-row">
                        <div class="form-group"><label for="isbn">ISBN</label><input type="text" id="isbn"></div>
                        <div class="form-group"><label for="category">Category</label><input type="text" id="category"></div>
                        <div class="form-group"><label for="copies">Copies</label><input type="number" id="copies"></div>
                    </div>
                    <button type="submit" class="btn">Add Book</button>
                </form>
            </section>
            <section class="module-section">
                <h2>Existing Books</h2>
                <div class="table-controls">
                    <input type="text" placeholder="Search by title, author, or ISBN...">
                    <button class="btn">[search]</button>
                </div>
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Author</th>
                            <th>ISBN</th>
                            <th>Copies</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>The Design of Everyday Things</td>
                            <td>Don Norman</td>
                            <td>978-0465050659</td>
                            <td>5</td>
                            <td><a href="#">Edit</a> | <a href="#">Delete</a></td>
                        </tr>
                        <tr>
                            <td>Clean Code</td>
                            <td>Robert C. Martin</td>
                            <td>978-0132350884</td>
                            <td>3</td>
                            <td><a href="#">Edit</a> | <a href="#">Delete</a></td>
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
/* CSS for Wireframe: Admin - Book Management */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333; margin: 0; padding: 0; }
h1, h2 { font-weight: bold; margin-top: 0; }
a { color: #333; }
a:hover { text-decoration: underline; }

/* --- General Component Styles --- */
.btn { padding: 10px 15px; background-color: #666666; color: #FFFFFF; border: none; font-size: 14px; cursor: pointer; }
.form-group { flex: 1; margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.form-group input { width: 100%; padding: 8px; border: 1px solid #CCCCCC; box-sizing: border-box; }
.data-table { width: 100%; border-collapse: collapse; background-color: #FFFFFF; }
.data-table th, .data-table td { border: 1px solid #CCCCCC; padding: 10px; text-align: left; }
.data-table th { background-color: #F5F5F5; font-weight: bold; }

/* --- Layout Styles --- */
.page-wrapper { display: flex; }
.main-header { background-color: #F5F5F5; border-bottom: 1px solid #CCCCCC; padding: 15px 20px; display: flex; justify-content: space-between; align-items: center; }
.main-header .logo { font-size: 24px; font-weight: bold; }
.side-nav { width: 220px; background-color: #F5F5F5; border-right: 1px solid #CCCCCC; min-height: calc(100vh - 57px); }
.side-nav ul { list-style: none; padding: 20px 0; margin: 0; }
.side-nav li a { display: block; padding: 12px 20px; }
.side-nav li.active { background-color: #E0E0E0; font-weight: bold; }
.main-content { flex-grow: 1; padding: 30px; }

/* --- Module-Specific Styles --- */
.module-section { padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; margin-bottom: 30px; }
.module-section h2 { margin-bottom: 20px; }
.form-row { display: flex; gap: 20px; }
.table-controls { display: flex; margin-bottom: 15px; gap: 10px; }
.table-controls input { flex-grow: 1; padding: 8px; border: 1px solid #CCCCCC; }
```
---
### **Module: Admin - Member Management**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin - Member Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header class="main-header">
        <div class="logo">LMS</div>
        <div class="user-info">Admin [Logout]</div>
    </header>
    <div class="page-wrapper">
        <nav class="side-nav">
            <ul>
                <li><a href="#">[icon] Dashboard</a></li>
                <li><a href="#">[icon] Book Management</a></li>
                <li class="active"><a href="#">[icon] Member Management</a></li>
                <li><a href="#">[icon] Circulation Desk</a></li>
                <li><a href="#">[icon] Reports</a></li>
            </ul>
        </nav>
        <main class="main-content">
            <h1>Member Management</h1>
            <section class="module-section">
                <h2>Register New Member</h2>
                <form class="add-member-form">
                    <div class="form-row">
                        <div class="form-group"><label for="name">Full Name</label><input type="text" id="name"></div>
                        <div class="form-group"><label for="member-id">Member ID</label><input type="text" id="member-id"></div>
                        <div class="form-group"><label for="contact">Contact Info</label><input type="text" id="contact"></div>
                    </div>
                    <button type="submit" class="btn">Register Member</button>
                </form>
            </section>
            <section class="module-section">
                <h2>Existing Members</h2>
                <div class="table-controls">
                    <input type="text" placeholder="Search by name or ID...">
                    <button class="btn">[search]</button>
                </div>
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Member ID</th>
                            <th>Contact Info</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>John Doe</td>
                            <td>S12345</td>
                            <td>john.doe@example.com</td>
                            <td><a href="#">Edit</a> | <a href="#">Delete</a></td>
                        </tr>
                        <tr>
                            <td>Jane Smith</td>
                            <td>F67890</td>
                            <td>jane.smith@example.com</td>
                            <td><a href="#">Edit</a> | <a href="#">Delete</a></td>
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
/* CSS for Wireframe: Admin - Member Management */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333; margin: 0; padding: 0; }
h1, h2 { font-weight: bold; margin-top: 0; }
a { color: #333; }
a:hover { text-decoration: underline; }

/* --- General Component Styles --- */
.btn { padding: 10px 15px; background-color: #666666; color: #FFFFFF; border: none; font-size: 14px; cursor: pointer; }
.form-group { flex: 1; margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.form-group input { width: 100%; padding: 8px; border: 1px solid #CCCCCC; box-sizing: border-box; }
.data-table { width: 100%; border-collapse: collapse; background-color: #FFFFFF; }
.data-table th, .data-table td { border: 1px solid #CCCCCC; padding: 10px; text-align: left; }
.data-table th { background-color: #F5F5F5; font-weight: bold; }

/* --- Layout Styles --- */
.page-wrapper { display: flex; }
.main-header { background-color: #F5F5F5; border-bottom: 1px solid #CCCCCC; padding: 15px 20px; display: flex; justify-content: space-between; align-items: center; }
.main-header .logo { font-size: 24px; font-weight: bold; }
.side-nav { width: 220px; background-color: #F5F5F5; border-right: 1px solid #CCCCCC; min-height: calc(100vh - 57px); }
.side-nav ul { list-style: none; padding: 20px 0; margin: 0; }
.side-nav li a { display: block; padding: 12px 20px; }
.side-nav li.active { background-color: #E0E0E0; font-weight: bold; }
.main-content { flex-grow: 1; padding: 30px; }

/* --- Module-Specific Styles --- */
.module-section { padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; margin-bottom: 30px; }
.module-section h2 { margin-bottom: 20px; }
.form-row { display: flex; gap: 20px; }
.table-controls { display: flex; margin-bottom: 15px; gap: 10px; }
.table-controls input { flex-grow: 1; padding: 8px; border: 1px solid #CCCCCC; }
```
---
### **Module: Admin - Circulation Desk**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin - Circulation Desk</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header class="main-header">
        <div class="logo">LMS</div>
        <div class="user-info">Admin [Logout]</div>
    </header>
    <div class="page-wrapper">
        <nav class="side-nav">
            <ul>
                <li><a href="#">[icon] Dashboard</a></li>
                <li><a href="#">[icon] Book Management</a></li>
                <li><a href="#">[icon] Member Management</a></li>
                <li class="active"><a href="#">[icon] Circulation Desk</a></li>
                <li><a href="#">[icon] Reports</a></li>
            </ul>
        </nav>
        <main class="main-content">
            <h1>Circulation Desk</h1>
            <div class="circulation-columns">
                <section class="module-section">
                    <h2>Issue Book</h2>
                    <form>
                        <div class="form-group"><label for="issue-member-id">Member ID</label><input type="text" id="issue-member-id"></div>
                        <div class="form-group"><label for="issue-book-isbn">Book ISBN</label><input type="text" id="issue-book-isbn"></div>
                        <button type="button" class="btn">Find Details</button>
                    </form>
                    <div class="details-box">
                        <p><strong>Member:</strong> John Doe (S12345)</p>
                        <p><strong>Book:</strong> Clean Code (978-0132350884)</p>
                        <p><strong>Status:</strong> Available</p>
                    </div>
                    <button type="submit" class="btn">Confirm & Issue Book</button>
                </section>
                <section class="module-section">
                    <h2>Return Book</h2>
                    <form>
                        <div class="form-group"><label for="return-book-isbn">Book ISBN</label><input type="text" id="return-book-isbn"></div>
                        <button type="button" class="btn">Find Loan</button>
                    </form>
                    <div class="details-box">
                        <p><strong>Book:</strong> The Design of Everyday Things</p>
                        <p><strong>Member:</strong> Jane Smith (F67890)</p>
                        <p><strong>Due Date:</strong> 15-Aug-2025</p>
                        <p><strong>Overdue Fine:</strong> $ 4.00</p>
                    </div>
                    <button type="submit" class="btn">Process Return</button>
                </section>
            </div>
        </main>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Admin - Circulation Desk */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333; margin: 0; padding: 0; }
h1, h2 { font-weight: bold; margin-top: 0; }
a { color: #333; }
a:hover { text-decoration: underline; }

/* --- General Component Styles --- */
.btn { padding: 10px 15px; background-color: #666666; color: #FFFFFF; border: none; font-size: 14px; cursor: pointer; width: 100%; }
.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.form-group input { width: 100%; padding: 8px; border: 1px solid #CCCCCC; box-sizing: border-box; }

/* --- Layout Styles --- */
.page-wrapper { display: flex; }
.main-header { background-color: #F5F5F5; border-bottom: 1px solid #CCCCCC; padding: 15px 20px; display: flex; justify-content: space-between; align-items: center; }
.main-header .logo { font-size: 24px; font-weight: bold; }
.side-nav { width: 220px; background-color: #F5F5F5; border-right: 1px solid #CCCCCC; min-height: calc(100vh - 57px); }
.side-nav ul { list-style: none; padding: 20px 0; margin: 0; }
.side-nav li a { display: block; padding: 12px 20px; }
.side-nav li.active { background-color: #E0E0E0; font-weight: bold; }
.main-content { flex-grow: 1; padding: 30px; }

/* --- Module-Specific Styles --- */
.circulation-columns { display: flex; gap: 30px; }
.module-section { flex: 1; padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; }
.module-section h2 { margin-bottom: 20px; }
.details-box { background-color: #FFFFFF; border: 1px solid #CCCCCC; padding: 15px; margin: 20px 0; }
.details-box p { margin: 0 0 8px 0; }
```
---
### **Module: Admin - Reports Page**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin - Reports Page</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header class="main-header">
        <div class="logo">LMS</div>
        <div class="user-info">Admin [Logout]</div>
    </header>
    <div class="page-wrapper">
        <nav class="side-nav">
            <ul>
                <li><a href="#">[icon] Dashboard</a></li>
                <li><a href="#">[icon] Book Management</a></li>
                <li><a href="#">[icon] Member Management</a></li>
                <li><a href="#">[icon] Circulation Desk</a></li>
                <li class="active"><a href="#">[icon] Reports</a></li>
            </ul>
        </nav>
        <main class="main-content">
            <h1>Reports</h1>
            <section class="module-section">
                <h2>Generate Report</h2>
                <form class="report-form">
                    <div class="form-group">
                        <label for="report-type">Report Type</label>
                        <select id="report-type">
                            <option>Most Borrowed Books</option>
                            <option>Fines Collected</option>
                            <option>Books Currently on Loan</option>
                            <option>Overdue Books</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="date-range">Date Range</label>
                        <input type="text" id="date-range" value="01-Aug-2025 to 19-Aug-2025">
                    </div>
                    <button type="submit" class="btn">Generate Report</button>
                </form>
            </section>
            <section class="module-section">
                <h2>Report: Most Borrowed Books</h2>
                <div class="report-output">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Rank</th>
                                <th>Book Title</th>
                                <th>Author</th>
                                <th>Times Borrowed</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>1</td>
                                <td>Clean Code</td>
                                <td>Robert C. Martin</td>
                                <td>150</td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>The Design of Everyday Things</td>
                                <td>Don Norman</td>
                                <td>125</td>
                            </tr>
                        </tbody>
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
/* CSS for Wireframe: Admin - Reports Page */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333; margin: 0; padding: 0; }
h1, h2 { font-weight: bold; margin-top: 0; }
a { color: #333; }
a:hover { text-decoration: underline; }

/* --- General Component Styles --- */
.btn { padding: 10px 15px; background-color: #666666; color: #FFFFFF; border: none; font-size: 14px; cursor: pointer; }
.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.form-group input, .form-group select { width: 100%; padding: 8px; border: 1px solid #CCCCCC; box-sizing: border-box; background-color: #FFFFFF; }
.data-table { width: 100%; border-collapse: collapse; background-color: #FFFFFF; }
.data-table th, .data-table td { border: 1px solid #CCCCCC; padding: 10px; text-align: left; }
.data-table th { background-color: #F5F5F5; font-weight: bold; }

/* --- Layout Styles --- */
.page-wrapper { display: flex; }
.main-header { background-color: #F5F5F5; border-bottom: 1px solid #CCCCCC; padding: 15px 20px; display: flex; justify-content: space-between; align-items: center; }
.main-header .logo { font-size: 24px; font-weight: bold; }
.side-nav { width: 220px; background-color: #F5F5F5; border-right: 1px solid #CCCCCC; min-height: calc(100vh - 57px); }
.side-nav ul { list-style: none; padding: 20px 0; margin: 0; }
.side-nav li a { display: block; padding: 12px 20px; }
.side-nav li.active { background-color: #E0E0E0; font-weight: bold; }
.main-content { flex-grow: 1; padding: 30px; }

/* --- Module-Specific Styles --- */
.module-section { padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; margin-bottom: 30px; }
.module-section h2 { margin-bottom: 20px; }
.report-form { max-width: 400px; }
```
---
### **Module: Member - Book Catalog & Search**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Member - Book Catalog</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header class="main-header">
        <div class="logo">LMS</div>
        <div class="user-info">John Doe | <a href="#">My Account</a> | <a href="#">Logout</a></div>
    </header>
    <main class="main-content">
        <h1>Book Catalog</h1>
        <section class="search-bar">
            <input type="text" placeholder="Search for books by title, author, or category...">
            <button class="btn">[search]</button>
        </section>
        <section class="book-grid">
            <div class="book-card">
                <div class="image-placeholder"></div>
                <h3>The Design of Everyday Things</h3>
                <p>Don Norman</p>
                <p class="status available">Status: Available</p>
            </div>
            <div class="book-card">
                <div class="image-placeholder"></div>
                <h3>Clean Code</h3>
                <p>Robert C. Martin</p>
                <p class="status unavailable">Status: On Loan</p>
            </div>
            <div class="book-card">
                <div class="image-placeholder"></div>
                <h3>Another Book Title</h3>
                <p>Some Author</p>
                <p class="status available">Status: Available</p>
            </div>
            <div class="book-card">
                <div class="image-placeholder"></div>
                <h3>A Fourth Book</h3>
                <p>Another Author</p>
                <p class="status available">Status: Available</p>
            </div>
        </section>
    </main>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Member - Book Catalog */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333; margin: 0; padding: 0; }
h1, h3 { font-weight: bold; margin-top: 0; }
a { color: #333; }
a:hover { text-decoration: underline; }

/* --- General Component Styles --- */
.btn { padding: 10px 15px; background-color: #666666; color: #FFFFFF; border: none; font-size: 14px; cursor: pointer; }
.image-placeholder { background-color: #E0E0E0; border: 1px solid #CCCCCC; width: 100%; height: 200px; position: relative; }
.image-placeholder::before, .image-placeholder::after { content: ''; position: absolute; background-color: #999; }
.image-placeholder::before { width: 1px; top: 0; bottom: 0; left: 50%; transform: translateX(-50%) rotate(45deg); transform-origin: center; }
.image-placeholder::after { height: 1px; left: 0; right: 0; top: 50%; transform: translateY(-50%) rotate(45deg); transform-origin: center; }

/* --- Layout Styles --- */
.main-header { background-color: #F5F5F5; border-bottom: 1px solid #CCCCCC; padding: 15px 20px; display: flex; justify-content: space-between; align-items: center; }
.main-header .logo { font-size: 24px; font-weight: bold; }
.main-content { max-width: 1200px; margin: auto; padding: 30px; }

/* --- Module-Specific Styles --- */
.search-bar { display: flex; gap: 10px; margin-bottom: 30px; padding: 20px; background-color: #F5F5F5; border: 1px solid #CCCCCC; }
.search-bar input { flex-grow: 1; padding: 10px; border: 1px solid #CCCCCC; font-size: 16px; }
.book-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px; }
.book-card { padding: 15px; border: 1px solid #CCCCCC; background-color: #F5F5F5; }
.book-card h3 { font-size: 16px; margin-bottom: 5px; }
.book-card p { font-size: 14px; margin: 0 0 10px 0; }
.book-card .status { font-weight: bold; }
.status.available { color: #333; }
.status.unavailable { color: #999; }
```
---
### **Module: Member - My Account / Borrowing History**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Member - My Account</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header class="main-header">
        <div class="logo">LMS</div>
        <div class="user-info">John Doe | <a href="#">My Account</a> | <a href="#">Logout</a></div>
    </header>
    <main class="main-content">
        <h1>My Account</h1>
        <section class="module-section">
            <h2>Member Details</h2>
            <p><strong>Name:</strong> John Doe</p>
            <p><strong>Member ID:</strong> S12345</p>
            <p><strong>Contact:</strong> john.doe@example.com</p>
        </section>
        <section class="module-section">
            <h2>Currently Borrowed Books</h2>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Book Title</th>
                        <th>Date Borrowed</th>
                        <th>Due Date</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>The Design of Everyday Things</td>
                        <td>01-Aug-2025</td>
                        <td>22-Aug-2025</td>
                    </tr>
                </tbody>
            </table>
        </section>
        <section class="module-section">
            <h2>Borrowing History</h2>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Book Title</th>
                        <th>Date Borrowed</th>
                        <th>Date Returned</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>A Book I Read Before</td>
                        <td>10-Jul-2025</td>
                        <td>31-Jul-2025</td>
                    </tr>
                </tbody>
            </table>
        </section>
        <section class="module-section">
            <h2>Pending Fines</h2>
            <div class="fines-box">
                <p><strong>Total Due:</strong> $ 0.00</p>
                <button class="btn" disabled>Pay Fines</button>
            </div>
        </section>
    </main>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Member - My Account */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333; margin: 0; padding: 0; }
h1, h2 { font-weight: bold; margin-top: 0; }
a { color: #333; }
a:hover { text-decoration: underline; }

/* --- General Component Styles --- */
.btn { padding: 10px 15px; background-color: #666666; color: #FFFFFF; border: none; font-size: 14px; cursor: pointer; }
.btn:disabled { background-color: #CCCCCC; cursor: default; }
.data-table { width: 100%; border-collapse: collapse; background-color: #FFFFFF; }
.data-table th, .data-table td { border: 1px solid #CCCCCC; padding: 10px; text-align: left; }
.data-table th { background-color: #F5F5F5; font-weight: bold; }

/* --- Layout Styles --- */
.main-header { background-color: #F5F5F5; border-bottom: 1px solid #CCCCCC; padding: 15px 20px; display: flex; justify-content: space-between; align-items: center; }
.main-header .logo { font-size: 24px; font-weight: bold; }
.main-content { max-width: 900px; margin: auto; padding: 30px; }

/* --- Module-Specific Styles --- */
.module-section { padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; margin-bottom: 30px; }
.module-section h2 { margin-bottom: 20px; }
.module-section p { margin: 0 0 8px 0; }
.fines-box { display: flex; justify-content: space-between; align-items: center; }
.fines-box p { margin: 0; font-size: 18px; }
```