# 🔐 Invalid Credential Error Solution

## 🚨 Error: `auth/invalid-credential`

This error occurs when Firebase cannot authenticate the provided email and password combination.

## 🔍 **What This Error Means:**

The `auth/invalid-credential` error indicates one of these issues:

1. **Email doesn't exist** in Firebase Authentication
2. **Password is incorrect** for the provided email
3. **Account was created with Google** but you're trying to sign in with email/password
4. **Account was deleted** or disabled
5. **Wrong email address** was entered

## 🛠️ **Solutions:**

### **Solution 1: Check if Account Exists**

1. **Go to the signup page** (`/signup`)
2. **Try to create a new account** with your email
3. If you get "email already in use" error, the account exists
4. If signup succeeds, you didn't have an account before

### **Solution 2: Reset Your Password**

1. **Click "Forgot Password?"** on the login page
2. **Enter your email address**
3. **Check your inbox** (and spam folder) for reset email
4. **Follow the reset link** to create a new password

### **Solution 3: Use Google Sign-in**

If you originally signed up with Google:

1. **Click "Continue with Google"** on the login page
2. **Select your Google account**
3. **This will authenticate you** without needing a password

### **Solution 4: Create a New Account**

If you can't recover your account:

1. **Go to `/signup`**
2. **Create a new account** with your email
3. **Use a different email** if the current one is already registered

## 🧪 **Testing Steps:**

### **Step 1: Verify Account Exists**
```javascript
// In browser console, check if you're already signed in
console.log('Current user:', auth.currentUser);
```

### **Step 2: Test with Different Credentials**
- Try variations of your email (check for typos)
- Try common passwords you might have used
- Check if caps lock is on

### **Step 3: Use Account Recovery**
1. Go to `/account-recovery`
2. Try password reset
3. Try Google sign-in

## 📧 **Common Email Issues:**

- **Gmail variations**: `user@gmail.com` vs `user+tag@gmail.com`
- **Domain variations**: `user@company.com` vs `user@company.co.uk`
- **Typos**: `gamil.com` instead of `gmail.com`
- **Extra spaces**: ` user@email.com ` (with spaces)

## 🔑 **Common Password Issues:**

- **Caps lock**: Check if caps lock is enabled
- **Language keyboard**: Check if you're typing in the wrong language
- **Special characters**: Ensure special characters are typed correctly
- **Password length**: Make sure you're not cutting off the password

## 🆘 **Emergency Solutions:**

### **If Nothing Works:**

1. **Clear browser data**:
   ```javascript
   localStorage.clear();
   sessionStorage.clear();
   ```

2. **Try incognito mode** to rule out browser extensions

3. **Try a different browser** (Chrome, Firefox, Edge)

4. **Check Firebase Console** to see if your account exists

## 📞 **Getting Help:**

If you're still having issues:

1. **Check the browser console** for detailed error messages
2. **Go to `/firebase-test`** to verify Firebase connection
3. **Try the account recovery page** at `/account-recovery`
4. **Contact support** with your email address

## 🎯 **Quick Checklist:**

- [ ] Account exists (try signup first)
- [ ] Email is correct (no typos)
- [ ] Password is correct (check caps lock)
- [ ] Try Google sign-in
- [ ] Try password reset
- [ ] Clear browser cache
- [ ] Try different browser

---

**Remember**: The most common cause is simply entering the wrong password or email. Double-check your credentials before trying other solutions!
