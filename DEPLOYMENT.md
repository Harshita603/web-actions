# Deployment: Vercel + Render + MongoDB Atlas + Cloudinary

**Read first**
- **You need a custom domain:** `www.yourdomain.com` (Vercel) and `api.yourdomain.com` (Render). Admin login uses a same-site cookie, so it will not work between `*.vercel.app` and `*.onrender.com`.
- **You need a paid Render instance for email.** Free services block SMTP ports 465 and 587, and also sleep after 15 idle minutes. See https://render.com/free
- The Vercel setup (`vercel.json`, `api/ssr.js`) has **not been tested on Vercel**. Try a preview deployment first.

## 1. Environment variables
| Where | Name | Value |
|---|---|---|
| Render | NODE_ENV | production (required for the Secure cookie) |
| Render | MONGODB_URI | Atlas string |
| Render | CLIENT_ORIGIN | https://www.yourdomain.com |
| Render | JWT_SECRET | new random value, 32+ characters |
| Render | TRUST_PROXY | 1 (then verify, see Troubleshooting) |
| Render | CLOUDINARY_URL | cloudinary://KEY:SECRET@CLOUD |
| Render | SMTP_HOST, SMTP_PORT | smtp.gmail.com, 465 |
| Render | SMTP_USER, SMTP_PASS | Gmail address, App Password |
| Render | MAIL_TO, MAIL_FROM | recipient; sender (blank = SMTP_USER) |
| Render | SEND_CONFIRMATION | true or false |
| Vercel | VITE_API_URL | https://api.yourdomain.com/api/v1 |
| Vercel | VITE_SITE_URL | https://www.yourdomain.com |

Render sets PORT itself. `VITE_` values are public and fixed at build time: never put secrets in them, and redeploy after changing one.

## 2. Push to GitHub
`git init && git add . && git status` (confirm no `.env` is listed), then commit and push to a private repository.

## 3. MongoDB Atlas
1. Create a cluster near your Render region.
2. Add a database user with a strong password and readWrite on `web_actions` only.
3. Network Access: add Render's outbound IP ranges (service page, Connect, Outbound). `0.0.0.0/0` works but is less safe.
4. Copy the driver connection string and put `/web_actions` before the `?`.
5. Turn on backups if your plan offers them.

## 4. Cloudinary
Create an account, copy the API environment variable from the dashboard into CLOUDINARY_URL. Uploads go to `web-actions/blog`.

## 5. Backend (Render)
New Web Service, root directory `backend`, build `npm ci`, start `npm start`, health check path `/api/v1/health`. Add the variables, then the custom domain `api.yourdomain.com`.

Create the first admin from your computer, in `backend`, with MONGODB_URI temporarily set to the Atlas string (allow your IP in Atlas, then remove it):
`ADMIN_NAME="..." ADMIN_EMAIL="..." ADMIN_PASSWORD="..." npm run admin:create`

## 6. Frontend (Vercel)
Import the repository, root directory `frontend`, framework preset Other, Node 22.x. Add both variables, deploy, add `www.yourdomain.com` and redirect the bare domain to it.

## 7. CORS
CLIENT_ORIGIN must match the browser address exactly (scheme and host, no path). Separate several with commas. Preview URLs are blocked unless listed.

## 8. Build and test
```bash
npm run install:all
npm test --prefix backend        # needs local MongoDB; erases the wa_apitest database
npm run build --prefix frontend
npm start --prefix frontend      # local production server
```
After deploying: open `/api/v1/health`, every menu link, `/sitemap.xml`, `/robots.txt`; send an enquiry and check both emails; sign in, upload an image, publish and delete a test article; sign out. Then submit the sitemap in Google Search Console.

## 9. Troubleshooting
| Problem | Check |
|---|---|
| Login succeeds then returns to login | Both custom domains in use, NODE_ENV=production, HTTPS |
| "Origin not allowed" or CORS error | CLIENT_ORIGIN matches exactly |
| Frontend cannot reach the API | VITE_API_URL ends in `/api/v1`; redeploy |
| Database connection fails | Atlas IP access list, password URL-encoded |
| Email not sent | Paid Render instance, App Password, Render logs |
| Image upload 503 | CLOUDINARY_URL missing |
| Everyone hits the rate limit together | TRUST_PROXY is wrong. Try 2, and confirm two different networks get separate limits |
| First visit slow or blog unavailable | Free instance waking up |
| Vercel pages 404 or 500 | Function logs; framework preset must be Other. Fallback: host `frontend` as a second Render web service (`npm ci && npm run build`, `npm start`) |
