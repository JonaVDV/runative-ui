# Monorepo for runative ui

this is the monorepo for `runative ui` and its future packages.

## Future development

I started this repo with just a component library in mind, however as the app i work on at my job got more and more complex with more moving parts, utilizing more and more features of the web I want to level this up to something more.

My eventual goal is to release more packages alongside the ui library. these will be the following:

- An extra's package for more niche components that do not fit the base library this will probably be called `@runative/extra's`
- a pdf library, where we will add components to both display and build pdfs (possibly even make use of svelte's new custom renderer) this will be called @runative/pdf
- an editor package. this will follow a design similar to [edra](https://edra.tsuzat.com/) but built for our components instead
- possibly more, but i will need to wait and see what i need in the app i am working on at my job.

My hope is that I can eventually work on all of these full-time through my job. of course they will become dependent on my packages but I will make sure that my work forks them so any improvements i get from there can be streamed back directly to the main repository.
