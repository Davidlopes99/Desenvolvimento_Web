# Artwork and validation notes

The six artwork files in [public/art](Site1/next-app/public/art) were created for the fictitious film and series catalogue using the built-in ImageGen tool. The photos depict invented scenes, with no borrowed film posters, typography, brands or professional credits. Two generated compositions were cropped along their grid boundaries and encoded as WebP for the site.

- The first prompt requested a two-panel photograph contact sheet of a modernist coastal lighthouse at blue hour and a São Paulo cinema after rain, without lettering.
- The second requested a four-panel photograph contact sheet featuring a rainforest railway, a hillside observatory, a neighbourhood diner and a solitary yellow telephone booth, without lettering.

The artwork illustrates the fictional entries. The app uses system fonts. The legacy assignment retains its original poster files and Bootstrap reference for historical context. Only the new app's static directory is deployed.

The repository's tracked sources and commit history were inspected for credentials and key patterns without printing candidate values. The current demo requires no credentials and uses no analytics or remote data calls. Client storage holds only the slugs of fictional titles. npm audit returned no advisories at the time of the stage 7 check.
