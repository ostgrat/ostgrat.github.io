<?php
// Login für Sveltia CMS über GitHub (OAuth) – eigener Ersatz für den Cloudflare-Worker „sveltia-cms-auth“.
// Läuft nur auf Hetzner (PHP). Ablauf:
//   1. /admin/ öffnet ein Fenster auf /auth/?provider=github  → Weiterleitung zu GitHub (mit Zufallswert „state“)
//   2. GitHub schickt zurück auf /auth/?code=…&state=…        → Code gegen Token tauschen
//   3. Token per postMessage an das CMS-Fenster (nur an die eigene Domain), Fenster schließt sich.
// Zugangsdaten (Client-ID, Client-Secret, Domain) liegen NICHT im Repo, sondern in private/cms-auth.php
// im Webroot (per .htaccess gesperrt; als PHP ohne Ausgabe). Die Datei schreibt der Deploy (.github/workflows/deploy.yml) aus den GitHub-Secrets.
// Einziger Cookie der Website: „cms_auth_state“, nur unter /auth/, 10 Minuten, schützt den Login vor Fälschung.
declare(strict_types=1);

header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');
header('X-Content-Type-Options: nosniff');

$cfg = null;
foreach ([dirname(__DIR__) . '/private/cms-auth.php', dirname(__DIR__, 2) . '/private/cms-auth.php'] as $f) {
  if (is_file($f)) { $cfg = require $f; break; }
}
if (!is_array($cfg) || empty($cfg['client_id']) || empty($cfg['client_secret']) || empty($cfg['site'])) {
  http_response_code(500);
  exit('CMS-Login ist nicht eingerichtet (private/cms-auth.php fehlt).');
}

$site = rtrim($cfg['site'], '/');
$callback = $site . '/auth/';
$cookie = 'cms_auth_state';
$cookieOpts = ['path' => '/auth/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax'];

// Antwortseite für das Login-Fenster: Handshake nach dem Decap/Sveltia-Protokoll
function reply(string $site, string $status, array $content): void {
  $nonce = base64_encode(random_bytes(16));
  header("Content-Security-Policy: default-src 'none'; script-src 'nonce-$nonce'; base-uri 'none'; form-action 'none'");
  $flags = JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_SLASHES;
  $origin = json_encode($site, $flags);
  $msg = json_encode("authorization:github:$status:" . json_encode($content, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE), $flags);
  $text = $status === 'success' ? 'Angemeldet. Dieses Fenster schließt sich gleich.' : 'Anmeldung fehlgeschlagen: ' . htmlspecialchars($content['message'] ?? '');
  echo <<<HTML
<!doctype html><html lang="de"><meta charset="utf-8"><meta name="robots" content="noindex"><title>CMS-Login</title>
<p>$text</p>
<script nonce="$nonce">
(() => {
  const origin = $origin, msg = $msg;
  if (!window.opener) return;
  window.addEventListener('message', (e) => {
    if (e.origin !== origin || e.data !== 'authorizing:github') return;
    window.opener.postMessage(msg, origin);
  });
  window.opener.postMessage('authorizing:github', origin);
})();
</script>
HTML;
  exit;
}

// 2./3. Rückkehr von GitHub
if (isset($_GET['code']) || isset($_GET['error'])) {
  $state = (string)($_GET['state'] ?? '');
  $saved = (string)($_COOKIE[$cookie] ?? '');
  setcookie($cookie, '', ['expires' => time() - 3600] + $cookieOpts);
  if ($saved === '' || !hash_equals($saved, $state)) reply($site, 'error', ['message' => 'Ungültige Anfrage (state). Bitte erneut anmelden.']);
  if (isset($_GET['error'])) reply($site, 'error', ['message' => (string)($_GET['error_description'] ?? $_GET['error'])]);

  $ch = curl_init('https://github.com/login/oauth/access_token');
  curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => http_build_query([
      'client_id' => $cfg['client_id'],
      'client_secret' => $cfg['client_secret'],
      'code' => (string)$_GET['code'],
      'redirect_uri' => $callback,
    ]),
    CURLOPT_HTTPHEADER => ['Accept: application/json', 'User-Agent: cms-auth'],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 15,
  ]);
  $res = json_decode((string)curl_exec($ch), true);
  curl_close($ch);
  $token = is_array($res) ? ($res['access_token'] ?? '') : '';
  if ($token === '') reply($site, 'error', ['message' => is_array($res) ? ($res['error_description'] ?? $res['error'] ?? 'Kein Token erhalten.') : 'GitHub nicht erreichbar.']);
  reply($site, 'success', ['token' => $token, 'provider' => 'github']);
}

// 1. Start: weiter zu GitHub
if (($_GET['provider'] ?? 'github') !== 'github') { http_response_code(400); exit('Nur GitHub wird unterstützt.'); }
$state = bin2hex(random_bytes(16));
setcookie($cookie, $state, ['expires' => time() + 600] + $cookieOpts);
header('Location: https://github.com/login/oauth/authorize?' . http_build_query([
  'client_id' => $cfg['client_id'],
  'redirect_uri' => $callback,
  'scope' => 'repo,user',
  'state' => $state,
]));
http_response_code(302);
