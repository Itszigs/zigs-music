# Zigs Music

[Open Zigs Music](https://itszigs.github.io/zigs-music/)

Paste a TikTok share URL on Home, check the post and choose **Save and play**. The official online player needs internet access and may pause when the browser is in the background. Use **Background audio** to pair your own file for local playback. MP4 and MOV extraction and optional trimming run in the browser.

## Accounts

Sign in with a username and password. Choose 3–24 letters, digits or underscores and a password of at least 8 characters. Store the password safely. There is no email recovery. The service uses a reserved internal `.invalid` identifier for Supabase password authentication. No user mailbox is requested. The sign-up handler accepts only a username and password.

Signed-in accounts sync their display name, avatar, public TikTok post links, titles and likes. A profile’s files, playlists, lyrics and play counts stay in the current browser. Guest mode and legacy device profiles remain separate. Clearing site data removes device-only data.

## Deployment

The static client runs on GitHub Pages. The edge functions and database migration in `supabase/` belong to the Zigs Music project. Both handlers check the project's publishable client key and website origin. The lookup helper only follows public TikTok short redirects. Account creation uses a server-only credential provided by the runtime. Never put a privileged key in the site.

Bump versioned script and stylesheet URLs and the service worker cache name together when publishing.
