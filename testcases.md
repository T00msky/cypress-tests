# Sweet Shop Test Cases



## 1\. TS\_1 Main Page

* **TC\_1.1** Verify the header with all navigation links is visible
* **TC\_1.2** Verify welcome text is visible
* **TC\_1.3** Verify 'Browse Sweets' button is visible and navigates correctly
* **TC\_1.4** Verify page displays at least 4 popular sweets with correct info



## 2\. TS\_2 Navigation Tests

* **TC\_2.1** "Sweets" page loads from main page correctly
* **TC\_2.2** "About" page loads from main page correctly
* **TC\_2.3** "Login" page loads from main page correctly
* **TC\_2.4** "Basket" page loads from main page correctly
* **TC\_2.5** Main page loads from "Sweets" page correctly
* **TC\_2.6** "About" page loads from "Sweets" page correctly
* **TC\_2.7** "Login" page loads from "Sweets" page correctly
* **TC\_2.8** "Basket" page loads from "Sweets" page correctly
* **TC\_2.9** Main page loads from "About" page correctly
* **TC\_2.10** "Sweets" page loads from "About" page correctly
* **TC\_2.11** "Login" page loads from "About" page correctly
* **TC\_2.12** "Basket" page loads from "About" page correctly
* **TC\_2.13** Main page loads from "Login" page correctly
* **TC\_2.14** "Sweets" page loads from "Login" page correctly
* **TC\_2.15** "About" page loads from "Login" page correctly
* **TC\_2.16** "Basket" page loads from "Login" page correctly
* **TC\_2.17** Main page loads from "Basket" page correctly
* **TC\_2.18** "Sweets" page loads from "Basket" page correctly
* **TC\_2.19** "About" page loads from "Basket" page correctly
* **TC\_2.20** "Login" page loads from "Basket" page correctly



## 3\. TS\_3 Login Page

* **TC\_3.1** Verify the page title is 'Login'
* **TC\_3.2** Verify the page has a description
* **TC\_3.3** Verify the page contains 'email' and 'password' input fields
* **TC\_3.4** Verify the page contains a 'Login' button
* **TC\_3.5** Verify links to Twitter, Facebook, LinkedIn
* **TC\_3.6** Positive login with valid data
* **TC\_3.7** Negative login with wrong email format
* **TC\_3.8** Negative login with empty email
* **TC\_3.9** Negative login with empty password
* **TC\_3.10** Negative login with empty email and empty password



## 4\. TS\_4 About Page

* **TC\_4.1** Verify the page has the title 'Sweet Shop Project'
* **TC\_4.2** Verify the page has a description
* **TC\_4.3** Verify the page has a banner and it matches the year 2018



## 5\. TS\_5 Sweets Page

* **TC\_5.1** Verify the page title is 'Browse sweets'
* **TC\_5.2** Verify each product has a name.
* **TC\_5.3** Verify each product has a price.
* **TC\_5.4** Verify each product has an image.
* **TC\_5.5** Verify each product has a 'Add to Basket' button.



## 6\. TS\_6 Add to Basket Functionality

* **TC\_6.1** Should add random product from Main page to basket and verify
* **TC\_6.2** Should add random product from Sweets page to basket and verify



## 7\. TS\_7 Basket Page (Cart)

* **TC\_7.1** Should show correct product details, count in basket and total price
* **TC\_7.2** Should correctly apply £0.00 for Collect (Free) delivery
* **TC\_7.3** Should correctly apply £1.99 delivery 'Standard shipping (1.99)
* **TC\_7.4** Remove item from basket and verify the basket count and total price is updated
* **TC\_7.5** Empty basket and  verify the basket is empty
* **TC\_7.6** Verify return to basket when  clicking "Cancel" on confirm dialog



## 8\. TS\_8 Checkout Process



### TS\_8.1 Checkout Page Load

* **TC\_8.1.1** Verify the checkout page is accessible
* **TC\_8.1.2** Verify the page displays all basket items



### TS\_8.2 Completing Checkout

* **TC\_8.2.1** Enter valid payment and shipping details
* **TC\_8.2.2** Add shipping costs
* **TC\_8.2.3** Verify checkout was successful
