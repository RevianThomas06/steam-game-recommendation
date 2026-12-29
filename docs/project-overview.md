# Steam Game Recommendation

[Open the runnable demo guide](../README.md)

> This project overview describes the original portfolio work. The accompanying code is a new implementation with fictional data. The images below are the original illustrative designs.

**Explain why a game belongs on a shortlist**

I used Python and Scikit-learn to explore content-based recommendations. In Qlik and Tableau, I compared genres, platforms, playtime and positive ratings to examine how engagement relates to feedback.

Qlik · Tableau · Python · Pandas · Scikit-learn

## What makes two games a useful match for the same player?

Matching games to player preferences using genres and tags.

## Project tour

Illustrative screens with sample data.

### Player profile

A fictional adventure game anchors a preference profile with exploration and single-player tags. The choices make the comparison criteria explicit.

[![Player profile](steam.jpg)](steam.jpg)

### Similar games

Lunar Drift and Moss Valley share different parts of the reference profile. The visible tag overlap gives a reader a reason to inspect each match.

[![Similar games](steam-similar-games.jpg)](steam-similar-games.jpg)

### Engagement

Average playtime and positive feedback describe different behavior. Two example titles share a 90% rating, but their review counts differ.

[![Engagement](steam-engagement.jpg)](steam-engagement.jpg)

## Starting with content

I explored a content-based recommender for Steam games using Python, Pandas and Scikit-learn. Content is a useful starting point when a player can name a game they enjoy but has little recorded activity. A genre alone is often too broad, so tags and player preferences help distinguish titles in the same category.

## Building a comparison

I organized the game metadata into comparable features and used those characteristics to explore similar titles. A useful recommendation should have an explanation a player recognizes. In the example, the player can tell which suggestion shares the preferred play style and which is a looser match.

## Adding the analytics view

I used Qlik and Tableau to explore genre, platform, playtime and positive feedback. Hours played can reflect a long campaign, a repeatable format or simply more time available. I considered them alongside ratings and the volume of reviews instead of treating engagement alone as satisfaction.

## Limits of the approach

Content similarity can return a narrow set of near-identical games. A later evaluation could measure how often a player chooses a recommended title while checking whether the list includes meaningful variety. The game titles, artwork and numbers in these examples are fictional, and the overlap counts illustrate the idea of similarity.
