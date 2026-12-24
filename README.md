# ds4HealthAfrica.github.io
datascienceforhealthafrica.site

Data Science for Health in Africa (DS4Health) workshop.

## Structure
- `index.html`: current edition (2027, Johannesburg, South Africa), standalone page styled by `assets/css/ds4h2027.css` with `assets/js/ds4h2027.js`
- `2026/index.html`: archived 2026 edition (Lagos), unchanged content
- `assets/fonts/`: self-hosted Roboto (SIL OFL 1.1); no external font requests
- `assets/images/2027/`: optimized WebP photos, favicons and the social preview image
- `404.html`, `robots.txt`, `sitemap.xml`

## Archiving an edition
Copy `index.html` to `<year>/index.html`, prefix its `assets/` and `bower_components/` paths with `../`,
then add the year to the Archives menu and to `sitemap.xml`. GitHub Pages paths are case-sensitive.
