# WEB ACTIONS API

Base URL: `http://localhost:5000/api/v1`. Success: `{ "success": true, ... }`. Failure: `{ "success": false, "message", "errors"? }`.

**Auth:** login sets an httpOnly `token` cookie (8 hours). Every POST, PATCH and DELETE under `/auth` and `/admin` needs an `Origin` header listed in `CLIENT_ORIGIN` (browsers send it automatically). Roles: `admin` (everything), `editor` (blogs and uploads).

**Common errors:** 400 invalid input, 401 signed out, 403 wrong role or origin, 404 not found, 409 duplicate, 429 rate limited, 503 unavailable.

## Public
| Method | Path | Notes |
|---|---|---|
| GET | `/health` | API and database status |
| GET | `/posts?page&limit&q&category&tag` | Published blogs only |
| GET | `/posts/:slug` | Published blog plus related |
| GET | `/projects?limit` | Published projects |
| POST | `/contact-enquiries` | name, email, phone, country, company?, service (also `other`), budget?, message (10+). Phone must start with `+`. `website` is a spam trap: leave empty |
| POST | `/service-enquiries` | name, email, phone, service, budget?, description (10+) |

`service`: `seo`, `ppc`, `smo`, `orm`, `web-development`, `app-development`. Each form endpoint allows 5 requests per hour per IP (the limit is shared between them). Login allows 5 failed attempts per 15 minutes.

## Auth
| Method | Path | Body | 
|---|---|---| 
| POST | `/auth/login` | email, password |
| POST | `/auth/logout` | none; ends all sessions of that account |
| GET | `/auth/me` | |

## Admin
| Method | Path | Notes |
|---|---|---|
| GET | `/admin/stats` | Dashboard counts and recent items |
| GET | `/admin/blogs?page&q&status&category` | 20 per page |
| POST | `/admin/blogs` | title, slug, excerpt, content (Markdown), category; optional author, tags[], seoTitle, metaDescription, coverImage {url, alt, publicId}, status |
| GET / PATCH / DELETE | `/admin/blogs/:id` | PATCH takes any create field |
| PATCH | `/admin/blogs/:id/status` | `draft` or `published` |
| POST | `/admin/uploads` | multipart field `image`; JPEG, PNG, WebP up to 5 MB |
| GET | `/admin/contact-enquiries?page&q&status&service` | admin only |
| PATCH | `/admin/contact-enquiries/:id/status` | `new`, `contacted`, `converted`, `closed` |
| DELETE | `/admin/contact-enquiries/:id` | admin only |

`/admin/service-enquiries` has the same three routes.

## Examples (bash)
```bash
API=http://localhost:5000/api/v1
O='Origin: http://localhost:5173'
J='Content-Type: application/json'

curl -c jar -H "$O" -H "$J" $API/auth/login -d '{"email":"you@example.com","password":"YOUR_PASSWORD"}'
curl -b jar -H "$O" -H "$J" $API/admin/blogs -d '{"title":"My post","slug":"my-post","excerpt":"Summary","content":"Text","category":"SEO"}'
curl -b jar -H "$O" -H "$J" -X PATCH $API/admin/blogs/BLOG_ID/status -d '{"status":"published"}'
curl -b jar -H "$O" -F image=@cover.jpg $API/admin/uploads
curl -H "$J" $API/contact-enquiries -d '{"name":"Asha","email":"asha@example.com","phone":"+91 98000 00000","country":"India","service":"seo","message":"We need help with SEO."}'
curl -b jar "$API/admin/contact-enquiries?status=new"
curl -b jar -c jar -H "$O" -X POST $API/auth/logout
```
