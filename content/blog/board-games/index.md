---
title: Board Games
description: Board games I play with my family
# thumbnail: assets/images/thumb-board-games.jpg
# thumbnailAlt:
date: 2026-10-24
tags:
  - post
  - featured
draft: true
css: /assets/css/board-games.css
js: /assets/js/podcasts-2-dialog.js
# HTML-heavy page: Markdown would wrap tiles in <p> and break the grid.
templateEngineOverride: njk
resources:
  - title: Zeus on the Loose
    image: "./zeus.png"
    alt: "Zeus on the Loose box, a grinning Zeus with a lightning bolt racing past Greek columns"
    description: ""
    link: "https://boardgamegeek.com/boardgame/22864/zeus-on-the-loose"
    publisher: Gamewright
    genre: Card game
    age: 8+
    players: 2–5
    playtime: 15 min
  - title: "Kiki's Delivery Service: Jiji and Lily Reversi"
    image: "./jiji-and-lily-reversi.png"
    alt: "Red Reversi board with black Jiji and white Lily cat figures in the starting positions"
    description: ""
    link: "https://www.barnesandnoble.com/w/kikis-delivery-service-jiji-and-lily-reversi-game-ensky-board-game-ensky/1145844165?ean=4970381802523"
    publisher: Ensky
    genre: Reversi
    age: 6+
    players: 2
    playtime: 15–30 min
  - title: Exploding Kittens
    image: "./exploding-kittens.png"
    alt: "Exploding Kittens Original Edition box, a black cat holding a bomb on a maroon lid"
    description: ""
    link: "https://www.explodingkittens.com/products/exploding-kittens-original-edition"
    publisher: Exploding Kittens
    genre: Card game
    age: 7+
    players: 2–5
    playtime: 15 min
  - title: Lemonade Shake Up
    image: "/assets/images/cover-lemonade-shake-up.jpg"
    alt: "Lemonade Shake Up box, kids at a lemonade stand on a sunny street"
    description: ""
    link: "https://boardgamegeek.com/boardgame/251731/lemonade-shake-up"
    publisher: Peaceable Kingdom
    genre: Cooperative dice
    age: 4+
    players: 2–4
    playtime: 15 min
  - title: Telestrations
    image: "/assets/images/cover-telestrations.jpg"
    alt: "Telestrations box, sketch pass guess laugh icons on a blue lid"
    description: ""
    link: "https://theop.games/products/telestrations-8-player-the-original-2nd-edition"
    publisher: The Op
    genre: Party
    age: 10+
    players: 4–8
    playtime: 30 min
  - title: Catan
    image: "/assets/images/cover-catan.jpg"
    alt: "Catan The Game box, settlers overlooking an island at sunset"
    description: ""
    link: "https://www.catan.com/catan"
    publisher: Catan Studio
    genre: Strategy
    age: 10+
    players: 3–4
    playtime: 60–90 min
  - title: Hungry Hungry Hippos
    image: "/assets/images/cover-hungry-hungry-hippos.jpg"
    alt: "Hungry Hungry Hippos box, blue and orange hippos chomping red marbles"
    description: ""
    link: "https://www.target.com/p/hungry-hungry-hippos-refresh-board-game/-/A-89231517"
    publisher: Hasbro
    genre: Kids
    age: 4+
    players: 2–4
    playtime: 10 min
---

<p>At time of writing these are board games that my family and I play or have played.</p>

<p>Here are our favorite titles.</p>

<section class="podcast-readable-list" aria-label="Board games">
  {% for resource in resources %}
    <article class="podcast-readable-item">
      <div class="podcast-readable-body">
        <h3><a href="{{ resource.link }}" rel="noreferrer noopener">{{ resource.title }}</a></h3>
        <p>{{ resource.description }}</p>
        <dl class="game-facts">
          <div><dt>Players</dt><dd>{{ resource.players }}</dd></div>
          <div><dt>Play time</dt><dd>{{ resource.playtime }}</dd></div>
          <div><dt>Genre</dt><dd>{{ resource.genre }}</dd></div>
          <div><dt>Age</dt><dd>{{ resource.age }}</dd></div>
          <div><dt>Publisher</dt><dd>{{ resource.publisher }}</dd></div>
        </dl>
      </div>
    </article>
  {% endfor %}
</section>

<div class="podcast-layout board-games-page">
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
        <div class="podcast-panel-nav-controls" aria-label="Browse board games">
          <button type="button" class="podcast-panel-nav-button" data-dialog-nav="podcast-dialog-{{ prevIndex }}" aria-label="Previous board game">
            <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
              <path d="M15 6L9 12L15 18"></path>
            </svg>
          </button>
          <button type="button" class="podcast-panel-nav-button" data-dialog-nav="podcast-dialog-{{ nextIndex }}" aria-label="Next board game">
            <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
              <path d="M9 6L15 12L9 18"></path>
            </svg>
          </button>
        </div>
        <button type="button" class="podcast-panel-close" data-dialog-close aria-label="Close board game details">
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
          <div><dt>Players</dt><dd>{{ resource.players }}</dd></div>
          <div><dt>Play time</dt><dd>{{ resource.playtime }}</dd></div>
          <div><dt>Genre</dt><dd>{{ resource.genre }}</dd></div>
          <div><dt>Age</dt><dd>{{ resource.age }}</dd></div>
          <div><dt>Publisher</dt><dd>{{ resource.publisher }}</dd></div>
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

<p>Based on what’s already on this list, these are the ones to try next:</p>

<ol>
</ol>

</div>
