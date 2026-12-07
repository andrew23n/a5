# A5
## Authors
Names: Andrew Nguyen

Emails: andrmn11@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?
Angular (components, router, signals)
Bootstrap for layout and base UI classes
IndexedDb for data storage


2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.
Node.js and Angular CLI required to run. An internat connection is also needed since it calls the ESPN API for data.
Run ng serve in the fantasy-hoops folder and then open localhost:4200 in the browser to view the website.

3. How long, in hours, did it take you to complete this assignment?

12 hours

4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
I used reddit to figure out how to use the espn unofficial api.
Bootstrap and Angular documentation.

5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
I did not consult any classmates or other individuals for this assignment.


## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

10/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 1/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 1/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.

The app uses an "arena scoreboard" look instead of default Bootstrap. Colors: a near-black background, darker panels, and a bright orange accent for the brand, active links, buttons, and fantasy point numbers, with green used only to mark live games.
Other CSS properties: cards have a large border-radius, a box-shadow, and a hover/focus transform that lifts game cards and highlights them with an orange border, and the navbar has an orange bottom border. All of this is in src/styles.scss and overrides Bootstrap's defaults on every page.

### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.
PlayerCard - shows player's headshot, team, stat line, fantasy points, and add/remove button
    reused in game detail page and myTeam page

9. pages.
There are four routed pages. Games lists today's NBA games with scores and statuses and shows my team's current 
fantasy total.
Game Detail shows one game's score and both team's player box scores and it can be accessed by clicking on the
specific game on the games page.
My team shows my roster with each player's fantasy points and the team total.
Players lets me search every NBA player by name or team abbreviation and to add to my team.


10. interactive feature(s).
Users can search for any NBA player, add and remove players from their team and click a game to 
view more specific stats. The MyTeam page recomputes each player's fantasy points and the team
total from the box scores whenever the data changes.


### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.
The apps uses a public API which is ESPN's unofficial NBA endpoints. When the app opens, and whenever the refresh button
in the top right is clicked, it calls the scoreboard endpoint and then calls the box-score endpoint once per game that
has started. This keeps the usage low and gives users control for whenever they want to requery the api. The player search
list is built from the roster endpoint for each of the 30 teams, fetched once and cached for a week. Persistance is through
IndexedDB which saves the values of teams.


### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.
I prioritized responsive design, supported by user experience design. People check fantasy teams on their phones while watching games, so the app has to be glanceable on a small screen and still use the space on a laptop. Bootstrap's grid does this: game cards go from one column on phones to two (tablet) and three (desktop), player cards go from one to two columns, a game's two box scores sit side by side on wide screens but stack on narrow ones, and the navbar wraps instead of overflowing. For user experience, I made the most important information the most visible: fantasy points and the team total are the largest, orange text on each card, live games are marked in green, and Add/Remove is a single button that changes state. The app also gives clear feedback, with a loading state, a countdown on Refresh, a "last updated" time, an error message that falls back to the last saved data, and helpful empty-state messages. To see it, resize the browser or use device mode in DevTools and click through the pages. As a smaller accessibility touch, a screen-reader announcement is read after each refresh.