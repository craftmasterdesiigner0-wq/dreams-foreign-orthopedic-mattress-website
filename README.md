# Dreams Foreign Orthopedic Mattress: Website

Four-page marketing and enquiry website for **Dreams Foreign Orthopedic Mattress** (Suite C19, Efab Mall, Area 11, Garki, Abuja), built by Craftmaster Desiigner.co.

There is no online checkout. Every page drives visitors to **WhatsApp** or the **sales phone line**.

## Pages
| Page | Route | Primary keyword |
|---|---|---|
| Home | `#home` | luxury mattress in Abuja |
| About | `#about` | Dreams Mattress Abuja |
| Our Products | `#products` | orthopaedic mattress Abuja |
| Contact Us | `#contact` | Dreams Mattress Abuja contact |

Pages are switched with the URL hash, so the site works on any static host with no build step. Meta titles and descriptions for each page live in the `P` object in `js/main.js`.

## Structure
```
index.html            page shell, header, footer, enlarge viewer
css/styles.css        all styles (light and dark mode, mobile)
js/main.js            page content, product list, contact details, enlarge viewer
assets/images/        logo and hero photos
assets/images/products/  original product photos (uncropped)
docs/asana-workflow.csv  Asana import for the build workflow
```

## Run locally
Open `index.html` in a browser, or serve the folder:
```
python3 -m http.server 8000
```
Then visit http://localhost:8000

## Common edits (all in `js/main.js`)
- **Contact details:** the `WA`, `TEL` and `HRS` variables at the top. `WA` is the WhatsApp number in international format with no plus or spaces.
- **Products:** the `C` array holds categories and products. Each product is `[name, description]`.
- **Product photos:** the `IMG` object maps a product name to its image paths. Add more paths to give a product extra photos. Clicking a photo opens it full size.
- **Page copy and SEO text:** the `P` object (`home`, `about`, `products`, `contact`).
- **Colours and fonts:** the variables at the top of `css/styles.css`. Fonts are Marcellus (headings) and Mulish (body, buttons, menu) from Google Fonts.

## Deploy with GitHub Pages
1. Push this repository to GitHub.
2. Go to Settings, then Pages.
3. Under Source choose **Deploy from a branch**, select `main` and the `/ (root)` folder, then Save.
4. The site goes live at `https://<username>.github.io/<repository>/`.

## Open items before launch
- Working hours and delivery areas and fees
- Photos for Compressed Mattresses, Anti-Mosquito Mattresses, Luxury Chairs, Wines and Champagnes, Car Leasing
- Prices, sizes and warranty wording confirmed with the client
- Founding story and years in business (About page)
- Confirmation the client can sell wines and champagnes (18+) and run car leasing
- Domain name and final approval of all copy and meta text
