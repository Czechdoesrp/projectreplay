# Games folder

Each game lives in its own folder here, and its address is
www.projectreplay.net/games/<folder>/

To add or update a game:
1. Replace that folder's index.html with the game's index.html
   (keep any other files the game needs, like images or scripts, in the same folder).
2. In admin.html, give the game a logo. Its link is already /games/<folder>/.
3. Save & publish. The game shows on the homepage.

New game? Make a new folder with the same name as the game's ID in the admin panel.
Inside a game, use relative paths (images/x.png, not /images/x.png) so files load from its own folder.
