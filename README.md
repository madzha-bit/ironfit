# IronFit

IronFit is a gym website where visitors can compare group classes, save favourites, view trainer profiles and request a membership. The public pages use HTML, CSS and plain JavaScript. Node.js and Express serve the pages and connect them to PostgreSQL. Staff can review requests and add or delete classes at `/admin.html`.

## Team and responsibilities

The team labels and responsibilities below follow the Midterm 2 project.

| Team member | Responsibilities |
| --- | --- |
| Member 1 | Mobile menu, favourite classes and the saved count on each page |
| Member 2 | Group class cards, loading and error states, search, filtering and sorting |
| Member 3 | Light and dark themes, membership form and field validation |

## Fixes

| Feedback (what was wrong) | What we changed | File(s) |
| --- | --- | --- |
| A trainer title rule used the invalid property `weight`. | Removed the broken rule. | `public/css/style.css` |
| The third training zone broke the desktop row. | Limited its centering rule to tablet widths. | `public/css/style.css` |
| The mobile menu used a checkbox. | Replaced it with a button that toggles the menu and closes it on link selection. | `public/*.html`, `public/js/common.js` |
| “Choose plan” opened an email app. | Changed the links to the booking form on the Pricing page. | `public/prices.html` |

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
5. Run `npm start`. Keep the terminal open. Visit [IronFit](http://localhost:3000) and [Admin](http://localhost:3000/admin.html). The admin page has no login and is intended for the local demonstration only.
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
