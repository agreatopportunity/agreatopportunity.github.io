# Inside TRU · Portfolio update

This package updates the existing agreatopportunity.github.io site. It preserves the homepage and sitemap supplied with the January 1, 2027 publication update. Nothing has been published automatically.

## Choose the files to upload

- **Already installed the January 1 homepage and sitemap?** Replace only `tru-blockchain.html`. Its styles, fonts, screenshots, diagram and interactive examples are embedded. Keep the existing filename so bookmarks and incoming links still work.
- **Applying both updates together?** Also upload `index.html` and `sitemap.xml`. The homepage includes YouTube, Hashnode and Substack in the footer and Person metadata. The sitemap retains the 21 URLs in the supplied update.
- **Made other changes since January 1?** Check the GitHub diff before committing. Preserve any newer links, articles or sitemap entries.

## Publish on GitHub Pages

1. Unzip the package. Open the existing `agreatopportunity.github.io` repository on GitHub and select the branch used for Pages.
2. In the repository root choose **Add file → Upload files**. Drag in the individual files selected above. Leave this README out of the upload. Keep the other pages, assets and any custom domain settings.
3. Review the filenames and commit the update. If your site uses a pull request, merge it into the publishing branch. Check the Pages deployment under Actions.
4. Visit the [homepage](https://agreatopportunity.github.io/) and the [TRU article](https://agreatopportunity.github.io/tru-blockchain.html). Refresh with the cache bypassed if the old page appears. If you need to roll back, revert the update commit.

## Check the published page

- Test both YouTube links and the homepage publication links.
- Open Contents on a phone. Search for AXONA, jump to the section and enlarge the metadata screenshot. Try the reading mode switch.
- In Linked blocks, change the middle record and check which links fail. In Smart contracts, try the failed final check and confirm the write is discarded. In Instruction reference, filter by 0xF2.
- Use HTTPS and enable JavaScript for the interactive features. The examples run locally. The node commands are separate instructions for readers who have installed TRU Core.
- The article can be opened directly for review. Portfolio links expect the other files in the existing website.

## Refresh Google Search Console

1. Confirm the [sitemap](https://agreatopportunity.github.io/sitemap.xml) opens and includes the TRU article URL.
2. In [Google Search Console](https://search.google.com/search-console), choose the verified site property, open **Sitemaps** and submit the sitemap URL again. If the property prefix is already filled in, enter only `sitemap.xml`.
3. Under **URL inspection**, inspect the published TRU URL and use **Test live URL**. If the page is accessible, use **Request indexing** as quota allows. Repeat for the homepage if it changed. Google decides when to recrawl and index each page.
