# EmailJS Setup Guide - Urdu/English

## Step 1: EmailJS Account Banayein (Create Account)

1. **Website par jayein:** https://www.emailjs.com/
2. **Sign Up** button par click karein
3. Apna email (mahamalifa@gmail.com) aur password daalein
4. Email verify karein

---

## Step 2: Email Service Add Karein

1. EmailJS dashboard mein **Email Services** par jayein
2. **Add New Service** button par click karein
3. **Gmail** select karein
4. **Connect Account** par click karein
5. Apne Gmail account (mahamalifa@gmail.com) se sign in karein
6. EmailJS ko permission dein
7. **Service ID** copy kar lein (e.g., `service_abc123`)

---

## Step 3: Email Template Banayein

1. Dashboard mein **Email Templates** par jayein
2. **Create New Template** par click karein
3. Template mein ye content paste karein:

```
Subject: New Contact Form Message from {{user_name}}

From: {{user_name}}
Email: {{user_email}}
Subject: {{subject}}

Message:
{{message}}
```

4. **Template ID** copy kar lein (e.g., `template_xyz789`)
5. **Save** karein

---

## Step 4: Public Key Copy Karein

1. Dashboard mein **Account** > **General** par jayein
2. **Public Key** section mein apni key copy karein (e.g., `abcXYZ123_abc`)

---

## Step 5: Credentials Project Mein Add Karein

1. Apne project folder mein `.env.local` file kholein
2. Ye 3 values replace karein:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_abc123
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xyz789
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=abcXYZ123_abc
```

3. File save karein

---

## Step 6: Development Server Restart Karein

Terminal mein:
1. `Ctrl + C` press karein (server stop karne ke liye)
2. `npm run dev` type karein (server restart karne ke liye)

---

## Step 7: Test Karein

1. Apni website par Contact page par jayein
2. Form fill karein aur submit karein
3. Apne email (mahamalifa@gmail.com) mein check karein
4. Message aa jana chahiye!

---

## Important Notes

- ✅ EmailJS **FREE** hai (200 emails/month)
- ✅ Koi backend setup ki zarurat nahi
- ✅ Seedha Gmail par messages aayenge
- ⚠️ `.env.local` file ko **GitHub par upload mat karein**
- ⚠️ Credentials ko **secret** rakhein

---

## Troubleshooting

### Email nahi aa raha?
1. `.env.local` mein credentials check karein
2. Server restart karein
3. EmailJS dashboard mein "Logs" check karein
4. Gmail spam folder check karein

### Error aa raha hai?
1. Browser console mein error dekhen (F12 press karein)
2. Service ID, Template ID, Public Key sahi hain?
3. Internet connection check karein

---

## Support

Agar koi problem ho to:
- EmailJS Documentation: https://www.emailjs.com/docs/
- Mujhe batayein, main help karunga!
