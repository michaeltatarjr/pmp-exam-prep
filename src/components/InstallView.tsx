export function InstallView() {
  return (
    <section className="install">
      <p className="muted">
        This app stores progress only on this phone. Nothing is sent to a server.
        After you add it to your home screen it works offline.
      </p>
      <h2>iPhone</h2>
      <ol>
        <li>Open this page in Safari, not Chrome.</li>
        <li>Tap Share, then Add to Home Screen.</li>
        <li>Open PMP Review from the home screen for the full-screen app.</li>
      </ol>
      <h2>Android</h2>
      <ol>
        <li>Open this page in Chrome.</li>
        <li>Tap the menu, then Install app or Add to Home screen.</li>
      </ol>
      <p className="muted">
        Install needs HTTPS (or localhost). Same-Wi-Fi preview is fine for a
        look; GitHub Pages is the durable home-screen install.
      </p>
    </section>
  );
}
