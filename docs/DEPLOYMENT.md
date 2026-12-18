# GitHub Actions → SSH → PM2

Pushes to `master` and manual runs from `master` install dependencies, lint, build and typecheck in GitHub, then SSH into the server, pull `master`, build and restart PM2.

## GitHub secrets

Add these in Settings → Secrets and variables → Actions:

| Secret | Value |
| --- | --- |
| `SSH_HOST` | Server IP or hostname |
| `SSH_USERNAME` | Deployment user |
| `SSH_PRIVATE_KEY` | Private key authorized for that user |
| `SSH_PORT` (optional) | Defaults to `22` |

`SSH_KNOWN_HOSTS` is no longer required. This workflow uses appleboy/ssh-action with its default host verification behavior (no pinned server fingerprint).

## One-time server setup

The workflow now clones the repository into `~/netollc.com` if absent, installs PM2 if missing. Node.js 22, npm and Git must already be available. For private repositories, configure server GitHub read access first. Existing nonempty directories without a Git checkout must be migrated manually.

Use the same account as `SSH_USERNAME`. Install Node.js 22, Git and PM2, then:

```sh
git clone --branch master https://github.com/Nabin0433/Neto-LLC.git "$HOME/netollc.com"
cd "$HOME/netollc.com"
npm install -g pm2
```

The destination must be a Git checkout. If it already contains the older `current/releases/shared` deployment layout, clone into a new directory first and switch directories during a maintenance window; do not clone over the existing files. Keep the server environment outside Git. Verify that a pull or rollback preserves it.

For a private repository, configure the server's own read access to GitHub. The Actions SSH key only grants access to the server. Keep the checkout on `master` without local source changes so `git pull --ff-only` can succeed.

Supply `SITE_URL` and the delivery variables listed in [the README](../README.md) through a server-managed environment or a protected, untracked `.env.production.local`. Restrict read access to the service account. Check for stale inherited PM2 variables and verify presence without printing values. The workflow does not provision or back up secrets. Use Node 22.19 or newer within the Node 22 line and install PM2 under that runtime.

Push the workflow to `master` or run it manually. PM2 uses `ecosystem.config.cjs`: process `netollc-web`, listening on `127.0.0.1:3745`. Keep the Nginx upstream on port 3745.

After the first successful deployment:

```sh
pm2 startup
# Run the command printed by PM2 to enable startup on boot.
pm2 save
pm2 status netollc-web
curl -f http://127.0.0.1:3745/
```

## Deployment behavior

This is an in-place build and restart with brief downtime possible. There is no automatic rollback. The old archive deployment script in `scripts/deploy.sh` is not used by this workflow. Build output is updated while the existing process runs; use a maintenance window if needed.

To inspect the running app:

```sh
pm2 logs netollc-web --lines 50
```

## Nginx and Certbot commands (Ubuntu with snap)

Both domain DNS records must resolve to this server. Any published AAAA records must point to a reachable IPv6 address on it. Allow inbound TCP 80/443 in your firewall/provider firewall; keep 3745 private. These commands assume no other active Nginx server blocks already claim the same names. Back up an existing site configuration before replacing it.

Install Nginx if needed, and Certbot using its official snap method (skip the Certbot installation if you already manage it on this server; use that installation's executable below):

```sh
sudo apt update
sudo apt install -y nginx snapd
sudo snap install --classic certbot
```

After cloning the repository, install the HTTP starting configuration:

```sh
sudo cp "$HOME/netollc.com/deploy/nginx.conf.example" /etc/nginx/sites-available/netollc.com
sudo ln -sfn /etc/nginx/sites-available/netollc.com /etc/nginx/sites-enabled/netollc.com
sudo nginx -t && sudo systemctl reload nginx
curl -f http://127.0.0.1:3745/
```

Obtain a certificate with an explicit lineage name so the HTTPS configuration paths match. Answer Certbot's email/terms prompts:

```sh
sudo /snap/bin/certbot certonly --nginx --cert-name netollc.com -d netollc.com -d www.netollc.com
```

Only after successful issuance, activate the HTTPS configuration. It redirects HTTP and www to the canonical `https://netollc.com` origin:

```sh
sudo cp "$HOME/netollc.com/deploy/nginx.ssl.conf.example" /etc/nginx/sites-available/netollc.com
sudo nginx -t && sudo systemctl reload nginx
sudo /snap/bin/certbot renew --dry-run
curl -I https://netollc.com
curl -I https://www.netollc.com
```

Snap schedules renewal automatically. If using another existing Certbot installation, retain and check its renewal timer/cron setup. Keep port 80 reachable for nginx-plugin renewal. Verify the exact public origin in the protected runtime environment and reload PM2 after changes. These commands/configs have not been executed or validated against your actual Nginx installation/certificates from this workspace.

## Operator checks and recovery

The workflow uses the tip of master at pull time. Compare the deployed Git SHA with the verified revision. The remote script stops on command errors, but a successful PM2 reload alone does not verify that the app serves requests. Confirm Node 22.19+ on the server, especially when NVM is absent. The optional runtime variables `NETO_APP_DIR` and `NETO_DEPLOY_PORT` select the PM2 working directory and port.

After an authorized release, check PM2 status and make read-only requests for the homepage, a published project, the sitemap and the social image on loopback and public HTTPS. Verify that image and chunk URLs referenced by a fresh page resolve, and that HTTP and www redirect to the apex HTTPS URL. Do not probe health by sending contact mail.

If the new release is unhealthy, pause further deployments. Restore the previously recorded good revision via the approved Git recovery process. Reinstall from its lockfile, rebuild, reload the same PM2 application with the preserved server environment and repeat the HTTP checks. The current workflow has no automatic health gate or rollback. Avoid publishing a new revision until recovery is verified.
