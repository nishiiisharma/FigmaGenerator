### Identified Modules:
- Home Screen
- Purchase Screen
- Purchase with Cashback Screen
- Balance Enquiry Screen
- Mobile Wallet Payment Screen
- Reports Menu Screen
- Report View Screen
- Device Management Screen
- Key Exchange Screen

---

### **Module: Home Screen**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Home Screen</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="pos-screen">
        <div class="header">
            <h1>POS Management App</h1>
            <div class="status-bar">
                <span>[wifi]</span>
                <span>[battery]</span>
                <span>10:30 AM</span>
            </div>
        </div>
        <div class="content">
            <div class="menu-grid">
                <button class="menu-button">Purchase</button>
                <button class="menu-button">Purchase + Cashback</button>
                <button class="menu-button">Balance Enquiry</button>
                <button class="menu-button">Mobile Wallet</button>
                <button class="menu-button">Reports</button>
                <button class="menu-button">Device Management</button>
                <button class="menu-button">Key Exchange</button>
                <button class="menu-button">[Settings]</button>
            </div>
        </div>
        <div class="footer">
            <p>Device ID: ALG-Z100-001 | Version: 1.0</p>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Home Screen */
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
.pos-screen {
    width: 360px;
    height: 640px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
    display: flex;
    flex-direction: column;
}
.header {
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    background-color: #E0E0E0;
    text-align: center;
    position: relative;
}
.header h1 {
    margin: 0;
    font-size: 18px;
}
.status-bar {
    position: absolute;
    top: 5px;
    right: 10px;
    font-size: 12px;
    color: #666;
}
.status-bar span {
    margin-left: 8px;
}
.content {
    flex-grow: 1;
    padding: 20px;
}
.footer {
    padding: 10px;
    border-top: 1px solid #CCCCCC;
    background-color: #E0E0E0;
    text-align: center;
    font-size: 12px;
    color: #666;
}
.footer p {
    margin: 0;
}
/* --- Module-Specific Styles --- */
.menu-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;
    height: 100%;
}
.menu-button {
    background-color: #666666;
    color: #FFFFFF;
    border: 1px solid #333;
    padding: 20px 10px;
    font-size: 16px;
    font-weight: bold;
    text-align: center;
    cursor: pointer;
}
.menu-button:hover {
    background-color: #555;
}
```

---

### **Module: Purchase Screen**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Purchase Screen</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="pos-screen">
        <div class="header">
            <h1>Purchase</h1>
        </div>
        <div class="content">
            <div class="amount-display">
                <label for="amount">Amount (USD)</label>
                <input type="text" id="amount" value="$ 0.00" readonly>
            </div>
            <div class="status-prompt">
                <p>Insert / Swipe / Tap Card</p>
            </div>
            <div class="keypad">
                <button class="keypad-btn">1</button>
                <button class="keypad-btn">2</button>
                <button class="keypad-btn">3</button>
                <button class="keypad-btn">4</button>
                <button class="keypad-btn">5</button>
                <button class="keypad-btn">6</button>
                <button class="keypad-btn">7</button>
                <button class="keypad-btn">8</button>
                <button class="keypad-btn">9</button>
                <button class="keypad-btn">.</button>
                <button class="keypad-btn">0</button>
                <button class="keypad-btn">[backspace]</button>
            </div>
            <div class="action-buttons">
                <button class="btn-secondary">Cancel</button>
                <button class="btn-primary">Confirm Purchase</button>
            </div>
        </div>
        <div class="footer">
            <p>Device ID: ALG-Z100-001</p>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Purchase Screen */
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
.pos-screen {
    width: 360px;
    height: 640px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
    display: flex;
    flex-direction: column;
}
.header {
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    background-color: #E0E0E0;
    text-align: center;
}
.header h1 {
    margin: 0;
    font-size: 18px;
}
.content {
    flex-grow: 1;
    padding: 20px;
    display: flex;
    flex-direction: column;
}
.footer {
    padding: 10px;
    border-top: 1px solid #CCCCCC;
    background-color: #E0E0E0;
    text-align: center;
    font-size: 12px;
    color: #666;
}
.footer p {
    margin: 0;
}
.btn-primary {
    background-color: #666666;
    color: #FFFFFF;
    border: 1px solid #333;
    padding: 12px;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    flex-grow: 1;
}
.btn-secondary {
    background-color: #E0E0E0;
    color: #333;
    border: 1px solid #CCCCCC;
    padding: 12px;
    font-size: 16px;
    cursor: pointer;
    flex-grow: 1;
}
/* --- Module-Specific Styles --- */
.amount-display {
    margin-bottom: 15px;
}
.amount-display label {
    display: block;
    margin-bottom: 5px;
    font-size: 14px;
    color: #666;
}
.amount-display input {
    width: 100%;
    padding: 15px;
    font-size: 24px;
    font-weight: bold;
    text-align: right;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    box-sizing: border-box;
}
.status-prompt {
    text-align: center;
    padding: 15px;
    border: 1px dashed #CCCCCC;
    margin-bottom: 20px;
}
.keypad {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    margin-bottom: 20px;
}
.keypad-btn {
    padding: 15px;
    font-size: 20px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    cursor: pointer;
}
.action-buttons {
    display: flex;
    gap: 10px;
    margin-top: auto;
}
```

---

### **Module: Purchase with Cashback Screen**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Purchase with Cashback Screen</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="pos-screen">
        <div class="header">
            <h1>Purchase + Cashback</h1>
        </div>
        <div class="content">
            <div class="amount-group">
                <label for="purchase-amount">Purchase Amount (USD)</label>
                <input type="text" id="purchase-amount" value="$ 50.00" readonly>
            </div>
            <div class="amount-group">
                <label for="cashback-amount">Cashback Amount (USD)</label>
                <input type="text" id="cashback-amount" value="$ 10.00" readonly>
            </div>
             <div class="total-display">
                <span>TOTAL</span>
                <span>$ 60.00</span>
            </div>
            <div class="status-prompt">
                <p>Insert / Swipe / Tap Card</p>
                <p>Keypad input will populate active field</p>
            </div>
            <div class="action-buttons">
                <button class="btn-secondary">Cancel</button>
                <button class="btn-primary">Confirm Transaction</button>
            </div>
        </div>
        <div class="footer">
            <p>Device ID: ALG-Z100-001</p>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Purchase with Cashback Screen */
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
.pos-screen {
    width: 360px;
    height: 640px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
    display: flex;
    flex-direction: column;
}
.header {
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    background-color: #E0E0E0;
    text-align: center;
}
.header h1 {
    margin: 0;
    font-size: 18px;
}
.content {
    flex-grow: 1;
    padding: 20px;
    display: flex;
    flex-direction: column;
}
.footer {
    padding: 10px;
    border-top: 1px solid #CCCCCC;
    background-color: #E0E0E0;
    text-align: center;
    font-size: 12px;
    color: #666;
}
.footer p {
    margin: 0;
}
.btn-primary {
    background-color: #666666;
    color: #FFFFFF;
    border: 1px solid #333;
    padding: 12px;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    flex-grow: 1;
}
.btn-secondary {
    background-color: #E0E0E0;
    color: #333;
    border: 1px solid #CCCCCC;
    padding: 12px;
    font-size: 16px;
    cursor: pointer;
    flex-grow: 1;
}
/* --- Module-Specific Styles --- */
.amount-group {
    margin-bottom: 15px;
}
.amount-group label {
    display: block;
    margin-bottom: 5px;
    font-size: 14px;
    color: #666;
}
.amount-group input {
    width: 100%;
    padding: 10px;
    font-size: 20px;
    text-align: right;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    box-sizing: border-box;
}
#purchase-amount {
    border: 2px solid #333; /* Indicates active field */
}
.total-display {
    display: flex;
    justify-content: space-between;
    padding: 15px;
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    margin-bottom: 20px;
    font-size: 22px;
    font-weight: bold;
}
.status-prompt {
    text-align: center;
    padding: 15px;
    border: 1px dashed #CCCCCC;
    margin-bottom: 20px;
    flex-grow: 1;
}
.status-prompt p {
    margin: 5px 0;
}
.action-buttons {
    display: flex;
    gap: 10px;
    margin-top: auto;
}
```

---

### **Module: Balance Enquiry Screen**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Balance Enquiry Screen</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="pos-screen">
        <div class="header">
            <h1>Balance Enquiry</h1>
        </div>
        <div class="content">
            <div class="prompt-box">
                <h2>Insert / Swipe / Tap Card</h2>
                <p>to check account balance</p>
            </div>
            <div class="result-box">
                <h3>Available Balance</h3>
                <p class="balance-amount">$ 1,234.56</p>
                <p class="account-info">Account: **** **** **** 1234</p>
            </div>
            <div class="action-buttons">
                <button class="btn-primary">Done</button>
            </div>
        </div>
        <div class="footer">
            <p>Device ID: ALG-Z100-001</p>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Balance Enquiry Screen */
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
.pos-screen {
    width: 360px;
    height: 640px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
    display: flex;
    flex-direction: column;
}
.header {
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    background-color: #E0E0E0;
    text-align: center;
}
.header h1 {
    margin: 0;
    font-size: 18px;
}
.content {
    flex-grow: 1;
    padding: 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.footer {
    padding: 10px;
    border-top: 1px solid #CCCCCC;
    background-color: #E0E0E0;
    text-align: center;
    font-size: 12px;
    color: #666;
}
.footer p {
    margin: 0;
}
.btn-primary {
    background-color: #666666;
    color: #FFFFFF;
    border: 1px solid #333;
    padding: 12px;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    width: 100%;
}
/* --- Module-Specific Styles --- */
.prompt-box {
    text-align: center;
    padding: 40px 20px;
    border: 1px dashed #CCCCCC;
    margin-bottom: 30px;
}
.prompt-box h2 {
    margin: 0 0 10px 0;
    font-size: 20px;
}
.prompt-box p {
    margin: 0;
    font-size: 14px;
    color: #666;
}
.result-box {
    text-align: center;
    padding: 30px 20px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
}
.result-box h3 {
    margin: 0 0 10px 0;
    font-size: 16px;
    font-weight: normal;
    color: #666;
}
.balance-amount {
    font-size: 32px;
    font-weight: bold;
    margin: 0 0 15px 0;
}
.account-info {
    margin: 0;
    font-size: 14px;
    color: #666;
}
.action-buttons {
    margin-top: 30px;
}
```

---

### **Module: Mobile Wallet Payment Screen**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Mobile Wallet Payment Screen</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="pos-screen">
        <div class="header">
            <h1>Mobile Wallet Payment</h1>
        </div>
        <div class="content">
            <div class="amount-info">
                <span>Total Amount:</span>
                <span class="amount">$ 25.50</span>
            </div>
            <p class="instruction">Select a wallet provider:</p>
            <div class="wallet-options">
                <button class="wallet-btn">O’ Mari</button>
                <button class="wallet-btn">Innbucks</button>
                <button class="wallet-btn">Ecocash</button>
            </div>
            <div class="qr-section">
                <p>Scan QR code with your wallet app</p>
                <div class="image-placeholder"></div>
                <p class="status">Waiting for payment...</p>
            </div>
            <div class="action-buttons">
                <button class="btn-secondary">Cancel</button>
            </div>
        </div>
        <div class="footer">
            <p>Device ID: ALG-Z100-001</p>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Mobile Wallet Payment Screen */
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
.pos-screen {
    width: 360px;
    height: 640px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
    display: flex;
    flex-direction: column;
}
.header {
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    background-color: #E0E0E0;
    text-align: center;
}
.header h1 {
    margin: 0;
    font-size: 18px;
}
.content {
    flex-grow: 1;
    padding: 20px;
    display: flex;
    flex-direction: column;
}
.footer {
    padding: 10px;
    border-top: 1px solid #CCCCCC;
    background-color: #E0E0E0;
    text-align: center;
    font-size: 12px;
    color: #666;
}
.footer p {
    margin: 0;
}
.btn-secondary {
    background-color: #E0E0E0;
    color: #333;
    border: 1px solid #CCCCCC;
    padding: 12px;
    font-size: 16px;
    cursor: pointer;
    width: 100%;
}
.image-placeholder {
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
    width: 180px;
    height: 180px;
    margin: 0 auto;
    position: relative;
}
.image-placeholder::before, .image-placeholder::after {
    content: '';
    position: absolute;
    background-color: #999;
    top: 50%;
    left: 0;
    width: 100%;
    height: 1px;
    transform-origin: center;
}
.image-placeholder::before {
    transform: translateY(-50%) rotate(45deg);
}
.image-placeholder::after {
    transform: translateY(-50%) rotate(-45deg);
}
/* --- Module-Specific Styles --- */
.amount-info {
    display: flex;
    justify-content: space-between;
    font-size: 18px;
    padding-bottom: 10px;
    border-bottom: 1px solid #CCCCCC;
    margin-bottom: 20px;
}
.amount-info .amount {
    font-weight: bold;
}
.instruction {
    font-size: 14px;
    color: #666;
    margin-bottom: 10px;
}
.wallet-options {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 25px;
}
.wallet-btn {
    flex-grow: 1;
    padding: 15px 5px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    font-size: 14px;
    font-weight: bold;
    cursor: pointer;
}
.qr-section {
    text-align: center;
    padding: 20px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
}
.qr-section p {
    margin: 0 0 15px 0;
}
.qr-section .status {
    margin: 15px 0 0 0;
    font-weight: bold;
    color: #333;
}
.action-buttons {
    margin-top: auto;
}
```

---

### **Module: Reports Menu Screen**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Reports Menu Screen</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="pos-screen">
        <div class="header">
            <h1>Reports</h1>
        </div>
        <div class="content">
            <ul class="report-list">
                <li class="report-item"><a href="#">Settlement Report</a></li>
                <li class="report-item"><a href="#">Summary Report</a></li>
                <li class="report-item"><a href="#">Batch Report</a></li>
            </ul>
            <div class="action-buttons">
                <button class="btn-secondary">Back to Home</button>
            </div>
        </div>
        <div class="footer">
            <p>Device ID: ALG-Z100-001</p>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Reports Menu Screen */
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
.pos-screen {
    width: 360px;
    height: 640px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
    display: flex;
    flex-direction: column;
}
.header {
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    background-color: #E0E0E0;
    text-align: center;
}
.header h1 {
    margin: 0;
    font-size: 18px;
}
.content {
    flex-grow: 1;
    padding: 20px;
    display: flex;
    flex-direction: column;
}
.footer {
    padding: 10px;
    border-top: 1px solid #CCCCCC;
    background-color: #E0E0E0;
    text-align: center;
    font-size: 12px;
    color: #666;
}
.footer p {
    margin: 0;
}
.btn-secondary {
    background-color: #E0E0E0;
    color: #333;
    border: 1px solid #CCCCCC;
    padding: 12px;
    font-size: 16px;
    cursor: pointer;
    width: 100%;
}
/* --- Module-Specific Styles --- */
.report-list {
    list-style: none;
    padding: 0;
    margin: 0;
    flex-grow: 1;
}
.report-item {
    margin-bottom: 15px;
}
.report-item a {
    display: block;
    padding: 25px 20px;
    background-color: #FFFFFF;
    border: 1px solid #CCCCCC;
    text-decoration: none;
    color: #333;
    font-size: 18px;
    font-weight: bold;
}
.report-item a:hover {
    text-decoration: underline;
}
.action-buttons {
    margin-top: auto;
}
```

---

### **Module: Report View Screen**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Report View Screen</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="pos-screen">
        <div class="header">
            <h1>Settlement Report</h1>
        </div>
        <div class="content">
            <div class="report-filters">
                <label for="date-range">Date:</label>
                <input type="text" id="date-range" value="Dec 30, 2024">
            </div>
            <div class="report-table-container">
                <table class="report-table">
                    <thead>
                        <tr>
                            <th>Time</th>
                            <th>Type</th>
                            <th>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>09:15</td>
                            <td>Purchase</td>
                            <td>$45.00</td>
                        </tr>
                        <tr>
                            <td>09:22</td>
                            <td>Cashback</td>
                            <td>$60.00</td>
                        </tr>
                        <tr>
                            <td>09:40</td>
                            <td>Wallet</td>
                            <td>$12.50</td>
                        </tr>
                        <tr>
                            <td>10:05</td>
                            <td>Purchase</td>
                            <td>$110.20</td>
                        </tr>
                    </tbody>
                </table>
            </div>
             <div class="report-summary">
                <p><strong>Total Transactions:</strong> 4</p>
                <p><strong>Total Amount:</strong> $227.70</p>
            </div>
            <div class="action-buttons">
                <button class="btn-secondary">Back</button>
                <button class="btn-primary">[Print]</button>
            </div>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Report View Screen */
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
.pos-screen {
    width: 360px;
    height: 640px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
    display: flex;
    flex-direction: column;
}
.header {
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    background-color: #E0E0E0;
    text-align: center;
}
.header h1 {
    margin: 0;
    font-size: 18px;
}
.content {
    flex-grow: 1;
    padding: 15px;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
}
.btn-primary {
    background-color: #666666;
    color: #FFFFFF;
    border: 1px solid #333;
    padding: 12px;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    flex-grow: 1;
}
.btn-secondary {
    background-color: #E0E0E0;
    color: #333;
    border: 1px solid #CCCCCC;
    padding: 12px;
    font-size: 16px;
    cursor: pointer;
    flex-grow: 1;
}
/* --- Module-Specific Styles --- */
.report-filters {
    display: flex;
    align-items: center;
    margin-bottom: 15px;
}
.report-filters label {
    margin-right: 10px;
    font-weight: bold;
}
.report-filters input {
    flex-grow: 1;
    padding: 8px;
    border: 1px solid #CCCCCC;
    font-size: 14px;
}
.report-table-container {
    flex-grow: 1;
    border: 1px solid #CCCCCC;
    background: #FFFFFF;
}
.report-table {
    width: 100%;
    border-collapse: collapse;
}
.report-table th, .report-table td {
    padding: 10px;
    text-align: left;
    border-bottom: 1px solid #CCCCCC;
}
.report-table th {
    background-color: #E0E0E0;
    font-size: 14px;
}
.report-table td {
    font-size: 14px;
}
.report-summary {
    padding: 15px;
    margin-top: 15px;
    background-color: #E0E0E0;
    border: 1px solid #CCCCCC;
}
.report-summary p {
    margin: 5px 0;
    display: flex;
    justify-content: space-between;
}
.action-buttons {
    display: flex;
    gap: 10px;
    margin-top: 15px;
}
```

---

### **Module: Device Management Screen**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Device Management Screen</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="admin-panel">
        <div class="header">
            <h1>Device Management</h1>
        </div>
        <div class="content">
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Device ID</th>
                            <th>Location</th>
                            <th>Status</th>
                            <th>Version</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>ALG-Z100-001</td>
                            <td>Store A</td>
                            <td>Online</td>
                            <td>1.0</td>
                            <td><button class="btn-action">Push Update</button></td>
                        </tr>
                        <tr>
                            <td>ALG-Z100-002</td>
                            <td>Store A</td>
                            <td>Offline</td>
                            <td>1.0</td>
                            <td><button class="btn-action" disabled>Push Update</button></td>
                        </tr>
                        <tr>
                            <td>ALG-Z100-003</td>
                            <td>Store B</td>
                            <td>Online</td>
                            <td>0.9</td>
                            <td><button class="btn-action">Push Update</button></td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div class="action-buttons">
                 <button class="btn-secondary">Back to Home</button>
                 <button class="btn-primary">Update All Devices</button>
            </div>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Device Management Screen */
/* --- General Wireframe Styles --- */
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #FFFFFF;
    color: #333;
    margin: 0;
    padding: 20px;
}
.admin-panel {
    width: 100%;
    max-width: 960px;
    margin: auto;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
}
.header {
    padding: 15px 20px;
    border-bottom: 1px solid #CCCCCC;
    background-color: #E0E0E0;
}
.header h1 {
    margin: 0;
    font-size: 20px;
}
.content {
    padding: 20px;
}
.btn-primary {
    background-color: #666666;
    color: #FFFFFF;
    border: 1px solid #333;
    padding: 10px 15px;
    font-size: 14px;
    font-weight: bold;
    cursor: pointer;
}
.btn-secondary {
    background-color: #E0E0E0;
    color: #333;
    border: 1px solid #CCCCCC;
    padding: 10px 15px;
    font-size: 14px;
    cursor: pointer;
}
/* --- Module-Specific Styles --- */
.table-container {
    width: 100%;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    margin-bottom: 20px;
}
table {
    width: 100%;
    border-collapse: collapse;
}
th, td {
    padding: 12px 15px;
    text-align: left;
    border-bottom: 1px solid #CCCCCC;
}
thead tr {
    background-color: #E0E0E0;
}
th {
    font-size: 14px;
    font-weight: bold;
}
td {
    font-size: 14px;
}
.btn-action {
    background-color: #FFFFFF;
    border: 1px solid #CCCCCC;
    padding: 5px 10px;
    font-size: 12px;
    cursor: pointer;
}
.btn-action:disabled {
    color: #999;
    cursor: not-allowed;
}
.action-buttons {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
}
```

---

### **Module: Key Exchange Screen**

**HTML:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wireframe - Key Exchange Screen</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="pos-screen">
        <div class="header">
            <h1>Remote Key Exchange</h1>
        </div>
        <div class="content">
            <div class="status-card">
                <div class="status-item">
                    <span class="label">Status</span>
                    <span class="value success">Success</span>
                </div>
                <div class="status-item">
                    <span class="label">Last Exchange</span>
                    <span class="value">2024-12-29 03:00 UTC</span>
                </div>
                <div class="status-item">
                    <span class="label">Next Scheduled</span>
                    <span class="value">2024-12-30 03:00 UTC</span>
                </div>
            </div>
            <div class="action-buttons">
                <button class="btn-primary">Initiate Manual Key Exchange</button>
                <button class="btn-secondary">Back to Home</button>
            </div>
        </div>
        <div class="footer">
            <p>Device ID: ALG-Z100-001</p>
        </div>
    </div>
</body>
</html>
```

**CSS:**
```css
/* CSS for Wireframe: Key Exchange Screen */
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
.pos-screen {
    width: 360px;
    height: 640px;
    border: 1px solid #CCCCCC;
    background-color: #F5F5F5;
    display: flex;
    flex-direction: column;
}
.header {
    padding: 15px;
    border-bottom: 1px solid #CCCCCC;
    background-color: #E0E0E0;
    text-align: center;
}
.header h1 {
    margin: 0;
    font-size: 18px;
}
.content {
    flex-grow: 1;
    padding: 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.footer {
    padding: 10px;
    border-top: 1px solid #CCCCCC;
    background-color: #E0E0E0;
    text-align: center;
    font-size: 12px;
    color: #666;
}
.footer p {
    margin: 0;
}
.btn-primary {
    background-color: #666666;
    color: #FFFFFF;
    border: 1px solid #333;
    padding: 12px;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    width: 100%;
}
.btn-secondary {
    background-color: #E0E0E0;
    color: #333;
    border: 1px solid #CCCCCC;
    padding: 12px;
    font-size: 16px;
    cursor: pointer;
    width: 100%;
}
/* --- Module-Specific Styles --- */
.status-card {
    padding: 25px;
    border: 1px solid #CCCCCC;
    background-color: #FFFFFF;
    margin-bottom: 30px;
}
.status-item {
    display: flex;
    justify-content: space-between;
    padding: 15px 0;
    font-size: 16px;
}
.status-item + .status-item {
    border-top: 1px solid #E0E0E0;
}
.status-item .label {
    color: #666;
}
.status-item .value {
    font-weight: bold;
}
.status-item .value.success {
    color: #333; /* No green in grayscale */
}
.action-buttons {
    display: flex;
    flex-direction: column;
    gap: 15px;
}
```