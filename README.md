# Hazyview Comprehensive School website

A responsive website for Hazyview Comprehensive School, with a home page,
Sports & Athletics page, photo gallery organized into sections and learner
photo albums by year, and a Contact us page.
The homepage School info dropdown links to fees and finance, stationery and
uniform, policies, and timetables.
Click any gallery photo to open the full-screen viewer. Use the arrow keys or
viewer controls to browse photos, and press Escape or use the close button to
return to the gallery. The grid keeps lightweight thumbnails, while the viewer
opens local full-resolution copies from the school's published gallery.

The design retains the school's existing blue-and-white theme and uses its
published school crest and campus photographs stored in `images/`.
The landing page cycles through seven local school photos every 7.5 seconds,
using full-resolution local copies for its carousel, with
manual next/previous, photo selection and pause controls. Slides pause while
the pointer or keyboard focus is on the carousel and honor reduced-motion
preferences.

## View locally

Open `index.html` in a browser. The site uses plain HTML, CSS and JavaScript and
does not require a package install or build step. The Sports & Athletics link
in the “Make room for what you love” section opens `sports.html`. The Gallery
navigation opens `gallery.html`, with Life at school, Sports & Athletics and
Staff Gallery sections. Contact us opens `contact.html`, with links for
WhatsApp, phone, email, Facebook and directions. Life at school opens
`learner-gallery.html`, where
visitors choose a year; the school's published 2022 photos are available.
Staff Gallery opens `staff-gallery.html`, where Principal, Teachers, Supporting
Staff, Kitchen Staff and Cleaners appear as folder cards. Selecting a card opens
only that group's photos. The published photo set includes classroom and office
staff photos; kitchen, cleaners and principal galleries are ready for approved
photos to be added.

## Updating school information

The page includes the school's contact details, location, GET and FET subjects,
and sports listed on the existing school website. Confirm time-sensitive
information with the school before publishing changes. In particular, keep
admissions dates, grade availability, subject options, fees, banking details,
uniform requirements and stationery information current. Do not publish old
announcements as current.

The admissions links currently direct visitors to the school's phone number or
email address; there is no server-side enquiry form.
