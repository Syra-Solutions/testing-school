# Setup Guide — Starting From Zero

This guide is for anyone who wants to run this project but doesn't have
anything installed yet — not even Node.js. Follow it top to bottom and
you'll have the app running in your browser.

If you already have Node.js installed, skip straight to
[3. Install pnpm](#3-install-pnpm).

## What you need

- **Node.js** version **20.9.0 or higher** (this project uses Next.js 16,
  which requires it) — this also installs **npm**, which you'll use in the
  next step to install **pnpm**, the tool this project actually uses to
  install its dependencies.
- A terminal application:
  - **macOS**: `Terminal` or `iTerm2` (both live in Applications → Utilities,
    or search for them with Spotlight)
  - **Windows**: `PowerShell` or `Windows Terminal` (search for them in the
    Start menu)
  - **Linux**: whatever terminal your distro ships with
- The project files themselves — see [step 4](#4-get-the-project-files).

## 1. Install Node.js

Pick the section for your operating system.

### macOS

**Simplest option:** go to [nodejs.org](https://nodejs.org), download the
**LTS** installer (the button labeled "LTS", not "Current"), open the
downloaded `.pkg` file, and click through the installer.

**Alternative (if you already use Homebrew):**

```bash
brew install node
```

### Windows

Go to [nodejs.org](https://nodejs.org), download the **LTS** installer (the
`.msi` file), run it, and click through the installer using the default
options.

### Linux

Distro package managers often ship an outdated Node.js version, which can be
older than the 20.9.0 minimum this project needs. The most reliable option
is [nvm](https://github.com/nvm-sh/nvm) (Node Version Manager):

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
```

Close and reopen your terminal, then install a current LTS version:

```bash
nvm install --lts
```

## 2. Verify the install

Open a **new** terminal window (important — a terminal opened before you
installed Node.js won't see it yet) and run:

```bash
node -v
npm -v
```

You should see a Node version of `v20.9.0` or higher, and an npm version
printed as well. If you instead see something like `command not found:
node`, see [Troubleshooting](#troubleshooting) below.

## 3. Install pnpm

This project uses **pnpm** (not npm) to install and manage its
dependencies. Install it with npm, which you already have from step 1:

```bash
npm install -g pnpm
```

**Alternatives**, if you'd rather not use npm for this: `brew install pnpm`
(macOS/Linux with Homebrew), `winget install -e --id pnpm.pnpm` or
`choco install pnpm` (Windows). See [pnpm.io](https://pnpm.io/installation)
for details.

Verify it installed:

```bash
pnpm --version
```

You should see a version number printed. If you instead see something like
`command not found: pnpm`, see [Troubleshooting](#troubleshooting) below.

## 4. Get the project files

Use whichever of these applies to how the project was shared with you:

- **You have a link to a git repository:**

  ```bash
  git clone <the-repository-url>
  cd testing-school
  ```

- **You received a `.zip` file:** unzip it, then open a terminal and
  navigate into the extracted folder:

  ```bash
  cd path/to/testing-school
  ```

Either way, once you're done you should be inside the folder that contains
this `SETUP.md` file. You can double-check with:

```bash
ls
```

You should see `package.json`, `README.md`, and an `app/` folder among the
results.

## 5. Install the project's dependencies

From inside the project folder:

```bash
pnpm install
```

This downloads everything the project needs (Next.js, React, etc.) into a
local `node_modules/` folder. It can take a minute or two the first time.

## 6. Run the app

```bash
pnpm dev
```

Leave this running — it starts a local development server. Once you see a
message like `Ready in ...ms`, open your browser and go to:

[http://localhost:3000](http://localhost:3000)

You should see the to-do app running.

To stop the server, go back to the terminal and press `Ctrl+C`.

## 7. What's next

Once the app is running, see [`README.md`](./README.md) for what the app
does and the rules to test it against.

## Troubleshooting

- **`command not found: node` or `command not found: npm`, right after
  installing** — close your terminal completely and open a new one (on
  Windows, sometimes a full restart is needed). Terminal windows opened
  before the install won't know Node.js exists yet.
- **`node -v` shows a version lower than 20.9.0** — you likely have an old
  Node.js install from before, or your Linux package manager installed an
  outdated version. Reinstall using the [nvm method](#linux) (works on
  macOS too) so you get a current version, then run `nvm install --lts`
  again in any new terminal.
- **`command not found: pnpm`, right after installing** — same fix as
  above: close your terminal completely and open a new one (on Windows,
  sometimes a full restart is needed). Terminal windows opened before the
  install won't know pnpm exists yet.
- **Permission errors (`EACCES`) while running `pnpm install`** — don't run
  `pnpm install` with `sudo`. If you installed Node.js via the official
  installer or nvm as described above, you shouldn't need elevated
  permissions for anything in this guide.
- **"Port 3000 is already in use"** when running `pnpm dev` — something
  else on your machine is using that port. Either close that other program,
  or stop whatever is running on port 3000, then try `pnpm dev` again.
- **`pnpm install` hangs or fails with a network error** — check your
  internet connection. If you're on a corporate or school network, a
  firewall or VPN may be blocking access to the npm registry
  (`registry.npmjs.org`), which pnpm also uses — ask your network
  administrator if that's the case.
- **`git: command not found`** (only relevant if you're using the git clone
  option in step 4) — install Git from
  [git-scm.com](https://git-scm.com/downloads), then reopen your terminal
  and try again.
