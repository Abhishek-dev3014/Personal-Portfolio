# Ten portfolio references for Abhishek Singh

I chose these sites for how well they solve three problems in a developer portfolio. Can a visitor identify the developer’s specialty at a glance, find evidence of shipped work, and make contact from a phone? The order reflects their relevance to this portfolio.

| Portfolio | What stood out | Application here |
| --- | --- | --- |
| 1. [Brittany Chiang](https://brittanychiang.com/) | Her name, engineering specialty, and social profiles are immediately visible. A full archive complements the highlights. | Lead with Abhishek’s name and role. Show selected work on the homepage and the full collection in the archive. |
| 2. [Dennis Snellenberg](https://dennissnellenberg.com/) | A strong name treatment anchors a short navigation menu. Recent work has a separate index. | Give the name the largest type on the page and keep the contact action in the header. |
| 3. [Paco Coursey](https://paco.me/) | Short project summaries let readers scan the work quickly. | Pair each title with a one-sentence description. Open a detail view for implementation notes and the full stack. |
| 4. [Tania Rascia](https://www.taniarascia.com/projects/) | The project index distinguishes demos from source code and gives each its own link. | Label App Store, Play Store, demo, and GitHub actions separately. Hide unavailable actions. |
| 5. [Anthony Fu](https://antfu.me/) | Concrete work and a compact introduction establish his specialty early. | Feature a live product with its technology stack. Let visitors search the archive by framework or language. |
| 6. [Rauno Freiberg](https://rauno.me/) | The email action shows when copying succeeds. | Give people a one-click copy action with feedback and a separate mail link. |
| 7. [Lee Robinson](https://leerob.com/) | Short and long versions of the bio let visitors choose how far to read. | Make experience rows expandable on the homepage and show all role details on the dedicated page. |
| 8. [Adham Dannaway](https://www.adhamdannaway.com/) | The opening immediately identifies both design and development as specialties. | Present mobile and full-stack work together, then show examples of each side by side. |
| 9. [Lynn Fisher](https://lynnandtonic.com/) | A distinctive visual identity and short navigation make the personal site easy to recognize. | Repeat the orange sun motif in the monogram, headings, and illustration across themes. |
| 10. [Bruno Simon](https://bruno-simon.com/) | The interactive world gives the portfolio a memorable setting, with controls adapted to different devices. | The mountain print changes from daylight to night with the theme switch. The transition respects reduced-motion preferences. |

## Design choices

The homepage previously repeated the job title, opened with an abstract 3D scene, and moved projects through a carousel. The new layout puts the role, résumé, and work link together. Visitors can stop on a project for as long as they want. When the dialog closes, the browser returns focus to that project and the search and filter stay in place.

The highlights cover a full-stack habit tracker, native iOS, interactive web design, machine learning, and a workflow editor. The archive keeps the platform-specific versions of UTSAV separate so visitors can inspect the stack and open the relevant store listing.

## Sources for the visuals

- The [Momentum preview](../public/projects/momentum.webp) shows the app’s public [welcome page](https://momentum-kohl-eight.vercel.app/welcome) with sample habits.
- Screens for [Planner on iOS](https://apps.apple.com/in/app/utsaveventplanner/id6759706059), [Vendor on iOS](https://apps.apple.com/in/app/utsavvendor/id6759786273), [Planner on Android](https://play.google.com/store/apps/details?id=com.utsavplanner.app), and [Vendor on Android](https://play.google.com/store/apps/details?id=com.utsav.vendor) come from the existing public app listings.
- The other product images come from the developer’s local NextFramee, UTSAV Web, and Car Rental project assets. The portfolio serves its own optimized copies from [public/projects](../public/projects).
- Expense Tracker, HR Workflow Designer, Drone Detection, and Productivity Dashboard use illustrative previews with sample content. They are implemented in [ProjectVisual](../components/project-visual.tsx).
- The original [Himalayan artwork](../public/himalayas.webp) was created with built-in ImageGen and encoded as WebP. The [social preview](../public/og-image.png) uses the same art and the portfolio typography.

<details>
<summary>ImageGen prompt</summary>

```text
Use case: illustration-story
Asset type: original panoramic art print, landscape 3:2 composition, for the right side of a personal portfolio.
A striking vintage screen print of the Himalayas, like an exquisite mid-century Japanese alpine woodblock print meets modern Swiss graphic design. Crisp jet-black pen and soft grainy charcoal on PURE WHITE paper, with one very saturated vermilion orange-red ink (#ff5426). Luxurious, high contrast, quiet, poetic, cinematic. The sky is plain pure white. A bold, perfectly circular, large flat orange-red setting sun (about 29% of the whole picture WIDTH) sits high in the sky slightly RIGHT of center, behind the peaks, with its lower third obscured by the mountain. Center the sun at x=65%, y=31%. Several small silhouetted black birds flying to the left of the sun in the distant open sky.
A spectacular single iconic angular snow-covered Himalayan summit centered at x=56%, rises high in front of the sun. Natural jagged ridgelines, dramatic detailed nearly black shadow faces with white striations and rocky crags, crisp white snow on the left face, layered smaller surrounding peaks stretching away to both sides. Intricate analog ink stippling, engraving and coarse halftone grain, newspaper lithograph quality. Beneath, the mountains dissolve into soft low white clouds and streaks of drifting white mist, with receding layers of grey ridges. A dramatic dark rocky cliff with just a few silhouetted black pine trees enters from the RIGHT edge in the bottom right foreground. A VERY SMALL solitary hiker in a bright orange jacket stands on this outcrop looking up at the summit for scale.
The scene is unframed, asymmetrical. On the left the ridges slope down to light mist and dissolve smoothly to blank pure white at the very left edge. The right extends fully to the edge. At the bottom let the ink break up into misty stipples fading into pure white paper. Sky entirely clear white above sun. No additional colors, no text, no border, no graphics, no typography, no watermarks, no UI elements, no creases. Do not photograph a print: deliver the artwork itself edge to edge.
```

</details>
