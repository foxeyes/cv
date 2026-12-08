import fs from 'fs';
import os from 'os';
import path from 'path';
import { pathToFileURL } from 'url';
import puppeteer from 'puppeteer';
import { uilib } from '../src/static-pages/uilib/uilib.js';

export let projectUrl = pathToFileURL('./').href;
export let styles = uilib(new URL('./src/static-pages/copy-fonts/', projectUrl).href);

/**
 * Opens generated documents from disk, so they can load local fonts and ES modules.
 */
export async function createPageRenderer() {
  let tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cv-render-'));
  let browser = await puppeteer.launch({
    args: [
      '--allow-file-access-from-files',
    ],
  });

  return {
    /**
     * @param {String} name temporary file name
     * @param {String} html
     * @param {(page: import('puppeteer').Page) => Promise<void>} [prepare] runs before the document loads
     */
    async open(name, html, prepare) {
      let htmlPath = path.join(tmpDir, name);
      fs.writeFileSync(htmlPath, html);
      let page = await browser.newPage();
      await prepare?.(page);
      await page.goto(pathToFileURL(htmlPath).href, {
        waitUntil: 'load',
      });
      await page.evaluate(() => document.fonts.ready);
      return page;
    },

    async close() {
      await browser.close();
      fs.rmSync(tmpDir, {
        recursive: true,
      });
    },
  };
}
