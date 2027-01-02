# Zigs Music

[Open Zigs Music](https://itszigs.github.io/zigs-music/)

Paste a TikTok share URL on Home, check the post and choose **Save and play**. The official online player needs internet access and may pause when the browser is in the background. Use **Background audio** to pair your own file for local playback. MP4 and MOV extraction and optional trimming run in the browser.

## Background listening

Start playback and leave the browser tab open. In a normal queue, consecutive TikTok links use TikTok’s [playlist player](https://developers.tiktok.com/docs/en/embed-player) in groups of up to 20 public post IDs. A saved file ends the group. Repeat and shuffle use individual posts. If an older player ends without advancing, Zigs tries to open the next post once. A browser can still stop the player or require a tap. For a floating player, use Picture in Picture from the full-screen video controls if available.

For recordings on this device, choose **Library → Local files → Play all**, then **Menu → Play queue → Prepare → Play**. With repeat and shuffle off, Zigs can join two or more consecutive files in memory for up to six minutes or 20 clips. Original files stay intact. The browser plays this temporary group as a single audio source. Once it finishes, the normal queue continues if the browser allows. Closing the tab ends playback.

## Accounts

Sign in with a username and password. Choose 3–24 letters, digits or underscores and a password of at least 8 characters. Store the password safely. There is no email recovery. The service uses a reserved internal `.invalid` identifier for Supabase password authentication. No user mailbox is requested. The sign-up handler accepts only a username and password.

Signed-in accounts sync their display name, avatar, public TikTok post links, titles and likes. A profile’s files, playlists, lyrics and play counts stay in the current browser. Guest mode and legacy device profiles remain separate. Clearing site data removes device-only data.

## Deployment

The static client runs on GitHub Pages. The edge functions and database migration in `supabase/` belong to the Zigs Music project. Both handlers check the project's publishable client key and website origin. The lookup helper uses public TikTok short redirects and embed metadata. Account creation uses a server-only credential provided by the runtime. Never put a privileged key in the site.

Bump versioned script and stylesheet URLs and the service worker cache name together when publishing.
