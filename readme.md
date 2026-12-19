# wtnh

whens the next holiday?

the next holiday in your country, without googling it.

try it: https://wtnh.vihar.cc

![wtnh home screen](screenshot.png)

## what is it?

pick a country and wtnh shows the next holiday there, how many days away it is, and a calendar for that month. click any holiday on the calendar to select it.

share links work too, the country goes in the url like `?country=AU`, so you can send someone straight to their next day off.

## why did i make it?

i kept googling when the next public holiday was and landing on slow pages full of ads and lists i did not ask for. i wanted one page that just answers the question.

## how was it made?

plain html, css and javascript, no framework and no build step. three files: `index.html`, `styles.css`, `script.js`.

holiday data comes from a few public apis (nager.date, calendarglobe, openworkdays, toolboxday, glassyear, world holidays, tallyfy). if one fails, the next one gets tried, and you can drag to reorder them in settings. flags are from [flagcdn](https://flagcdn.com).

the annoying parts were making the fallback apis agree on one format, since they all return holidays differently, and getting the calendar to only show the weeks that matter instead of a whole empty month.

there are optional ai features too. bring your own api key (gemini, groq, openai or claude) and ask questions about the holiday, or send an empty message for a summary. requests go straight from your browser to the provider, no middleman or proxy. your key is only kept in memory unless you save it encrypted in your browser with a password.

## development

1. clone the repo: `git clone https://github.com/im-vihar/wtnh.git`
2. open `index.html` in your browser. that is it, no dependencies and nothing to install.

by [vihar modugula](https://vihar.cc)
