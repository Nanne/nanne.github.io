---
layout: page
title: Research
permalink: /research/
---

## Cultural Representation Learning

As machine learning models are increasingly used to study and produce cultural material, the question of how they represent culture becomes pressing. Although current models perform well on clearly defined concepts, cultural meaning is often contested, depends on who is looking, and shifts over time. As a result, learned representations tend to flatten culture towards dominant interpretations, whilst overlooking what is less visible in the data.

Cultural Representation Learning aims to address this by developing methods for learning representations that are attuned to specific cultural media, that adapt to cultural context, and that accommodate multiple interpretations. These representations should also make it possible to examine what is absent as well as what is present. Crucially, representation here is twofold: it concerns both how models encode culture and who and what is represented. As such, it is an interdisciplinary endeavour that seeks to enable cultural analysis at scale and to contribute to AI that represents the world more richly and more equitably.

## Selected publications

<p class="lead">For a full list see <a href="https://scholar.google.com/citations?user=wFDJzDkAAAAJ">Google Scholar</a>.</p>

{% assign years = site.data.publications | group_by: "year" | sort: "name" | reverse %}
{% for y in years %}
<h3 class="pub-year">{{ y.name }}</h3>
<ul class="pub-list">
  {%- for p in y.items %}
  {% include publication.html pub=p %}
  {%- endfor %}
</ul>
{% endfor %}
