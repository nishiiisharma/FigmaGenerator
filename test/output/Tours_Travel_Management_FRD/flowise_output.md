### Identified Modules:
- Customer Registration Page
- Login Page
- Password Reset Page
- Package Listing & Search Page
- Package Details Page
- Booking Confirmation Page
- Payment Page
- Customer Dashboard (Overview)
- Customer Booking History Page
- Itinerary Details Page
- Admin Dashboard (Overview)
- Admin Package Management Dashboard
- Admin User Management Dashboard
- Admin Reports & Analytics Dashboard
---
### **Module: Customer Registration Page**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Customer Registration Page</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container form-container">
        <header>
            <h1>Register New Account</h1>
            <p>Create an account to manage your travel bookings.</p>
        </header>
        <main>
            <form action="#" method="post">
                <div class="form-group">
                    <label for="fullName">Full Name</label>
                    <input type="text" id="fullName" name="fullName">
                </div>
                <div class="form-group">
                    <label for="email">Email Address</label>
                    <input type="email" id="email" name="email">
                </div>
                <div class="form-group">
                    <label for="password">Password</label>
                    <input type="password" id="password" name="password">
                </div>
                <div class="form-group">
                    <label for="confirmPassword">Confirm Password</label>
                    <input type="password" id="confirmPassword" name="confirmPassword">
                </div>
                <button type="submit" class="btn">Create Account</button>
            </form>
        </main>
        <footer>
            <p>Already have an account? <a href="#">Log In</a></p>
        </footer>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Customer Registration Page */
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
    min-height: 100vh;
}
.container {
    width: 100%;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.btn {
    display: block;
    width: 100%;
    padding: 10px;
    background-color: #666666;
    color: #FFFFFF;
    text-align: center;
    border: none;
    font-size: 16px;
    cursor: pointer;
}
a {
    color: #333;
    text-decoration: underline;
}
a:hover {
    text-decoration: none;
}
h1, h2, h3 {
    margin-top: 0;
}
/* --- Module-Specific Styles --- */
.form-container {
    max-width: 400px;
    text-align: center;
}
.form-container header h1 {
    font-size: 24px;
    margin-bottom: 10px;
}
.form-container header p {
    font-size: 14px;
    margin-bottom: 20px;
}
.form-group {
    margin-bottom: 15px;
    text-align: left;
}
.form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
}
.form-group input {
    width: calc(100% - 20px);
    padding: 10px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    font-size: 14px;
}
.form-container footer {
    margin-top: 20px;
}
```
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
    <div class="container form-container">
        <header>
            <h1>Login to Your Account</h1>
            <p>Welcome back! Please enter your details.</p>
        </header>
        <main>
            <form action="#" method="post">
                <div class="form-group">
                    <label for="email">Email Address</label>
                    <input type="email" id="email" name="email">
                </div>
                <div class="form-group">
                    <label for="password">Password</label>
                    <input type="password" id="password" name="password">
                </div>
                <div class="form-options">
                    <a href="#">Forgot Password?</a>
                </div>
                <button type="submit" class="btn">Log In</button>
            </form>
        </main>
        <footer>
            <p>Don't have an account? <a href="#">Register</a></p>
        </footer>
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
    min-height: 100vh;
}
.container {
    width: 100%;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.btn {
    display: block;
    width: 100%;
    padding: 10px;
    background-color: #666666;
    color: #FFFFFF;
    text-align: center;
    border: none;
    font-size: 16px;
    cursor: pointer;
}
a {
    color: #333;
    text-decoration: underline;
}
a:hover {
    text-decoration: none;
}
h1, h2, h3 {
    margin-top: 0;
}
/* --- Module-Specific Styles --- */
.form-container {
    max-width: 400px;
    text-align: center;
}
.form-container header h1 {
    font-size: 24px;
    margin-bottom: 10px;
}
.form-container header p {
    font-size: 14px;
    margin-bottom: 20px;
}
.form-group {
    margin-bottom: 15px;
    text-align: left;
}
.form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
}
.form-group input {
    width: calc(100% - 20px);
    padding: 10px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    font-size: 14px;
}
.form-options {
    text-align: right;
    margin-bottom: 15px;
    font-size: 12px;
}
.form-container footer {
    margin-top: 20px;
}
```
---
### **Module: Password Reset Page**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Password Reset Page</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container form-container">
        <header>
            <h1>Reset Your Password</h1>
            <p>Enter your email and we'll send you a link to reset your password.</p>
        </header>
        <main>
            <form action="#" method="post">
                <div class="form-group">
                    <label for="email">Email Address</label>
                    <input type="email" id="email" name="email">
                </div>
                <button type="submit" class="btn">Send Reset Link</button>
            </form>
        </main>
        <footer>
            <p><a href="#">Back to Login</a></p>
        </footer>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Password Reset Page */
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
    min-height: 100vh;
}
.container {
    width: 100%;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.btn {
    display: block;
    width: 100%;
    padding: 10px;
    background-color: #666666;
    color: #FFFFFF;
    text-align: center;
    border: none;
    font-size: 16px;
    cursor: pointer;
}
a {
    color: #333;
    text-decoration: underline;
}
a:hover {
    text-decoration: none;
}
h1, h2, h3 {
    margin-top: 0;
}
/* --- Module-Specific Styles --- */
.form-container {
    max-width: 400px;
    text-align: center;
}
.form-container header h1 {
    font-size: 24px;
    margin-bottom: 10px;
}
.form-container header p {
    font-size: 14px;
    margin-bottom: 20px;
}
.form-group {
    margin-bottom: 15px;
    text-align: left;
}
.form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
}
.form-group input {
    width: calc(100% - 20px);
    padding: 10px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    font-size: 14px;
}
.form-container footer {
    margin-top: 20px;
}
```
---
### **Module: Package Listing & Search Page**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Package Listing & Search</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header class="page-header">
        <div class="logo">Company Logo</div>
        <nav>
            <a href="#">Home</a>
            <a href="#">Packages</a>
            <a href="#">About Us</a>
            <a href="#">[User Name]</a>
        </nav>
    </header>
    <main class="page-container">
        <aside class="filters">
            <h3>Filter Packages</h3>
            <div class="filter-group">
                <label for="destination">Destination</label>
                <input type="text" id="destination" placeholder="e.g. Paris, France">
            </div>
            <div class="filter-group">
                <label for="category">Category</label>
                <select id="category">
                    <option>All</option>
                    <option>Adventure</option>
                    <option>Luxury</option>
                    <option>International</option>
                </select>
            </div>
            <div class="filter-group">
                <label>Price Range</label>
                <div class="price-inputs">
                    <input type="text" placeholder="Min"> - <input type="text" placeholder="Max">
                </div>
            </div>
            <div class="filter-group">
                <label for="duration">Duration (days)</label>
                <input type="text" id="duration">
            </div>
            <button class="btn">Apply Filters</button>
        </aside>
        <section class="package-list">
            <h2>Showing 12 Travel Packages</h2>
            <div class="package-grid">
                <div class="package-card">
                    <div class="image-placeholder"></div>
                    <h3>Adventure in the Alps</h3>
                    <p class="package-meta">7 Days | Adventure</p>
                    <p class="package-price">$1,200</p>
                    <button class="btn">View Details</button>
                </div>
                <div class="package-card">
                    <div class="image-placeholder"></div>
                    <h3>Parisian Romance Tour</h3>
                    <p class="package-meta">5 Days | Luxury</p>
                    <p class="package-price">$2,500</p>
                    <button class="btn">View Details</button>
                </div>
                <div class="package-card">
                    <div class="image-placeholder"></div>
                    <h3>Tropical Island Getaway</h3>
                    <p class="package-meta">10 Days | International</p>
                    <p class="package-price">$3,000</p>
                    <button class="btn">View Details</button>
                </div>
            </div>
        </section>
    </main>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Package Listing & Search Page */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 0;
}
.btn {
    display: block;
    width: 100%;
    padding: 10px;
    background-color: #666666;
    color: #FFFFFF;
    text-align: center;
    border: none;
    font-size: 16px;
    cursor: pointer;
}
a { color: #333; text-decoration: underline; }
a:hover { text-decoration: none; }
h1, h2, h3 { margin-top: 0; }
.image-placeholder {
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    width: 100%;
    height: 150px;
    position: relative;
}
.image-placeholder::before, .image-placeholder::after {
    content: '';
    position: absolute;
    left: 50%;
    top: 50%;
    width: 1px;
    height: 90%;
    background-color: #999;
    transform-origin: center;
}
.image-placeholder::before { transform: translate(-50%, -50%) rotate(45deg); }
.image-placeholder::after { transform: translate(-50%, -50%) rotate(-45deg); }
/* --- Module-Specific Styles --- */
.page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 30px;
    border-bottom: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.logo { font-weight: bold; font-size: 20px; }
.page-header nav a { margin-left: 20px; }
.page-container {
    display: flex;
    padding: 20px;
}
.filters {
    width: 250px;
    margin-right: 20px;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.filter-group { margin-bottom: 20px; }
.filter-group label { display: block; font-weight: bold; margin-bottom: 5px; }
.filter-group input, .filter-group select { width: calc(100% - 22px); padding: 10px; border: 1px solid #CCCCCC; }
.price-inputs input { width: 40%; }
.package-list { flex-grow: 1; }
.package-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}
.package-card {
    padding: 15px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.package-card h3 { margin: 10px 0 5px; }
.package-meta { font-size: 12px; color: #666; margin: 0 0 10px; }
.package-price { font-size: 18px; font-weight: bold; margin: 0 0 15px; }
```
---
### **Module: Package Details Page**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Package Details Page</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header class="page-header">
        <div class="logo">Company Logo</div>
        <nav>
            <a href="#">Home</a>
            <a href="#">Packages</a>
            <a href="#">[User Name]</a>
        </nav>
    </header>
    <main class="page-container">
        <div class="package-details-grid">
            <div class="package-gallery">
                <div class="main-image image-placeholder"></div>
                <div class="thumbnail-grid">
                    <div class="thumb-image image-placeholder"></div>
                    <div class="thumb-image image-placeholder"></div>
                    <div class="thumb-image image-placeholder"></div>
                    <div class="thumb-image image-placeholder"></div>
                </div>
            </div>
            <div class="package-info">
                <h1>Adventure in the Alps</h1>
                <p class="meta-info">7 Days | Adventure | Max 12 People</p>
                <p class="price">$1,200 per person</p>
                <button class="btn">Book Now</button>
                <div class="description-section">
                    <p>A short description of the tour goes here. It will highlight the key attractions and experiences that travelers can expect on this exciting journey through the mountains.</p>
                </div>
            </div>
        </div>
        <div class="package-tabs">
            <div class="tab-nav">
                <a href="#" class="active">Itinerary</a>
                <a href="#">Inclusions</a>
                <a href="#">Exclusions</a>
                <a href="#">Reviews</a>
            </div>
            <div class="tab-content">
                <h3>Day-by-Day Itinerary</h3>
                <p><strong>Day 1:</strong> Arrival and Check-in. Lorem ipsum dolor sit amet...</p>
                <p><strong>Day 2:</strong> Mountain Hike. Consectetur adipiscing elit...</p>
                <p><strong>Day 3:</strong> Local Village Tour. Sed do eiusmod tempor incididunt...</p>
            </div>
        </div>
    </main>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Package Details Page */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333; margin: 0; padding: 0; }
.btn { display: block; width: 100%; padding: 10px; background-color: #666666; color: #FFFFFF; text-align: center; border: none; font-size: 16px; cursor: pointer; }
a { color: #333; text-decoration: underline; }
a:hover { text-decoration: none; }
h1, h2, h3 { margin-top: 0; }
.image-placeholder { background-color: #E0E0E0; border: 1px solid #CCCCCC; width: 100%; position: relative; }
.image-placeholder::before, .image-placeholder::after { content: ''; position: absolute; left: 50%; top: 50%; width: 1px; height: 90%; background-color: #999; transform-origin: center; }
.image-placeholder::before { transform: translate(-50%, -50%) rotate(45deg); }
.image-placeholder::after { transform: translate(-50%, -50%) rotate(-45deg); }
/* --- Module-Specific Styles --- */
.page-header { display: flex; justify-content: space-between; align-items: center; padding: 15px 30px; border-bottom: 1px solid #CCCCCC; background-color: #F5F5F5; }
.logo { font-weight: bold; font-size: 20px; }
.page-header nav a { margin-left: 20px; }
.page-container { max-width: 1200px; margin: 20px auto; padding: 20px; }
.package-details-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 30px; margin-bottom: 30px; }
.main-image { height: 400px; margin-bottom: 10px; }
.thumbnail-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
.thumb-image { height: 80px; }
.package-info { padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; }
.package-info h1 { margin-bottom: 5px; }
.meta-info { color: #666; font-size: 14px; margin: 0 0 15px; }
.price { font-size: 24px; font-weight: bold; margin: 0 0 20px; }
.description-section { margin-top: 20px; font-size: 14px; }
.package-tabs { border: 1px solid #CCCCCC; background-color: #F5F5F5; }
.tab-nav { display: flex; border-bottom: 1px solid #CCCCCC; }
.tab-nav a { padding: 15px 20px; text-decoration: none; border-right: 1px solid #CCCCCC; }
.tab-nav a.active { background-color: #FFFFFF; font-weight: bold; }
.tab-content { padding: 20px; }
```
---
### **Module: Booking Confirmation Page**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Booking Confirmation</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header class="page-header">
        <div class="logo">Company Logo</div>
        <nav><span>Booking Step 1 of 2</span></nav>
    </header>
    <main class="page-container">
        <div class="booking-layout">
            <section class="traveler-details">
                <h2>Traveler Information</h2>
                <form>
                    <div class="form-group">
                        <label for="travelers">Number of Travelers</label>
                        <select id="travelers">
                            <option>1</option>
                            <option>2</option>
                            <option>3</option>
                        </select>
                    </div>
                    <div class="traveler-form">
                        <h3>Traveler 1 (Lead)</h3>
                        <div class="form-group">
                            <label>Full Name</label>
                            <input type="text">
                        </div>
                        <div class="form-group">
                            <label>Email</label>
                            <input type="email">
                        </div>
                        <div class="form-group">
                            <label>Phone</label>
                            <input type="tel">
                        </div>
                    </div>
                    <button type="submit" class="btn">Proceed to Payment</button>
                </form>
            </section>
            <aside class="booking-summary">
                <h3>Booking Summary</h3>
                <div class="summary-item">
                    <div class="image-placeholder"></div>
                    <h4>Adventure in the Alps</h4>
                    <p>7 Days | 2 Travelers</p>
                </div>
                <div class="price-details">
                    <p><span>Base Price:</span> <span>$2,400</span></p>
                    <p><span>Taxes & Fees:</span> <span>$240</span></p>
                    <hr>
                    <p class="total"><span>Total Price:</span> <span>$2,640</span></p>
                </div>
                <div class="cancellation-policy">
                    <h4>Cancellation Policy</h4>
                    <p>Free cancellation up to 30 days before the trip.</p>
                </div>
            </aside>
        </div>
    </main>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Booking Confirmation Page */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333; margin: 0; padding: 0; }
.btn { display: block; width: 100%; padding: 10px; background-color: #666666; color: #FFFFFF; text-align: center; border: none; font-size: 16px; cursor: pointer; }
h1, h2, h3 { margin-top: 0; }
.image-placeholder { background-color: #E0E0E0; border: 1px solid #CCCCCC; width: 100%; height: 100px; position: relative; margin-bottom: 10px; }
.image-placeholder::before, .image-placeholder::after { content: ''; position: absolute; left: 50%; top: 50%; width: 1px; height: 90%; background-color: #999; transform-origin: center; }
.image-placeholder::before { transform: translate(-50%, -50%) rotate(45deg); }
.image-placeholder::after { transform: translate(-50%, -50%) rotate(-45deg); }
/* --- Module-Specific Styles --- */
.page-header { display: flex; justify-content: space-between; align-items: center; padding: 15px 30px; border-bottom: 1px solid #CCCCCC; background-color: #F5F5F5; }
.logo { font-weight: bold; font-size: 20px; }
.page-container { max-width: 1100px; margin: 20px auto; padding: 20px; }
.booking-layout { display: grid; grid-template-columns: 2fr 1fr; gap: 30px; }
.traveler-details { padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; }
.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.form-group input, .form-group select { width: calc(100% - 22px); padding: 10px; border: 1px solid #CCCCCC; }
.traveler-form { border-top: 1px solid #CCCCCC; margin-top: 20px; padding-top: 20px; }
.traveler-form h3 { margin-bottom: 15px; }
.booking-summary { padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; }
.summary-item p { margin: 5px 0; }
.price-details { margin: 20px 0; }
.price-details p { display: flex; justify-content: space-between; margin: 8px 0; }
.price-details hr { border: 0; border-top: 1px solid #CCCCCC; margin: 10px 0; }
.price-details .total { font-weight: bold; font-size: 18px; }
.cancellation-policy { margin-top: 20px; font-size: 12px; }
```
---
### **Module: Payment Page**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Payment Page</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header class="page-header">
        <div class="logo">Company Logo</div>
        <nav><span>Booking Step 2 of 2</span></nav>
    </header>
    <main class="page-container">
        <div class="payment-layout">
            <section class="payment-methods">
                <h2>Select Payment Method</h2>
                <div class="method-options">
                    <div class="option active">[ ] Credit/Debit Card</div>
                    <div class="option">[ ] Net Banking</div>
                    <div class="option">[ ] UPI</div>
                    <div class="option">[ ] Wallets</div>
                </div>
                <form class="payment-form">
                    <div class="form-group">
                        <label>Card Number</label>
                        <input type="text" placeholder="XXXX XXXX XXXX XXXX">
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Expiry Date</label>
                            <input type="text" placeholder="MM/YY">
                        </div>
                        <div class="form-group">
                            <label>CVV</label>
                            <input type="text" placeholder="XXX">
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Name on Card</label>
                        <input type="text">
                    </div>
                    <button type="submit" class="btn">Pay $2,640</button>
                </form>
            </section>
            <aside class="booking-summary">
                <h3>Booking Summary</h3>
                <div class="summary-item">
                    <h4>Adventure in the Alps</h4>
                    <p>7 Days | 2 Travelers</p>
                </div>
                <div class="price-details">
                    <p class="total"><span>Total Price:</span> <span>$2,640</span></p>
                </div>
                <div class="secure-info">
                    <p>[Lock Icon] All transactions are secure and encrypted.</p>
                </div>
            </aside>
        </div>
    </main>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Payment Page */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333; margin: 0; padding: 0; }
.btn { display: block; width: 100%; padding: 10px; background-color: #666666; color: #FFFFFF; text-align: center; border: none; font-size: 16px; cursor: pointer; }
h1, h2, h3 { margin-top: 0; }
/* --- Module-Specific Styles --- */
.page-header { display: flex; justify-content: space-between; align-items: center; padding: 15px 30px; border-bottom: 1px solid #CCCCCC; background-color: #F5F5F5; }
.logo { font-weight: bold; font-size: 20px; }
.page-container { max-width: 900px; margin: 20px auto; padding: 20px; }
.payment-layout { display: grid; grid-template-columns: 2fr 1fr; gap: 30px; }
.payment-methods { padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; }
.method-options { display: flex; justify-content: space-between; margin-bottom: 20px; border: 1px solid #CCCCCC; }
.method-options .option { padding: 15px; width: 100%; text-align: center; border-right: 1px solid #CCCCCC; cursor: pointer; }
.method-options .option:last-child { border-right: none; }
.method-options .option.active { background-color: #FFFFFF; font-weight: bold; }
.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.form-group input { width: calc(100% - 22px); padding: 10px; border: 1px solid #CCCCCC; }
.form-row { display: flex; gap: 15px; }
.form-row .form-group { width: 100%; }
.booking-summary { padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; }
.summary-item p { margin: 5px 0; }
.price-details { margin: 20px 0; }
.price-details .total { font-weight: bold; font-size: 18px; display: flex; justify-content: space-between; }
.secure-info { margin-top: 20px; font-size: 12px; text-align: center; }
```
---
### **Module: Customer Dashboard (Overview)**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Customer Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="dashboard-layout">
        <aside class="sidebar">
            <div class="logo">Company Logo</div>
            <nav class="sidebar-nav">
                <a href="#" class="active">[ ] Dashboard</a>
                <a href="#">[ ] My Bookings</a>
                <a href="#">[ ] Profile</a>
                <a href="#">[ ] Notifications</a>
            </nav>
            <div class="sidebar-footer">
                <a href="#">[ ] Logout</a>
            </div>
        </aside>
        <div class="main-content">
            <header class="main-header">
                <h1>Dashboard</h1>
                <span>Welcome back, Jane Doe!</span>
            </header>
            <main>
                <section class="stats-cards">
                    <div class="card">
                        <h3>Upcoming Trips</h3>
                        <p class="stat-number">2</p>
                    </div>
                    <div class="card">
                        <h3>Past Trips</h3>
                        <p class="stat-number">5</p>
                    </div>
                    <div class="card">
                        <h3>Unread Messages</h3>
                        <p class="stat-number">3</p>
                    </div>
                </section>
                <section class="recent-bookings">
                    <h2>Recent Bookings</h2>
                    <div class="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Package Name</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Adventure in the Alps</td>
                                    <td>2024-08-15</td>
                                    <td>Confirmed</td>
                                    <td><a href="#">View Details</a></td>
                                </tr>
                                <tr>
                                    <td>Parisian Romance Tour</td>
                                    <td>2024-09-20</td>
                                    <td>Upcoming</td>
                                    <td><a href="#">View Details</a></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Customer Dashboard (Overview) */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333; margin: 0; padding: 0; }
a { color: #333; text-decoration: none; }
a:hover { text-decoration: underline; }
h1, h2, h3 { margin-top: 0; }
/* --- Module-Specific Styles --- */
.dashboard-layout { display: flex; min-height: 100vh; }
.sidebar { width: 220px; background-color: #F5F5F5; border-right: 1px solid #CCCCCC; display: flex; flex-direction: column; }
.sidebar .logo { font-weight: bold; font-size: 20px; padding: 20px; text-align: center; border-bottom: 1px solid #CCCCCC; }
.sidebar-nav { flex-grow: 1; padding: 20px 0; }
.sidebar-nav a { display: block; padding: 15px 20px; }
.sidebar-nav a.active { font-weight: bold; background-color: #E0E0E0; }
.sidebar-footer { padding: 20px; border-top: 1px solid #CCCCCC; }
.main-content { flex-grow: 1; display: flex; flex-direction: column; }
.main-header { display: flex; justify-content: space-between; align-items: center; padding: 20px; border-bottom: 1px solid #CCCCCC; background-color: #F5F5F5; }
.main-content main { padding: 20px; }
.stats-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 30px; }
.card { padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; }
.stat-number { font-size: 36px; font-weight: bold; margin: 10px 0 0; }
.recent-bookings h2 { margin-bottom: 15px; }
.table-container { border: 1px solid #CCCCCC; }
table { width: 100%; border-collapse: collapse; }
th, td { padding: 12px 15px; text-align: left; border-bottom: 1px solid #CCCCCC; }
thead { background-color: #F5F5F5; }
tbody tr:last-child td { border-bottom: none; }
td a { text-decoration: underline; }
```
---
### **Module: Customer Booking History Page**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Customer Booking History</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="dashboard-layout">
        <aside class="sidebar">
            <div class="logo">Company Logo</div>
            <nav class="sidebar-nav">
                <a href="#">[ ] Dashboard</a>
                <a href="#" class="active">[ ] My Bookings</a>
                <a href="#">[ ] Profile</a>
                <a href="#">[ ] Notifications</a>
            </nav>
            <div class="sidebar-footer">
                <a href="#">[ ] Logout</a>
            </div>
        </aside>
        <div class="main-content">
            <header class="main-header">
                <h1>My Bookings</h1>
            </header>
            <main>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Booking ID</th>
                                <th>Package Name</th>
                                <th>Booking Date</th>
                                <th>Travel Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>#BK12345</td>
                                <td>Adventure in the Alps</td>
                                <td>2024-06-01</td>
                                <td>2024-08-15</td>
                                <td>Confirmed</td>
                                <td><a href="#">View Itinerary</a> | <a href="#">Cancel</a></td>
                            </tr>
                            <tr>
                                <td>#BK12346</td>
                                <td>Parisian Romance Tour</td>
                                <td>2024-07-10</td>
                                <td>2024-09-20</td>
                                <td>Upcoming</td>
                                <td><a href="#">View Itinerary</a> | <a href="#">Cancel</a></td>
                            </tr>
                            <tr>
                                <td>#BK11987</td>
                                <td>Tropical Island Getaway</td>
                                <td>2023-11-05</td>
                                <td>2024-01-10</td>
                                <td>Completed</td>
                                <td><a href="#">View Itinerary</a></td>
                            </tr>
                            <tr>
                                <td>#BK11850</td>
                                <td>City Exploration</td>
                                <td>2023-09-01</td>
                                <td>2023-10-15</td>
                                <td>Cancelled</td>
                                <td><a href="#">View Details</a></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Customer Booking History Page */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333; margin: 0; padding: 0; }
a { color: #333; text-decoration: none; }
a:hover { text-decoration: underline; }
h1, h2, h3 { margin-top: 0; }
/* --- Module-Specific Styles --- */
.dashboard-layout { display: flex; min-height: 100vh; }
.sidebar { width: 220px; background-color: #F5F5F5; border-right: 1px solid #CCCCCC; display: flex; flex-direction: column; }
.sidebar .logo { font-weight: bold; font-size: 20px; padding: 20px; text-align: center; border-bottom: 1px solid #CCCCCC; }
.sidebar-nav { flex-grow: 1; padding: 20px 0; }
.sidebar-nav a { display: block; padding: 15px 20px; }
.sidebar-nav a.active { font-weight: bold; background-color: #E0E0E0; }
.sidebar-footer { padding: 20px; border-top: 1px solid #CCCCCC; }
.main-content { flex-grow: 1; display: flex; flex-direction: column; }
.main-header { padding: 20px; border-bottom: 1px solid #CCCCCC; background-color: #F5F5F5; }
.main-content main { padding: 20px; }
.table-container { border: 1px solid #CCCCCC; }
table { width: 100%; border-collapse: collapse; }
th, td { padding: 12px 15px; text-align: left; border-bottom: 1px solid #CCCCCC; }
thead { background-color: #F5F5F5; }
tbody tr:last-child td { border-bottom: none; }
td a { text-decoration: underline; }
```
---
### **Module: Itinerary Details Page**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Itinerary Details</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="dashboard-layout">
        <aside class="sidebar">
            <div class="logo">Company Logo</div>
            <nav class="sidebar-nav">
                <a href="#">[ ] Dashboard</a>
                <a href="#" class="active">[ ] My Bookings</a>
                <a href="#">[ ] Profile</a>
            </nav>
            <div class="sidebar-footer">
                <a href="#">[ ] Logout</a>
            </div>
        </aside>
        <div class="main-content">
            <header class="main-header">
                <h1>Itinerary: Adventure in the Alps</h1>
                <span>Travel Dates: Aug 15, 2024 - Aug 21, 2024</span>
            </header>
            <main>
                <div class="itinerary-actions">
                    <button class="btn">[ ] Download PDF</button>
                    <button class="btn">[ ] Print Itinerary</button>
                </div>
                <div class="itinerary-day">
                    <h3>Day 1: Arrival & Welcome Dinner</h3>
                    <p>Details about the first day's activities, hotel check-in information, and the welcome dinner schedule. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </div>
                <div class="itinerary-day">
                    <h3>Day 2: Mountain Hike & Picnic</h3>
                    <p>Information on the guided hike, what to bring, difficulty level, and details about the picnic lunch. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                </div>
                <div class="itinerary-day">
                    <h3>Day 3: Local Village Exploration</h3>
                    <p>Schedule for visiting a local village, cultural experiences, and free time for shopping. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
                </div>
                <div class="documents-section">
                    <h2>Travel Documents</h2>
                    <ul>
                        <li><a href="#">[File Icon] Flight_Tickets.pdf</a></li>
                        <li><a href="#">[File Icon] Hotel_Voucher.pdf</a></li>
                        <li><a href="#">[File Icon] Tour_Confirmation.pdf</a></li>
                    </ul>
                </div>
            </main>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Itinerary Details Page */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333; margin: 0; padding: 0; }
a { color: #333; text-decoration: none; }
a:hover { text-decoration: underline; }
h1, h2, h3 { margin-top: 0; }
.btn { padding: 10px 20px; background-color: #666666; color: #FFFFFF; text-align: center; border: none; font-size: 14px; cursor: pointer; }
/* --- Module-Specific Styles --- */
.dashboard-layout { display: flex; min-height: 100vh; }
.sidebar { width: 220px; background-color: #F5F5F5; border-right: 1px solid #CCCCCC; display: flex; flex-direction: column; }
.sidebar .logo { font-weight: bold; font-size: 20px; padding: 20px; text-align: center; border-bottom: 1px solid #CCCCCC; }
.sidebar-nav { flex-grow: 1; padding: 20px 0; }
.sidebar-nav a { display: block; padding: 15px 20px; }
.sidebar-nav a.active { font-weight: bold; background-color: #E0E0E0; }
.sidebar-footer { padding: 20px; border-top: 1px solid #CCCCCC; }
.main-content { flex-grow: 1; display: flex; flex-direction: column; }
.main-header { padding: 20px; border-bottom: 1px solid #CCCCCC; background-color: #F5F5F5; }
.main-header span { font-size: 14px; color: #666; }
.main-content main { padding: 20px; }
.itinerary-actions { margin-bottom: 20px; display: flex; gap: 10px; }
.itinerary-day { padding: 15px; border: 1px solid #CCCCCC; background-color: #F5F5F5; margin-bottom: 15px; }
.itinerary-day h3 { margin-bottom: 10px; }
.documents-section { margin-top: 30px; }
.documents-section h2 { margin-bottom: 10px; }
.documents-section ul { list-style: none; padding: 0; }
.documents-section li { margin-bottom: 8px; }
.documents-section li a { text-decoration: underline; }
```
---
### **Module: Admin Dashboard (Overview)**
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
    <div class="dashboard-layout">
        <aside class="sidebar">
            <div class="logo">Admin Panel</div>
            <nav class="sidebar-nav">
                <a href="#" class="active">[ ] Dashboard</a>
                <a href="#">[ ] Packages</a>
                <a href="#">[ ] Bookings</a>
                <a href="#">[ ] Users</a>
                <a href="#">[ ] Reports</a>
            </nav>
            <div class="sidebar-footer">
                <a href="#">[ ] Logout</a>
            </div>
        </aside>
        <div class="main-content">
            <header class="main-header">
                <h1>Dashboard Overview</h1>
                <span>Welcome, Admin!</span>
            </header>
            <main>
                <section class="stats-cards">
                    <div class="card">
                        <h3>Total Revenue</h3>
                        <p class="stat-number">$150,450</p>
                    </div>
                    <div class="card">
                        <h3>Total Bookings</h3>
                        <p class="stat-number">1,230</p>
                    </div>
                    <div class="card">
                        <h3>New Customers</h3>
                        <p class="stat-number">85</p>
                    </div>
                     <div class="card">
                        <h3>Pending Approvals</h3>
                        <p class="stat-number">12</p>
                    </div>
                </section>
                <section class="recent-activity">
                    <h2>Recent Activity</h2>
                    <div class="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Activity</th>
                                    <th>User</th>
                                    <th>Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>New Booking (#BK12345)</td>
                                    <td>Jane Doe</td>
                                    <td>2024-06-01 10:30 AM</td>
                                </tr>
                                <tr>
                                    <td>New User Registered</td>
                                    <td>John Smith</td>
                                    <td>2024-06-01 09:15 AM</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Admin Dashboard (Overview) */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333; margin: 0; padding: 0; }
a { color: #333; text-decoration: none; }
a:hover { text-decoration: underline; }
h1, h2, h3 { margin-top: 0; }
/* --- Module-Specific Styles --- */
.dashboard-layout { display: flex; min-height: 100vh; }
.sidebar { width: 220px; background-color: #F5F5F5; border-right: 1px solid #CCCCCC; display: flex; flex-direction: column; }
.sidebar .logo { font-weight: bold; font-size: 20px; padding: 20px; text-align: center; border-bottom: 1px solid #CCCCCC; }
.sidebar-nav { flex-grow: 1; padding: 20px 0; }
.sidebar-nav a { display: block; padding: 15px 20px; }
.sidebar-nav a.active { font-weight: bold; background-color: #E0E0E0; }
.sidebar-footer { padding: 20px; border-top: 1px solid #CCCCCC; }
.main-content { flex-grow: 1; display: flex; flex-direction: column; }
.main-header { display: flex; justify-content: space-between; align-items: center; padding: 20px; border-bottom: 1px solid #CCCCCC; background-color: #F5F5F5; }
.main-content main { padding: 20px; }
.stats-cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 30px; }
.card { padding: 20px; border: 1px solid #CCCCCC; background-color: #F5F5F5; }
.stat-number { font-size: 32px; font-weight: bold; margin: 10px 0 0; }
.recent-activity h2 { margin-bottom: 15px; }
.table-container { border: 1px solid #CCCCCC; }
table { width: 100%; border-collapse: collapse; }
th, td { padding: 12px 15px; text-align: left; border-bottom: 1px solid #CCCCCC; }
thead { background-color: #F5F5F5; }
tbody tr:last-child td { border-bottom: none; }
```
---
### **Module: Admin Package Management Dashboard**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin Package Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="dashboard-layout">
        <aside class="sidebar">
            <div class="logo">Admin Panel</div>
            <nav class="sidebar-nav">
                <a href="#">[ ] Dashboard</a>
                <a href="#" class="active">[ ] Packages</a>
                <a href="#">[ ] Bookings</a>
                <a href="#">[ ] Users</a>
                <a href="#">[ ] Reports</a>
            </nav>
            <div class="sidebar-footer">
                <a href="#">[ ] Logout</a>
            </div>
        </aside>
        <div class="main-content">
            <header class="main-header">
                <h1>Manage Travel Packages</h1>
                <button class="btn">[+] Add New Package</button>
            </header>
            <main>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Package Name</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Duration</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Adventure in the Alps</td>
                                <td>Adventure</td>
                                <td>$1,200</td>
                                <td>7 Days</td>
                                <td>Active</td>
                                <td><a href="#">Edit</a> | <a href="#">Delete</a></td>
                            </tr>
                            <tr>
                                <td>Parisian Romance Tour</td>
                                <td>Luxury</td>
                                <td>$2,500</td>
                                <td>5 Days</td>
                                <td>Active</td>
                                <td><a href="#">Edit</a> | <a href="#">Delete</a></td>
                            </tr>
                             <tr>
                                <td>Tropical Island Getaway</td>
                                <td>International</td>
                                <td>$3,000</td>
                                <td>10 Days</td>
                                <td>Inactive</td>
                                <td><a href="#">Edit</a> | <a href="#">Delete</a></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Admin Package Management Dashboard */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333; margin: 0; padding: 0; }
a { color: #333; text-decoration: none; }
a:hover { text-decoration: underline; }
h1, h2, h3 { margin-top: 0; }
.btn { padding: 10px 20px; background-color: #666666; color: #FFFFFF; text-align: center; border: none; font-size: 14px; cursor: pointer; }
/* --- Module-Specific Styles --- */
.dashboard-layout { display: flex; min-height: 100vh; }
.sidebar { width: 220px; background-color: #F5F5F5; border-right: 1px solid #CCCCCC; display: flex; flex-direction: column; }
.sidebar .logo { font-weight: bold; font-size: 20px; padding: 20px; text-align: center; border-bottom: 1px solid #CCCCCC; }
.sidebar-nav { flex-grow: 1; padding: 20px 0; }
.sidebar-nav a { display: block; padding: 15px 20px; }
.sidebar-nav a.active { font-weight: bold; background-color: #E0E0E0; }
.sidebar-footer { padding: 20px; border-top: 1px solid #CCCCCC; }
.main-content { flex-grow: 1; display: flex; flex-direction: column; }
.main-header { display: flex; justify-content: space-between; align-items: center; padding: 20px; border-bottom: 1px solid #CCCCCC; background-color: #F5F5F5; }
.main-content main { padding: 20px; }
.table-container { border: 1px solid #CCCCCC; }
table { width: 100%; border-collapse: collapse; }
th, td { padding: 12px 15px; text-align: left; border-bottom: 1px solid #CCCCCC; }
thead { background-color: #F5F5F5; }
tbody tr:last-child td { border-bottom: none; }
td a { text-decoration: underline; }
```
---
### **Module: Admin User Management Dashboard**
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
    <div class="dashboard-layout">
        <aside class="sidebar">
            <div class="logo">Admin Panel</div>
            <nav class="sidebar-nav">
                <a href="#">[ ] Dashboard</a>
                <a href="#">[ ] Packages</a>
                <a href="#">[ ] Bookings</a>
                <a href="#" class="active">[ ] Users</a>
                <a href="#">[ ] Reports</a>
            </nav>
            <div class="sidebar-footer">
                <a href="#">[ ] Logout</a>
            </div>
        </aside>
        <div class="main-content">
            <header class="main-header">
                <h1>Manage Users</h1>
                <button class="btn">[+] Add New User</button>
            </header>
            <main>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Date Joined</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Jane Doe</td>
                                <td>jane.d@example.com</td>
                                <td>Customer</td>
                                <td>2024-05-20</td>
                                <td><a href="#">Edit</a> | <a href="#">Deactivate</a></td>
                            </tr>
                            <tr>
                                <td>John Smith</td>
                                <td>john.s@example.com</td>
                                <td>Customer</td>
                                <td>2024-06-01</td>
                                <td><a href="#">Edit</a> | <a href="#">Deactivate</a></td>
                            </tr>
                             <tr>
                                <td>Alice Johnson</td>
                                <td>alice.j@agent.com</td>
                                <td>Travel Agent</td>
                                <td>2023-11-15</td>
                                <td><a href="#">Edit</a> | <a href="#">Deactivate</a></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Admin User Management Dashboard */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333; margin: 0; padding: 0; }
a { color: #333; text-decoration: none; }
a:hover { text-decoration: underline; }
h1, h2, h3 { margin-top: 0; }
.btn { padding: 10px 20px; background-color: #666666; color: #FFFFFF; text-align: center; border: none; font-size: 14px; cursor: pointer; }
/* --- Module-Specific Styles --- */
.dashboard-layout { display: flex; min-height: 100vh; }
.sidebar { width: 220px; background-color: #F5F5F5; border-right: 1px solid #CCCCCC; display: flex; flex-direction: column; }
.sidebar .logo { font-weight: bold; font-size: 20px; padding: 20px; text-align: center; border-bottom: 1px solid #CCCCCC; }
.sidebar-nav { flex-grow: 1; padding: 20px 0; }
.sidebar-nav a { display: block; padding: 15px 20px; }
.sidebar-nav a.active { font-weight: bold; background-color: #E0E0E0; }
.sidebar-footer { padding: 20px; border-top: 1px solid #CCCCCC; }
.main-content { flex-grow: 1; display: flex; flex-direction: column; }
.main-header { display: flex; justify-content: space-between; align-items: center; padding: 20px; border-bottom: 1px solid #CCCCCC; background-color: #F5F5F5; }
.main-content main { padding: 20px; }
.table-container { border: 1px solid #CCCCCC; }
table { width: 100%; border-collapse: collapse; }
th, td { padding: 12px 15px; text-align: left; border-bottom: 1px solid #CCCCCC; }
thead { background-color: #F5F5F5; }
tbody tr:last-child td { border-bottom: none; }
td a { text-decoration: underline; }
```
---
### **Module: Admin Reports & Analytics Dashboard**
**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Admin Reports & Analytics</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="dashboard-layout">
        <aside class="sidebar">
            <div class="logo">Admin Panel</div>
            <nav class="sidebar-nav">
                <a href="#">[ ] Dashboard</a>
                <a href="#">[ ] Packages</a>
                <a href="#">[ ] Bookings</a>
                <a href="#">[ ] Users</a>
                <a href="#" class="active">[ ] Reports</a>
            </nav>
            <div class="sidebar-footer">
                <a href="#">[ ] Logout</a>
            </div>
        </aside>
        <div class="main-content">
            <header class="main-header">
                <h1>Reports & Analytics</h1>
            </header>
            <main>
                <div class="report-filters">
                    <div class="filter-item">
                        <label>Report Type:</label>
                        <select>
                            <option>Sales Report</option>
                            <option>Booking Statistics</option>
                            <option>Customer Demographics</option>
                        </select>
                    </div>
                    <div class="filter-item">
                        <label>Date Range:</label>
                        <input type="text" value="Last 30 Days">
                    </div>
                    <button class="btn">Generate Report</button>
                </div>
                <div class="report-content">
                    <div class="chart-placeholder">
                        <span>[ Chart: Sales Over Time ]</span>
                    </div>
                    <div class="chart-grid">
                        <div class="chart-placeholder small">
                            <span>[ Pie Chart: Bookings by Category ]</span>
                        </div>
                        <div class="chart-placeholder small">
                             <span>[ Bar Chart: Top 5 Packages ]</span>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Admin Reports & Analytics Dashboard */
/* --- General Wireframe Styles --- */
body { font-family: Arial, Helvetica, sans-serif; background-color: #FFFFFF; color: #333; margin: 0; padding: 0; }
a { color: #333; text-decoration: none; }
h1, h2, h3 { margin-top: 0; }
.btn { padding: 10px 20px; background-color: #666666; color: #FFFFFF; text-align: center; border: none; font-size: 14px; cursor: pointer; }
/* --- Module-Specific Styles --- */
.dashboard-layout { display: flex; min-height: 100vh; }
.sidebar { width: 220px; background-color: #F5F5F5; border-right: 1px solid #CCCCCC; display: flex; flex-direction: column; }
.sidebar .logo { font-weight: bold; font-size: 20px; padding: 20px; text-align: center; border-bottom: 1px solid #CCCCCC; }
.sidebar-nav { flex-grow: 1; padding: 20px 0; }
.sidebar-nav a { display: block; padding: 15px 20px; }
.sidebar-nav a.active { font-weight: bold; background-color: #E0E0E0; }
.sidebar-footer { padding: 20px; border-top: 1px solid #CCCCCC; }
.main-content { flex-grow: 1; display: flex; flex-direction: column; }
.main-header { padding: 20px; border-bottom: 1px solid #CCCCCC; background-color: #F5F5F5; }
.main-content main { padding: 20px; }
.report-filters { display: flex; align-items: center; gap: 20px; padding: 15px; background-color: #F5F5F5; border: 1px solid #CCCCCC; margin-bottom: 20px; }
.filter-item label { font-weight: bold; margin-right: 10px; }
.filter-item select, .filter-item input { padding: 8px; border: 1px solid #CCCCCC; }
.report-content { margin-top: 20px; }
.chart-placeholder {
    width: 100%;
    height: 300px;
    background-color: #F5F5F5;
    border: 1px solid #CCCCCC;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 16px;
    color: #666;
    margin-bottom: 20px;
}
.chart-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.chart-placeholder.small { height: 250px; }
```