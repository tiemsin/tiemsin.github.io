GOLD INTELLIGENCE AI — PWA PACKAGE

INSTALL / DEPLOY
1. Extract this ZIP.
2. Upload the entire `gold-intelligence-pwa` folder contents to a folder named
   `gold-intelligence` in the root of your existing GitHub Pages repository.
   The resulting structure should be:
      gold-intelligence/index.html
      gold-intelligence/manifest.webmanifest
      gold-intelligence/service-worker.js
      gold-intelligence/icons/icon-192.png
      gold-intelligence/icons/icon-512.png
3. Commit and push to GitHub.
4. Visit https://jlt67x.com/gold-intelligence/ in Chrome on your Mac.
5. Use Chrome's menu → Cast, save and share → Install page as app
   (wording may vary), then keep it in the Dock.

NOTES
- Serve over HTTPS (GitHub Pages provides HTTPS) for PWA installation and service workers.
- The service worker caches the app shell only. Live prices, charts, economic news,
  and external API data still require an internet connection.
- Your Twelve Data API key is used by the browser-side app. This is convenient for
  testing but exposes the key to anyone who can inspect the page. For public production
  use, move market-data requests behind a secure backend and rotate any key that
  has already been exposed.
- This is an informational technical-analysis tool, not a validated trading system.
  Do not treat its signals as guaranteed or as personalized financial advice.
\n\nCALENDAR NOTE\nThe economic calendar is provided by TradingView, not Twelve Data. The Twelve Data API key is used only for market candle data and technical analysis. The calendar now loads when you open the Economic News tab. An internet connection is required.\n\n\nECONOMIC CALENDAR UPDATE\nThe calendar now uses TradingView's standard static embed script from s3.tradingview.com. It is loaded as part of the page rather than dynamically injected after clicking the tab. This avoids a dynamic-script-injection failure mode documented in TradingView's widget FAQ. Internet access is required.\n\n\nAI SIGNAL CONNECTION DIAGNOSTICS\nThis version adds a 15-second timeout and clearer error messages to the Twelve Data candle request. After Save & analyze, the settings panel will show whether data connected or why it failed. The API key remains in browser sessionStorage and is not included in this ZIP.\n

MULTI-TIMEFRAME SIGNAL ENGINE UPDATE
The signal engine now requests 4H, 1H, 15M and 5M candles from Twelve Data and applies EMA20/EMA50 trend alignment plus 5M RSI confirmation. Four timeframe requests are made per analysis. This is an experimental rule-based filter, not a validated strategy or financial advice.
