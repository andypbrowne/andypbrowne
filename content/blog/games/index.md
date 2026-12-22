---
title: Games
description: Video games I play with my daughter
thumbnail: assets/images/thumb-games.jpg
thumbnailAlt: A grid of screenshots from Cooking Mama, Donut County, Sneaky Sasquatch, Alba, LEGO Brawls, and Monument Valley
date: 2026-10-18
tags:
  - post
  - featured
draft: false
css: /assets/css/games.css
js: /assets/js/podcasts-2-dialog.js
# HTML-heavy page: Markdown would wrap tiles in <p> and break the grid.
templateEngineOverride: njk
resources:
  - title: "Cooking Mama: Cuisine!"
    image: "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource126/v4/9c/fc/9c/9cfc9c40-c598-a8d6-ba67-b86073f5b3fc/12d9df73-00ca-4bad-afea-7d28116f93f8_SS_6inch_02.png/960x444bb.webp"
    alt: "Cooking Mama kitchen counter with ingredients, pots, and Mama giving a thumbs-up"
    description: Gaming skill development.
    link: "https://www.ofcr.co.jp/products/app_cma00/index.html?lang=en"
    developer: Office Create
    genre: Cooking
    age: 4+
    platforms:
      - iPhone
      - iPad
      - Mac
      - Apple TV
  - title: Donut County
    image: "https://www.donutcounty.com/images/screenshots/dc_donutshop_thumb.png"
    alt: "Donut County road with a giant donut on a coffee cup and a purple car"
    description: Reading!
    link: "https://www.donutcounty.com/"
    developer: Ben Esposito
    genre: Puzzle
    age: Everyone
    platforms:
      - iOS
      - Mac
      - Windows
      - PlayStation
      - Xbox
      - Nintendo Switch
  - title: Sneaky Sasquatch
    image: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/89/05/dc/8905dcaf-11d7-c941-d52c-35f505ca271e/pr_source.png/960x444bb.webp"
    alt: "Sneaky Sasquatch eating at a picnic table covered in food"
    description: An absolute banger.
    link: "https://rac7.com/SneakySasquatch"
    developer: RAC7 Games
    genre: Adventure
    age: 4+
    platforms:
      - iPhone
      - iPad
      - Mac
      - Apple TV
  - title: "Alba: A Wildlife Adventure"
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1337010/header.jpg?t=1789140377"
    alt: "Alba title card with a child in a red cap looking at a hoopoe"
    description: Music, story, graphics. We want to live on this beautiful little island.
    link: "https://store.steampowered.com/app/1337010/Alba_A_Wildlife_Adventure/"
    developer: ustwo games
    genre: Adventure
    age: Everyone
    platforms:
      - Apple Arcade
      - Windows
      - PlayStation
      - Xbox
      - Nintendo Switch
  - title: LEGO Brawls
    image: "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/63/84/7f/63847fb5-8fde-fce2-0c5a-2ccdeb443aa6/1-_DragonsRising_2778x1284_010__U00283_U0029.png/960x444bb.webp"
    alt: "LEGO minifigures brawling on a rocky platform with a dragon"
    description: An Apple Arcade alternative to Super Smash Brothers. We still play Smash with cousins, but this fills the gap at home.
    link: "https://www.legobrawlsgame.com/"
    developer: Red Games Co.
    genre: Brawler
    age: Everyone 10+
    platforms:
      - Apple Arcade
      - Windows
      - PlayStation
      - Xbox
      - Nintendo Switch
  - title: Florence
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1102130/header.jpg"
    alt: "Florence title card on yellow, a smiling woman in profile with short dark hair"
    description: An interactive story about love and life.
    link: "https://apps.apple.com/ca/app/florence/id1297430468"
    developer: Mountains
    genre: Story
    age: 4+
    platforms:
      - iPhone
      - iPad
      - Mac
      - Windows
  - title: Monument Valley
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1927720/header.jpg"
    alt: "Monument Valley title card, a figure in a white conical hat standing on an orange platform"
    description: Impossible architecture and a silent princess.
    link: "https://apps.apple.com/ca/app/monument-valley/id728293409"
    developer: ustwo games
    genre: Puzzle
    age: 4+
    platforms:
      - iPhone
      - iPad
      - Mac
      - Windows
      - Android
      - Nintendo Switch
  - title: Gorogoa
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/557600/header.jpg"
    alt: "Gorogoa title card, a green eye framed by hand-drawn clouds and ornament"
    description: A hand-drawn puzzle in panels.
    link: "https://apps.apple.com/ca/app/gorogoa/id1269225754"
    developer: Buried Signal
    genre: Puzzle
    age: 4+
    platforms:
      - iPhone
      - iPad
      - Mac
      - Windows
      - PlayStation
      - Nintendo Switch
  - title: Dave the Diver
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1868140/header.jpg"
    alt: "Dave the Diver title card, a pixel-art diver in a yellow headlamp beside the game logo"
    description: Dive for fish during the day, then run the sushi restaurant at night.
    link: "https://en.wikipedia.org/wiki/Dave_the_Diver"
    developer: Mintrocket
    genre: Adventure
    age: Everyone 10+
    platforms:
      - Mac
      - Windows
      - PlayStation
      - Xbox
      - Nintendo Switch
      - iPhone
      - iPad
      - Android
---

<p>At time of writing these are games that my daughter and I play or have played. We only have Apple Arcade and a <a href="https://andypbrowne.com/blog/controller/">PS5 controller</a>, so there are many missing titles that others would be very keen to include.</p>

<p>We might look into ways to get PC gaming on a Mac, or go ahead and buy a switch. But for now here are our favorite titles.</p> 

<section class="podcast-readable-list" aria-label="Games">
  {% for resource in resources %}
    <article class="podcast-readable-item">
      <div class="podcast-readable-body">
        <h3><a href="{{ resource.link }}" rel="noreferrer noopener">{{ resource.title }}</a></h3>
        <p>{{ resource.description }}</p>
        <dl class="game-facts">
          <div><dt>Platforms</dt><dd>{{ resource.platforms | join(', ') }}</dd></div>
          <div><dt>Genre</dt><dd>{{ resource.genre }}</dd></div>
          <div><dt>Age</dt><dd>{{ resource.age }}</dd></div>
          <div><dt>Developer</dt><dd>{{ resource.developer }}</dd></div>
        </dl>
      </div>
    </article>
  {% endfor %}
</section>

<div class="podcast-layout games-page">
<div id="podcast-grid" class="podcast-grid">
  {% for resource in resources %}
    <div class="podcast-tile">
      <a
        class="podcast-tile-trigger"
        href="#podcast-dialog-{{ loop.index0 }}"
        data-dialog-target="podcast-dialog-{{ loop.index0 }}"
        aria-haspopup="dialog"
        aria-controls="podcast-dialog-{{ loop.index0 }}"
        aria-label="Open details for {{ resource.title }}"
      >
        <img class="podcast-cover-image" src="{{ resource.image }}" alt="{{ resource.alt }}">
        <h3 class="podcast-cover-title">{{ resource.title }}</h3>
      </a>
    </div>
  {% endfor %}
</div>
</div>

{% for resource in resources %}
  {% set prevIndex = loop.index0 - 1 %}
  {% if prevIndex < 0 %}{% set prevIndex = resources.length - 1 %}{% endif %}
  {% set nextIndex = loop.index0 + 1 %}
  {% if nextIndex >= resources.length %}{% set nextIndex = 0 %}{% endif %}
  <dialog id="podcast-dialog-{{ loop.index0 }}" class="podcast-dialog" aria-labelledby="podcast-title-{{ loop.index0 }}">
    <div class="podcast-panel">
      <div class="podcast-panel-topbar">
        <div class="podcast-panel-nav-controls" aria-label="Browse games">
          <button type="button" class="podcast-panel-nav-button" data-dialog-nav="podcast-dialog-{{ prevIndex }}" aria-label="Previous game">
            <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
              <path d="M15 6L9 12L15 18"></path>
            </svg>
          </button>
          <button type="button" class="podcast-panel-nav-button" data-dialog-nav="podcast-dialog-{{ nextIndex }}" aria-label="Next game">
            <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
              <path d="M9 6L15 12L9 18"></path>
            </svg>
          </button>
        </div>
        <button type="button" class="podcast-panel-close" data-dialog-close aria-label="Close game details">
          <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
            <path d="M6 6L18 18M18 6L6 18"></path>
          </svg>
          <span class="visually-hidden">Close</span>
        </button>
      </div>
      <div class="podcast-panel-media">
        <img class="podcast-panel-image" src="{{ resource.image }}" alt="{{ resource.alt }}">
      </div>
      <div class="podcast-panel-content">
        <h3 id="podcast-title-{{ loop.index0 }}">{{ resource.title }}</h3>
        <p>{{ resource.description }}</p>
        <dl class="game-facts">
          <div><dt>Platforms</dt><dd>{{ resource.platforms | join(', ') }}</dd></div>
          <div><dt>Genre</dt><dd>{{ resource.genre }}</dd></div>
          <div><dt>Age</dt><dd>{{ resource.age }}</dd></div>
          <div><dt>Developer</dt><dd>{{ resource.developer }}</dd></div>
        </dl>
        <p class="podcast-panel-cta">
          <a class="action-pill" href="{{ resource.link }}" rel="noreferrer noopener" target="_blank">
            {{ resource.link | linkCta }}
              <span class="visually-hidden">: {{ resource.title }}</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
              <path d="M14 3h7v7M10 14L21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            </svg>
          </a>
        </p>
      </div>
    </div>
  </dialog>
{% endfor %}

<div class="vh">

<h2>Try next</h2>

<p>Based on what’s already on this list — short stories, quiet puzzles, and beautiful places — these are the five to try next:</p>

<ol>
  <li><a href="https://store.steampowered.com/app/1055540/A_Short_Hike/">A Short Hike</a> — a small, kind climb; closest to Alba and Donut County</li>
  <li><a href="https://apps.apple.com/us/app/lego-builders-journey/id1441636691">LEGO Builder’s Journey</a> — Monument Valley with bricks; quiet Apple Arcade sessions</li>
  <li><a href="https://store.steampowered.com/app/1927740/Monument_Valley_2/">Monument Valley 2</a> — the sequel, from the same studio as Alba</li>
  <li><a href="https://apps.apple.com/us/app/assemble-with-care/id6459060454">Assemble with Care</a> — a short ustwo story about fixing objects for people</li>
  <li><a href="https://store.steampowered.com/app/581270/Old_Mans_Journey/">Old Man’s Journey</a> — a wordless walk, closer to Florence than to Gorogoa</li>
</ol>

</div>
