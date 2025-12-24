# Formspree Setup Guide

This guide will help you connect your website's forms (Contact & Schedule Demo) to [Formspree](https://formspree.io) so you can receive emails when users submit them.

## Prerequisites
- A [Formspree account](https://formspree.io/register) (Free tier is sufficient).

## Step 1: Create Forms in Formspree

1.  **Log in** to your Formspree dashboard.
2.  Click **"+ New Form"**.
3.  **Name**: "Kimova Contact Form".
4.  **Target Email**: Enter the email address where you want to receive notifications.
5.  Click **"Create Form"**.
6.  **Copy the Form ID**. It will look something like `mzbjqjzo` (appearing in the URL endpoint `https://formspree.io/f/mzbjqjzo`).
7.  **Repeat** steps 2-6 for the "Kimova Demo Form".

## Step 2: Configure Environment Variables

1.  Open the file named `.env.local` in your project root folder (`d:\KIMOVA AI MAIN WEBSITE\main-website\.env.local`).
2.  Add the following lines to the bottom of the file, replacing the placeholders with your actual Form IDs:

    ```env
    # Formspree Configuration
    NEXT_PUBLIC_FORMSPREE_CONTACT_ID=your_contact_form_id_here
    NEXT_PUBLIC_FORMSPREE_DEMO_ID=your_demo_form_id_here
    ```

    *Example:*
    ```env
    NEXT_PUBLIC_FORMSPREE_CONTACT_ID=mzbjqjzo
    NEXT_PUBLIC_FORMSPREE_DEMO_ID=xqnlenrd
    ```

## Step 3: Restart Development Server

Since environment variables have changed, you must restart your local server.

1.  In your terminal (where `npm run dev` is running).
2.  Press `Ctrl + C` to stop the server.
3.  Run `npm run dev` again.

## Step 4: Verify

1.  Go to your Contact Us page.
2.  Fill out the form and submit.
3.  You should see the "Message Sent!" success screen.
4.  Check your email inbox for the submission.

## Troubleshooting

-   **"Project ID missing"**: Ensure you pasted the IDs correctly in `.env.local` and restarted the server.
-   **Emails not arriving**: Check your Spam folder or Formspree dashboard "Submissions" tab.
