# getshlink.org

[![Build Status](https://img.shields.io/github/actions/workflow/status/getshlink/getshlink.org/ci.yml?branch=main&logo=github&style=flat-square)](https://github.com/getshlink/getshlink.org/actions/workflows/ci.yml?query=workflow%3A%22Continuous+integration%22)
[![GitHub tag](https://img.shields.io/github/tag/getshlink/getshlink.org.svg?style=flat-square)](https://github.com/getshlink/getshlink.org/releases/latest)
[![GitHub license](https://img.shields.io/github/license/getshlink/getshlink.org.svg?style=flat-square)](https://github.com/getshlink/getshlink.org/blob/main/LICENSE)
[![Paypal Donate](https://img.shields.io/badge/Donate-paypal-blue.svg?style=flat-square&logo=paypal&colorA=cccccc)](https://slnk.to/donate)

This is [shlink](https://getshlink.org)'s project website. A statically built site, created with [Astro](https://astro.build/).

## Run it locally

In order to run this project locally, follow these steps:

* Clone the repo: `git clone https://github.com/getshlink/getshlink.org`.
* With `docker compose`:
    * Copy `docker-compose.override.yml.dist` to `docker-compose.override.yml`.
    * Run project: `docker compose up`.
* Without `docker compose`:
    * Install dependencies: `npm install`.
    * Run project: `node --run dev`.
* Open app [localhost:3000](http://localhost:3000).

Now you can work locally on any change in case you want to provide some improvement.

## Build production site

The project can be exported to a static site fully optimized for production.

Run `node --run build:prod` and you will get a `build` directory with the static files.

Now you can serve it with the web server of your choice.

## Build docker image

As an alternative to building the static site locally, you can also build a docker image which will in turn use the static site internally and serve it using nginx.

Run `docker build . -t shlink-website` (or the name you want to give it) to get the docker image built.

You can also get the image from [Docker hub](https://hub.docker.com/r/shlinkio/shlink-website). It is automatically built there every time the code changes or a new version is tagged.
