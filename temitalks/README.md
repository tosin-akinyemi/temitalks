# TemiTalks website

Your MC portfolio, built with Next.js.

## Change your text and links
Open **content.ts**. Your headline, story, portfolio events, email and social links are all there.
Change the words between the quotes and save.

## Add your photos
1. Put your photos in the **public/photos** folder (for example `hero.jpg`).
2. In **content.ts**, type the file name, for example `hero: "/photos/hero.jpg"`.

## Booking form
When a visitor sends the form, their email app opens with all their details filled in,
addressed to the email in content.ts.

## Put it online (GitHub + Vercel)
1. Create a new repository on GitHub called `temitalks` and upload all these files.
2. On vercel.com, click **Add New → Project**, choose `temitalks` and click **Deploy**.
3. To use your own domain: project on Vercel → **Settings → Domains**.
