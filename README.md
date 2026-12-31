# I-E³S Lab website

The website of the I-E³S Lab, [i-e3s-lab.com](https://i-e3s-lab.com). It is a [Next.js](https://nextjs.org) site on Vercel: every change on the branch `main` is published.

## Edit the website

Open [i-e3s-lab.com/admin](https://i-e3s-lab.com/admin) and sign in.

- **On the page itself:** press **Edit on the website**, or **Edit this page** at the bottom of any page. Click a text or picture, change it, then press **Save draft** or **Publish**.
- **In the admin page:** add, delete, hide and order items, and change dates, links and choices from a list.

Visitors see a change only after it is published, about a minute later. Under **Accounts** an Admin sees everyone who can sign in, adds people and changes roles:

| | Admin | Manager | RA |
| --- | --- | --- | --- |
| Write drafts, add pictures, send for approval | yes | yes | yes |
| Publish, send back or discard anyone's work | yes | yes | no |
| Delete items for good | yes | no | no |
| Add and remove accounts, change roles | yes | no | no |

The account from `CMS_ID` is always an Admin. To change what a role can do, edit the lists in `src/server/roles.mjs`.

A few fixed words, such as menu names and headings like "Research areas", are in the code. News stories are Markdown; the signs `<` and `{` have a special meaning there.

## Set up the admin page (once)

1. On GitHub: Settings > Developer settings > Personal access tokens > [Fine-grained tokens](https://github.com/settings/personal-access-tokens/new). Repository access: only `ie3s-lab`. Permissions: **Contents**, read and write. Note the expiry date: when the token expires, the admin page says so, and you replace it. The website itself stays online.
2. In the Vercel project: Settings > Environment Variables. Add these for **Production** only, then redeploy.

| Name | Value |
| --- | --- |
| `CMS_ID` | the ID you want to sign in with |
| `CMS_PASSWORD` | your password, at least 12 characters, used nowhere else |
| `CMS_SECRET` | only needed without a database (see below): a long random text, at least 32 characters. Until everything is set, `/admin` suggests one. |
| `GITHUB_TOKEN` | the token from step 1 |

Never write these values into a file. Optional: `CMS_NAME` is the name shown in the admin page.

**Accounts in a database (optional).** Connect [Neon](https://vercel.com/marketplace/neon/neon) to the Vercel project, for Production only. Vercel then adds `DATABASE_URL` by itself; redeploy once. The accounts are kept in the table `cms_users`, and accounts made earlier move there the first time someone opens the admin page. The main account stays in `CMS_ID` and `CMS_PASSWORD`. Texts, pictures and drafts stay on GitHub. Without `DATABASE_URL`, accounts are kept in the encrypted drafts.

**The key for drafts.** With Neon connected, the website makes its own long random key the first time it needs one and keeps it in the table `cms_keys`. A long enough `CMS_SECRET` is used instead only while that table is empty. Do not delete or change the row: drafts can only be opened with it. Whoever can read the database can also open the drafts, but cannot sign in with it, because sign-in also depends on `CMS_PASSWORD` and `GITHUB_TOKEN`.

**Without a database, keep a copy of `CMS_SECRET`.** This repository is public, so drafts, users and new pictures are encrypted with the key before they are saved on the branch `cms-drafts`. Without it, unpublished drafts and the list of users are lost. Do not delete that branch. Everything published is public, also items with "Show on the website" switched off, because their files are in this repository.

Six wrong sign-ins from one address block it for up to 15 minutes. The count is kept in the server's memory, so it is a brake, not a wall: use long passwords.

## Work on the code

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

The admin page works here too, at `http://localhost:3000/admin`; the ID and a password for this session are printed in the terminal when you open it. Drafts are kept in `.cms/`, and publishing changes the files on your computer. Nothing goes online.

| Folder | What it holds |
| --- | --- |
| `src/content/` | All texts and lists, one JSON file per item. The admin page writes these. `ontology.json` is not used by the pages. |
| `src/server/` | The server part of the admin page: sign-in, rules, encryption, saving to GitHub. `schema.mjs` lists what can be edited, `roles.mjs` who may do what. |
| `public/admin/` | The admin page (`admin.js`) and the editing on the pages (`live.js`), in plain JavaScript |
| `src/components/ui/Editable.tsx` | `<Text at="...">` and `<Picture at="...">` mark what can be edited on a page |
| `src/app/`, `src/components/` | The pages |

To make a new text editable: add its field to `schema.mjs`, its value to the content file, and show it with `<Text at="folder/file/field">`.
