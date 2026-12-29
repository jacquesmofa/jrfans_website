
## Food pantry / food bank section for funders (11 Nov 2026)
- The "What funders receive" list states reporting commitments (updates, photos, financial reports on request, recognition). Confirm the organization is happy to offer these.
- Funding-package button opens an email: make sure a short funding package (PDF) is ready to send back.
- Food Bank Ministry photos are the YOFOAM pantry photos (as requested): swap in JRFAN-specific photos in `src/content/food-bank.json` when available.
- Existing (pre-11 Nov) program cards section scrolls 4px sideways on phones; not yet fixed.

## Found 11 Nov 2026 (share previews work)
- [ ] About page, Leadership section: "Pastor Jane Smith / Jane Doe" (and "Pastor John" in her bio) is template filler, not a real person, with a photo from the old WordPress site. Replace with a real leader or remove.
- [ ] About page: Rev. Irine Ashu's blurb says "PhD in Theology"; her profile page says "PhD in Ministry". Confirm which is right. (Her blurb wrongly said "a man of God / he": corrected to she/her.)
- [ ] Leadership profiles other than Rev. Ashu use AI placeholder portraits (readdy.ai). Their share previews use the JRFAN leadership card instead.
- [ ] Share cards are designed cards. Replace with real JRFAN photos (worship, food bank) when available, in `src/content/seo.json`.

## Ministries, photos (3 Dec 2026)
- New page /ministries (content in `src/content/ministries.json`, menu link "Ministries"): Bread of Life Food Bank (was "Food Bank Ministry"), Revival Generation, Esther's Circle, Golden Years Fellowship, Peace Within, All Nations Praise Night, Good Samaritan Outreach, Kingdom Builders. Names from the studio's "Program names by organization" doc. Confirm leads and schedules with the church before promoting dates.
- 72 AI placeholder pictures replaced with free Pexels photos (North American churches, volunteers, winter outreach). The Church Life gallery album is illustrative stock until real photos arrive (said in its description).
- ❓ Still AI pictures: the 8 leadership portraits (About page and /leadership pages) and the Founder Story portrait show AI-made faces for real, named people. Send real photos of each leader; until then they should not be replaced with stock faces.
- ❓ Still AI pictures: 12 equipment pictures on the Give and Items Donation pages (bus, cameras, chairs, drone...). Low priority.

## Photos and leadership (15 Dec 2026)
- Consultant's request: no more photos dominated by white people; the church's own people first. 32 stock photos replaced.
- Real community photos (copied from the CAWAP repo, same leadership, Rev. Irine Ashu) are in `public/media/community/`: distribution day, food bank volunteers, packing food bags, fresh eggs, community celebration, Christmas gift bags and tree, Christmas blessing, Father's Day, youth group, women in African attire.
- Remaining stock photos are licence-free Pexels pictures of Black worshippers, pastors, families, seniors and volunteers, plus a few without people (crosses, Bibles, sunsets). Replace them with the church's own Sunday photos as they arrive (e.g. Christmas Day 2026).
- Board, pastors and elders are not fixed yet: only Rev. Irine Ashu is shown. The other profiles are kept in the code but hidden (GovernanceSection.tsx, `SHOW_BOARD = false` in pages/about/page.tsx; `VISIBLE` list in pages/leadership/[slug]/page.tsx; their share-page texts are saved in docs/hidden-leaders-seo.json). "Pastor Jane Smith" in LeadershipSection is hidden (name not confirmed).
- Still AI pictures: the equipment items on the Giving pages (cameras, chairs, bus, etc.; no people).
- (29 Dec 2026) The six photos of the old WordPress site (IMG-20241216-WA0009 to WA0014) no longer exist on the server. They were used in 34 places; the church's own photos and the stock photos already used on this site replace them. If the church still has the originals, they can go back in.
- Home page testimonials (Grace Thompson, Emmanuel Johnson, Sarah Williams, David Martinez): confirm they are real people who agreed to be quoted, or remove the section. They now show initials instead of a photo.
