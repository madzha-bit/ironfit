# IronFit

IronFit is a gym website where visitors can compare group classes, save favourites, view trainer profiles and request a membership. The public pages use HTML, CSS and plain JavaScript. Node.js and Express serve the pages and connect them to PostgreSQL. Staff can review requests and add or delete classes at `/admin.html`, which is not linked in the public menu.

## Team and responsibilities

| Team member | Responsibilities | Main files |
| --- | --- | --- |
| Turarbek Yernur | Server and database: Express routes, status codes, input checks, error handling with `console.error`, PostgreSQL tables, `schema.sql`, `seed.sql`, `.env` settings. Mobile menu and favourite classes from Midterm 2. Trainers page | `server.js`, `database/schema.sql`, `database/seed.sql`, `.env.example`, `public/js/common.js` |
| Zharylkassyn Madina | Group class cards loaded with `fetch` (loading and error states, search, filtering, sorting). Admin page: list of requests, add and delete a class.README, GitHub repository. | `public/js/index.js`, `public/js/admin.js`, `public/admin.html`, `public/trainers.html`, `public/js/trainers.js` |
| Matov Emir | Membership form (browser check, POST with JSON, success and error messages). Light and dark themes, styles and design update. Fixes table, README, slides, GitHub repository. | `public/prices.html`, `public/js/prices.js`, `public/css/style.css`, `README.md`, `docs/presentation.pdf` |

| Team member | Responsibilities | Main files |
| --- | --- | --- |
| Turarbek Yernur | Server setup with Express and the classes routes (`GET`, `POST`, `DELETE /api/classes`) with their input checks. The `classes` table, `schema.sql` and `seed.sql` with the ten classes. Error handling with `console.error`. Mobile menu and favourite classes from Midterm 2. Trainers page. | `server.js` (setup and classes routes), `database/schema.sql` (`classes` table), `database/seed.sql`, `public/js/common.js`, `public/trainers.html`, `public/js/trainers.js` |
| Zharylkassyn Madina | Group class cards loaded with `fetch` (loading and error states, search, filtering, sorting). Admin page: list of requests, add and delete a class. Styles and design update. README and Fixes table. GitHub repository. | `public/js/index.js`, `public/js/admin.js`, `public/admin.html`, `public/css/style.css`, `README.md` |
| Matov Emir | Membership form (browser check, POST with JSON, success and error messages). The bookings routes (`POST` and `GET /api/bookings`) with server checks that return 400, placeholder queries and the visit date check. The `bookings` table, `.env` and `.env.example` settings. Light and dark theme switch. Slides. | `public/prices.html`, `public/js/prices.js`, `server.js` (bookings routes), `database/schema.sql` (`bookings` table), `.env.example`, `docs/presentation.pdf` |

Every member makes commits for their own part and can explain their own code at the defense.

## Fixes

| Feedback (what was wrong) | What we changed | File(s) |
| --- | --- | --- |
| A trainer title rule used the invalid property `weight`. | Removed the broken rule. | `public/css/style.css` |
| The third training zone broke the desktop row. | Limited its centering rule to tablet widths. | `public/css/style.css` |
| The mobile menu used a checkbox. | Replaced it with a button that toggles the menu and closes it on link selection. | `public/*.html`, `public/js/common.js` |
| “Choose plan” opened an email app. | Changed the links to the booking form on the Pricing page. | `public/prices.html` |
| The trainer window was filled with `innerHTML`. | Copy the trainer block with `cloneNode` and insert it with `replaceChildren`. | `public/js/trainers.js` |

## How to run locally

1. Install Node.js 22 or newer with npm, and PostgreSQL with pgAdmin or psql. Start the PostgreSQL service. Remember the username and password you chose at installation.
2. Open a terminal in the IronFit folder containing `package.json`. Run `npm install`.
3. In pgAdmin, create an empty database named `ironfit`. Open its Query Tool. Open and run `database/schema.sql`, then open and run `database/seed.sql` in the same database. Run these files only when setting up an empty database. The seed inserts the ten original IronFit classes.

   If you use psql instead of pgAdmin, run these commands from the project folder.

   ```sh
   psql -U postgres -d postgres -c "CREATE DATABASE ironfit"
   psql -U postgres -d ironfit -f database/schema.sql
   psql -U postgres -d ironfit -f database/seed.sql
   ```

4. Copy `.env.example` to `.env` in the project folder. On Windows use `copy .env.example .env` in CMD or `Copy-Item .env.example .env` in PowerShell. On macOS or Linux use `cp .env.example .env`. Set `PGPASSWORD` to your PostgreSQL password. Adjust `PGUSER`, `PGHOST`, `PGPORT` and `PGDATABASE` if your settings differ. Keep `.env` private.
5. Run `npm start`. Keep the terminal open. Visit [IronFit](http://localhost:3000) and [Admin](http://localhost:3000/admin.html). The admin page has no login and is intended for the local demonstration only. Open the site through this address, not through Live Server, because the class cards are loaded from the Node.js server.
6. For later runs, start PostgreSQL and run `npm start`. Stop the Node.js server with Ctrl+C. The database keeps the classes and requests.

## API

Both POST routes expect a JSON object and use the `Content-Type: application/json` header. Invalid form data returns 400 with an `error` message. A database error returns 500 and the server logs the details in the terminal.

| Method | Route | Purpose | Success | Input error |
| --- | --- | --- | --- | --- |
| GET | `/api/classes` | List classes in ID order | 200, JSON array | |
| POST | `/api/classes` | Add a class using name, category, level, duration, price, image and description | 201, new class | 400 |
| DELETE | `/api/classes/:id` | Delete the class with this ID | 204, empty body | 404 |
| POST | `/api/bookings` | Save name, email, plan and date from Pricing | 201, new booking ID | 400 |
| GET | `/api/bookings` | List membership requests, newest first | 200, JSON array | |

## PostgreSQL tables

| Table | Fields |
| --- | --- |
| `classes` | `id SERIAL PRIMARY KEY`, `name VARCHAR(100)`, `category VARCHAR(30)`, `level VARCHAR(30)`, `duration INTEGER` in minutes, `price INTEGER` in tenge, `image VARCHAR(100)` for the local photo path, `description TEXT` |
| `bookings` | `id SERIAL PRIMARY KEY`, `name VARCHAR(100)`, `email VARCHAR(254)`, `plan VARCHAR(20)`, `visit_date DATE`, `created_at TIMESTAMPTZ` |

All fields are required. The booking form sends the first visit as `date`. The server checks the date in Almaty time and stores it in `visit_date`. Visitors request a membership plan independently of individual classes.

## Local demonstration

Open [Group classes](http://localhost:3000/#classes) and try the search and category filters. Submit the [membership form](http://localhost:3000/prices.html#booking) first with missing fields, then with valid details. Refresh the admin page to see the request. Add a class using one of the original photos and refresh the home page. Restart the server and check both records before deleting the new class on the admin page.

The five slides for the defense are in [docs/presentation.pdf](docs/presentation.pdf).

## Design update

The site has a gym style: a full-width hero photo, a dark header and footer, bold Montserrat headings, Inter body text, card hover effects and a call-to-action band. The lime accent colour, the light and dark themes and the page structure are the same as in Midterm 2. The Trainers page has a "How we work with you" section under the session times table.

## Optional: put the site online (Render only)

The site and the database both run on Render. A free Render database expires 30 days after it is created.

1. On Render click **New → Postgres**. Set a name, the database name `ironfit` and a region. Choose the free plan and click **Create database**. Wait until the status is **Available**.
2. Open the database **Info** page. Copy the **External Database URL** and add `?sslmode=require` at the end if it is not there. Also note the **Hostname** (internal), **Port**, **Database**, **Username** and **Password**.
3. From the project folder on your computer load the tables into this database:

   ```sh
   psql "EXTERNAL_URL?sslmode=require" -f database/schema.sql
   psql "EXTERNAL_URL?sslmode=require" -f database/seed.sql
   ```

   In pgAdmin you can instead register a server with the external host, port, database, username and password, set SSL mode to `require`, and run both files in the Query Tool.
4. On Render click **New → Web Service** and choose this GitHub repository. Use the same region as the database. Build command: `npm install`. Start command: `npm start`. Free plan.
5. In the web service open **Environment** and add `PGHOST` (the internal hostname of the database), `PGPORT=5432`, `PGDATABASE`, `PGUSER` and `PGPASSWORD` from the database Info page. The password is only here, never in the repository.
6. Open the address Render gives (`https://....onrender.com`). A free web service sleeps after 15 minutes, so the first load can take about a minute. The admin page is `/admin.html`.

Online address: [add the link here after deployment]
