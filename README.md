# BOB MEDIA website

## Run on your computer
1. Install Node.js (current LTS).
2. `npm install`
3. Copy `.env.example` to `.env.local` and fill in both values from Supabase.
4. `npm run dev`, then open http://localhost:3000

## Supabase
Create a project, open SQL Editor and run `supabase/schema.sql`.
Read enquiries in Table Editor.

## GitHub
Create an empty private repository, then in this folder:

    git init
    git add .
    git commit -m "First version"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/bob-media-website.git
    git push -u origin main

## Vercel
Import the repository, add the two variables from `.env.example`, then deploy.
The live business site needs the Pro plan.
