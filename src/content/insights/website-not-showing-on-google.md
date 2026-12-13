---
title: Why Is My Website Not Showing on Google? 9 Reasons and Fixes
description: Website not showing on Google? Check if it is indexed in 2 minutes, find which of 9 common reasons applies, and fix it with Google Search Console.
publishDate: 2026-12-12
author: Saif Ali Khan
category: SEO
readTime: 8
featured: false
draft: false
seo_title: Website Not Showing on Google? 9 Reasons + Fixes
seo_description: Website not showing on Google? Check if it is indexed in 2 minutes, find which of 9 common reasons applies, and fix it with Google Search Console.
ogImage: /images/insights/website-not-showing-on-google-cover.jpg
ogImageWidth: 1200
ogImageHeight: 630
keywords:
  - why is my website not showing on Google
  - website not showing on Google
  - website not indexed
  - how to get website indexed on Google
  - Google Search Console
  - site search
  - website not ranking
# Keep these in sync with the FAQ section at the bottom of the post (used for FAQPage schema)
faqs:
  - q: How long does it take for a new website to show on Google?
    a: Google says crawling and indexing can take from a day or two to a few weeks. Showing for your business name usually comes first. Ranking for competitive searches takes longer, often months.
  - q: How do I check if my website is indexed by Google?
    a: Search site:yourdomain.com on Google. If pages show up, they are indexed. For an exact answer on one page, use the URL Inspection tool in Google Search Console.
  - q: Why is my website not showing on Google when I search my business name?
    a: If even your name does not bring it up, your site is probably not indexed. Check for a noindex setting, a robots.txt block or a password lock, then submit it in Search Console.
  - q: Can I pay Google to show my website?
    a: You can pay for Google Ads, which show with a Sponsored label. You cannot pay to rank higher in the normal results.
  - q: Is Google Search Console free?
    a: Yes. Google Search Console is completely free for any website owner.
  - q: My website was on Google before but disappeared. Why?
    a: Common causes are a redesign or domain change without redirects, a noindex tag added by mistake, a hacked site or a Google manual action. Check the Pages, Manual Actions and Security Issues reports in Search Console.
---

You paid for a website. It looks good. But when you search for it, your website is not showing on Google at all.

This is one of the most common questions we hear from business owners in Bangalore. The good news: in most cases the reason is simple and fixable. If you are new to all this, our guide to [digital marketing for small businesses](/insights/digital-marketing-services-for-small-business/) explains where your website fits.

> **Quick answer:** If your website is not showing on Google, it is usually because Google has not found it yet (new site), it is blocked from Google by a setting such as noindex or robots.txt, or it is indexed but ranks too low to see. Check with a "site:yourdomain.com" search, then add your site to Google Search Console, submit a sitemap and request indexing.

**In this guide:**

- [The 2-minute check: is your website on Google at all?](#first-the-2-minute-check-is-your-website-on-google-at-all)
- [9 reasons your website is not showing on Google, and how to fix each](#9-reasons-your-website-is-not-showing-on-google-and-how-to-fix-each)
- [How to fix a website not indexed by Google, using Google Search Console](#website-not-indexed-by-google-fix-it-with-google-search-console-step-by-step)
- [What to do if your site is on Google but not ranking](#website-showing-on-google-but-not-ranking-what-to-do-next)
- [FAQs](#faqs-website-not-showing-on-google)

## First, the 2-minute check: is your website on Google at all?

Open Google and type `site:` followed by your domain, with no space. For example:

`site:witlabs.in`

![site: search to check if a website is indexed on Google](/images/insights/website-not-showing-on-google-site-check.webp)

[Google's own help page](https://support.google.com/webmasters/answer/7474347) suggests this check: if you see results, your site is in Google's index. What you see tells you which problem you have:

| What you see | What it means | Go to |
| --- | --- | --- |
| No results at all | Google has not indexed your website | [Reasons 1 to 8](#9-reasons-your-website-is-not-showing-on-google-and-how-to-fix-each) |
| Your homepage shows, but other pages are missing | Google found the site but not every page | [Reasons 4](#4-google-cannot-find-your-pages) and [6](#6-google-sees-duplicate-pages) |
| All your pages show, but not when you search your service | You are indexed but not ranking | [Showing on Google but not ranking](#website-showing-on-google-but-not-ranking-what-to-do-next) |

## 9 reasons your website is not showing on Google (and how to fix each)

These reasons follow Google's own help page, [Why is my page missing from Google Search?](https://support.google.com/webmasters/answer/7474347), explained in plain words.

### 1. Your website is new

Google does not find a new website instantly. Google says crawling and indexing can take anywhere from a day or two to a few weeks. After you submit a sitemap or request indexing, Google suggests waiting at least a week before assuming something is wrong.

**Fix:** Add your site to Google Search Console and submit a sitemap ([steps below](#website-not-indexed-by-google-fix-it-with-google-search-console-step-by-step)). Then be patient.

### 2. A "noindex" setting is blocking Google

A [noindex tag](https://developers.google.com/search/docs/crawling-indexing/block-indexing) tells Google not to show a page. Developers often switch it on while building a site and forget to switch it off at launch. In WordPress, it is a single checkbox: Settings → Reading → "Discourage search engines from indexing this site".

**Fix:** Untick that box, or ask your developer to remove the noindex tag. Then request indexing.

### 3. Your robots.txt file blocks Google

[Robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro) is a small file that tells Google which pages it may visit. One wrong line can block your whole site.

**Fix:** Open yourdomain.com/robots.txt. If you see `Disallow: /` under `User-agent: *`, your whole site is blocked. Ask your developer to correct it.

![A robots.txt file that allows Google to crawl the whole website](/images/insights/website-not-showing-on-google-robots-txt.webp)

*A healthy robots.txt, like ours above, says `Allow: /` and points Google to the sitemap.*

### 4. Google cannot find your pages

Google finds pages by following links. A page that no other page links to is very hard for Google to find.

**Fix:** Submit a sitemap, link every important page from your homepage or menu, and get a few links from other websites, such as directories and your industry association.

### 5. Your site or page is password-protected

Google cannot see anything behind a login or a "coming soon" lock screen.

**Fix:** Remove the lock from pages you want on Google.

### 6. Google sees duplicate pages

If two pages are almost the same, Google picks one and shows only that one. This often happens with http and https versions, or with and without "www".

**Fix:** Pick one version of your domain, redirect the others to it with 301 redirects, and keep your page content unique. Google's guide to [duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) explains the options.

### 7. You moved domain or redesigned the site

A new domain, a redesign or a move to HTTPS can break old links if pages are not redirected properly. Google then loses track of your pages. If you are planning a redesign, ask about this before you [choose a website design company](/insights/website-design-company-bangalore-guide/).

**Fix:** Redirect every old page to its new address with 301 redirects, then submit a fresh sitemap. Google's [site move guide](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) has the full checklist.

### 8. Google has taken action against your site

If your site broke Google's [spam policies](https://developers.google.com/search/docs/essentials/spam-policies), it may have a manual action. If it was hacked, it may have a security issue. Both can hide your site. This is worth checking if you bought the domain secondhand.

**Fix:** In Search Console, check the [Manual Actions](https://support.google.com/webmasters/answer/9044175) and [Security Issues](https://support.google.com/webmasters/answer/9044101) reports, and follow the steps there.

### 9. Your site is on Google but ranks too low to find

Often the site is on Google, just on page 5 instead of page 1. Results can also differ by location and device, so what you see on your phone is not always what a customer sees.

**Fix:** See the [section on ranking below](#website-showing-on-google-but-not-ranking-what-to-do-next).

## Website not indexed by Google? Fix it with Google Search Console, step by step

[Google Search Console](https://search.google.com/search-console/about) is Google's free tool for website owners. It shows whether Google can see your site and lets you ask Google to visit it. Every business website should have it set up.

1. **Open Google Search Console.** Go to search.google.com/search-console and sign in with your business Google account.
2. **Add your website.** Choose "Domain" and type your domain, for example witlabs.in, without https or www.
3. **Verify that you own it.** Google gives you a short text record to add in your domain settings (GoDaddy, Hostinger, BigRock or wherever you bought the domain). Your web developer can do this in a few minutes. Google's [verification guide](https://support.google.com/webmasters/answer/9008080) covers every method.
4. **Submit your sitemap.** Go to [Sitemaps](https://support.google.com/webmasters/answer/7451001) and enter your sitemap address, usually yourdomain.com/sitemap.xml. Most hosting services and WordPress SEO plugins create one for you.
5. **Inspect your homepage.** Paste your homepage address into the [URL Inspection](https://support.google.com/webmasters/answer/9012289) bar at the top. It tells you if the page is indexed, and if not, why.
6. **Request indexing.** If the page is not indexed and nothing is blocking it, click "Request indexing". Do the same for your main service pages.
7. **Wait, then check again.** Give it at least a week. Then open the [Pages report](https://support.google.com/webmasters/answer/7440203) to see which pages are indexed and which are not.

![A website sitemap ready to submit in Google Search Console](/images/insights/website-not-showing-on-google-sitemap.webp)

## Website showing on Google but not ranking? What to do next

Being indexed means Google knows your page exists. Ranking means Google thinks it is one of the best answers for a search. These are different problems.

![Website on Google but not ranking: climbing from page 5 to page 1](/images/insights/website-not-showing-on-google-ranking.webp)

- **Search what your customers search.** Your business name will usually show. But do you show for "interior designer in Whitefield" or "dental clinic in Jayanagar"? That is the search that brings new customers.
- **Give each service its own page.** One page that lists everything ranks for nothing. Google's [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) explains why clear, specific pages help. A page for each main service, with its own title and heading, gives Google something specific to match. Our [services](/services/) are set up this way, one page per service.
- **Say where you are.** Put your area and city in your page titles, headings and contact page. Local customers search with an area name. For example, our [Wasat Constructions case study](/case-studies/wasat-constructions/) shows a Bangalore builder's site with a page for each service and project stories from the neighbourhoods it builds in.
- **Make it fast on mobile.** Most searches in India happen on a phone, and Google [ranks your site using its mobile version](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing). A slow site loses visitors even when it ranks. Test yours free on [PageSpeed Insights](https://pagespeed.web.dev/).
- **Set up your [Google Business Profile](https://www.google.com/business/).** For local searches, the map listing often shows above the website results. Our guide on [how to rank on Google Maps in Bangalore](/insights/how-to-rank-on-google-maps-bangalore/) covers this step by step.
- **Get other websites to link to you.** Directories, suppliers, industry associations and local news sites all help Google trust your site.
- **Give it time.** A new website can take months to rank for competitive searches. Steady improvement beats one big change. Be wary of anyone who promises a quick #1 spot: Google's own guide to [hiring an SEO](https://developers.google.com/search/docs/fundamentals/do-i-need-seo) says no one can guarantee it.
- **Need leads while you wait?** [Google Ads](https://ads.google.com/home/) can put you on page one from day one. Our [digital marketing service](/services/digital-marketing-agency-bangalore/) runs these for Bangalore businesses.

## Need help getting your website on Google?

[WitLabs](/) is a website and [SEO company based in Bengaluru](/services/seo-company-bangalore/). We fix websites that Google cannot see, and build [new ones](/services/website-design-bangalore/) with SEO set up from day one: Search Console, sitemap, page titles and Google Business Profile.

Every WitLabs website plan includes basic SEO setup, starting with the Basic Website plan at ₹11,999. From the Business Website plan (₹19,999), we also set up Google Search Console and your Google Business Profile, so your site is ready for Google at launch. See [all plans and prices](/pricing/#website-pricing).

Not sure why your website is missing from Google? Send us your website address on [WhatsApp at +91 91572 41575](https://wa.me/919157241575) or email [connect@witlabs.in](mailto:connect@witlabs.in). We will check whether Google can see it and tell you what is blocking it. Free, no obligation. You can also [send us a message](/contact/) or browse [our case studies](/case-studies/) first.

## FAQs: website not showing on Google

### How long does it take for a new website to show on Google?

Google says crawling and indexing can take from a day or two to a few weeks. Showing for your business name usually comes first. Ranking for competitive searches takes longer, often months.

### How do I check if my website is indexed by Google?

Search site:yourdomain.com on Google. If pages show up, they are indexed. For an exact answer on one page, use the URL Inspection tool in Google Search Console.

### Why is my website not showing on Google when I search my business name?

If even your name does not bring it up, your site is probably not indexed. Check for a noindex setting, a robots.txt block or a password lock, then submit it in Search Console.

### Can I pay Google to show my website?

You can pay for [Google Ads](https://ads.google.com/home/), which show with a "Sponsored" label. You cannot pay to rank higher in the normal results. Google explains the difference in [how search results differ from ads](https://support.google.com/google-ads/answer/1722080).

### Is Google Search Console free?

Yes. Google Search Console is completely free for any website owner.

### My website was on Google before but disappeared. Why?

Common causes are a redesign or domain change without redirects, a noindex tag added by mistake, a hacked site or a Google manual action. Check the Pages, Manual Actions and Security Issues reports in Search Console.

## Sources

- [Why is my page missing from Google Search?](https://support.google.com/webmasters/answer/7474347) – Search Console Help
- [Page indexing report](https://support.google.com/webmasters/answer/7440203) – Search Console Help
