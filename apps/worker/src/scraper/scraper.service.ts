// import {Injectable} from '@nestjs/common'
// import { text } from 'node:stream/consumers';
// import {chromium,Browser} from 'playwright'


// @Injectable()
// export class ScraperService{
//     private browser: Browser | null = null;

//     async init(){
//         if(!this.browser){
//             this.browser = await chromium.launch({
//             headless: true,
//             args: ['--no-sandbox', '--disable-setuid-sandbox']
//         });
//         }
//     }

//     // async scrape(url: string) {
//     //     await this.init();

//     //     if (!this.browser) {
//     //         throw new Error('Browser not initialized');
//     //     }

//     //     const page = await this.browser.newPage();

//     //     try {
//     //         await page.goto(url, { waitUntil: 'domcontentloaded' });
//     //         const title = await page.title();
//     //         return { title };
//     //     } finally {
//     //         await page.close();
//     //     }
//     // }


//     async scrape(url:string){
//         await this.init();

//         if(!this.browser){
//             throw new Error('Browser not initialized');
//         }

//         const page=await this.browser.newPage();
//         const browser = await chromium.launch();

//         try{
//             await page.goto(url,{waitUntil:'domcontentloaded'});

//             const title=await page.title();

//             const description = await page
//                 .$eval('meta[name="description"]', el =>
//                     el.getAttribute('content')
//                 )
//                 .catch(() => null);

//             // const headings=await page.$$eval('h1','h2',els=>
//             //     els.map(el=>el.textContent?.trim()).filter(Boolean)
//             // )

//             const headings = await page.$$eval('h1, h2', (els: Element[]) =>
//                 els
//                     .map(el => el.textContent?.trim())
//                     .filter((text): text is string => Boolean(text))
//                 );

//             const paragraphs=await page.$$eval('p',els=>
//                 els.map(el=>el.textContent?.trim()).filter(Boolean)
//             )

//             const links=await page.$$eval('a',anchors=>
//                 anchors.map(a=>({
//                     text:a.textContent?.trim(),
//                     href:a.href
//                 }))
//             )

//             return {
//                 url,
//                 title,
//                 description,
//                 headings,
//                 paragraphs,
//                 linksCount:links.length,
//                 links
//             }
//         }
//         finally{
//             await page.close();
//             await browser.close();
//         }
//     }
// }



import { Injectable } from '@nestjs/common';
import { BrowserService } from './browser.service';

@Injectable()
export class ScraperService {
  constructor(private browserService: BrowserService) {}

  async scrape(url: string) {
    const browser = await this.browserService.getBrowser();
    const page = await browser.newPage();

    try {
      await page.goto(url, { waitUntil: 'domcontentloaded' });

      const title = await page.title();

      const description = await page
        .$eval('meta[name="description"]', el =>
          el.getAttribute('content')
        )
        .catch(() => null);

      const headings = await page.$$eval('h1, h2', els =>
        els.map(el => el.textContent?.trim()).filter(Boolean)
      );

      const paragraphs = await page.$$eval('p', els =>
        els.map(el => el.textContent?.trim()).filter(Boolean)
      );

      const links = await page.$$eval('a', anchors =>
        anchors.map(a => ({
          text: a.textContent?.trim(),
          href: a.href,
        }))
      );

      return {
        url,
        title,
        description,
        headings,
        paragraphs,
        linksCount: links.length,
        links,
      };
    } catch (error) {
      // If browser crashes, reset it
      await this.browserService.resetBrowser();
      throw error;
    } finally {
      await page.close();
    }
  }
}