<div align="center">
  <a name="readme-top"></a>
  <a href="https://github.com/nikrai007/Posteliq">
    <img src="brand/03-animated-web/posteliq-animated-mail.svg" width="156" alt="Posteliq animated mail logo">
  </a>
  <h1>Posteliq</h1>
  <p><strong>Private, self-hosted mail infrastructure and campaign delivery.</strong></p>
  <p>Mail server · Newsletters · Transactional email · Analytics</p>
  <p>
    <a href="https://www.gnu.org/licenses/agpl-3.0.html"><img src="https://img.shields.io/github/license/nikrai007/Posteliq" alt="License"></a>
    <a href="documents/posteliq/README.md"><img src="https://img.shields.io/badge/documentation-148F76" alt="Documentation"></a>
    <a href="https://github.com/nikrai007/Posteliq/releases/latest"><img src="https://img.shields.io/github/v/release/nikrai007/Posteliq" alt="Latest release"></a>
    <a href="https://github.com/nikrai007/Posteliq"><img src="https://img.shields.io/github/stars/nikrai007/Posteliq?color=%231890FF&amp;style=flat-square" alt="GitHub stars"></a>
  </p>
  <p>English · <a href="README-zh_CN.md">简体中文</a> · <a href="README-ja.md">日本語</a> · <a href="README-tr.md">Türkçe</a></p>
</div>

---

## What is Posteliq?

Posteliq is an **open-source mail server and email marketing platform** for newsletters, promotions, and transactional messages. Run it on your own infrastructure, keep control of your data, and manage delivery, contacts, and analytics from one portal.

## Send smarter emails in three steps
**Your mail infrastructure. Your data. Your control.**

### Step 1️⃣ Install Posteliq:
✅ It takes **only 8️⃣ minutes** from installation to **✅ successful email sending**
```shell
cd /opt && git clone https://github.com/nikrai007/Posteliq && cd Posteliq && bash install.sh
```


### Step 2️⃣: Connect Your Domain
- Add the sending domain
- Verify DNS records
- Auto-enable free SSL


### Step 3️⃣: Build Your Campaign

- Write or paste your email
- Choose list & tags
- Set send time or send now


## Posteliq Preview

### Login

![Posteliq login](docs/screenshots/posteliq-login.png)

### Dashboard

![Posteliq dashboard](docs/screenshots/posteliq-dashboard.png)


## Other installation methods

**Docker**
```shell
cd /opt && git clone https://github.com/nikrai007/Posteliq && cd Posteliq && cp env_init .env && docker compose up -d || docker-compose up -d
```

Open `http://localhost/posteliq` and sign in with `Posteliq` / `Posteliq`.
Change these defaults before exposing the portal to the internet.

## Management script
- Management help

  `bm help`

- View Login default info

  `bm default`

- Show domain DNS record

  `bm show-record`

- Update Posteliq

  `bm update`

## Live Demo

A public Posteliq demo is not published yet. Follow the repository for availability.


## WebMail

Posteliq has integrated **RoundCube**, you can access WebMail via `/roundcube/`.

## Why Posteliq?

Most email marketing platforms are either **expensive**, **closed-source**, or **lack essential features**. Posteliq aims to be different:

✅ **Fully Open-Source** – No hidden costs, no vendor lock-in.  
📊 **Advanced Analytics** – Track email delivery, open rates, click-through rates, and more.  
📧 **Unlimited Sending** – No restrictions on the number of emails you can send.  
🎨 **Customizable Templates** – Custom professional marketing templates for reuse.
🔒 **Privacy-First** – Your data stays with you, no third-party tracking.  
🚀 **Self-Hosted** – Run it on your own server for complete control.  

## How You Can Help 🌟

Posteliq is a **community-driven project**, and we need your support to get started! Here's how you can help:

1. **Star This Repository**: Show your interest by starring this repo.  
2. **Spread the Word**: Share Posteliq with your network—developers, marketers, and open-source enthusiasts.
3. **Share Feedback**: Let us know what features you'd like to see in Posteliq by opening an issue or joining the discussion.
4. **Contribute**: Once development begins, we'll welcome contributions from the community. Stay tuned for updates!

---

📧 **Posteliq – The Future of Open-Source Email Marketing.**

## Issues

If you encounter any issues or have feature requests, please [open an issue](https://github.com/nikrai007/Posteliq/issues). Be sure to include:

- A clear description of the problem or request.
- Steps to reproduce the issue (if applicable).
- Screenshots or error logs (if applicable).

## Install Now:
✅It takes **only 8 minutes** from installation to **successful email sending**
```shell
cd /opt && git clone https://github.com/nikrai007/Posteliq && cd Posteliq && bash install.sh
```


**Install with Docker:** (Please install Docker and docker-compose-plugin manually, and modify .env file)
```shell
cd /opt && git clone https://github.com/nikrai007/Posteliq && cd Posteliq && cp env_init .env && docker compose up -d || docker-compose up -d
```

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=nikrai007/Posteliq&type=Date)](https://www.star-history.com/#nikrai007/Posteliq&Date)

## License

Posteliq is licensed under the **AGPLv3 License**. This means you can:

✅ Use the software for free.  
✅ Modify and distribute the code.  
✅ Use it privately without restrictions.

See the [LICENSE](LICENSE) file for more details.

---

<!-- Posteliq official link -->
[docs-link]: documents/posteliq/README.md

<!-- Posteliq Other link-->
[license-link]: https://www.gnu.org/licenses/agpl-3.0.html
[github-release-link]: https://github.com/nikrai007/Posteliq/releases/latest
[github-stars-link]: https://github.com/nikrai007/Posteliq
[github-issues-link]: https://github.com/nikrai007/Posteliq/issues

<!-- Shield link-->
[docs-shield]: https://img.shields.io/badge/documentation-148F76
[github-release-shield]: https://img.shields.io/github/v/release/nikrai007/Posteliq
[github-stars-shield]: https://img.shields.io/github/stars/nikrai007/Posteliq?color=%231890FF&style=flat-square
[license-shield]: https://img.shields.io/github/license/nikrai007/Posteliq

