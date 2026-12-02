import { Injectable } from '@angular/core';
import { Language } from '../i18n/language';
import type { ConverterFunction } from 'opencc-js/core';

const CHINESE_CHARACTER = /\p{Script=Han}/u;
/** Japanese and Korean text shares Han characters with Chinese but must not be converted. */
const JAPANESE_OR_KOREAN = /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;

@Injectable({ providedIn: 'root' })
export class TraditionalChineseService {
  private converter?: ConverterFunction;
  private loading?: Promise<ConverterFunction>;

  /** Replies are Taiwan Traditional Chinese for Chinese questions and on the zh-TW site. */
  shouldConvertReply(userMessage: string, language: Language): boolean {
    if (JAPANESE_OR_KOREAN.test(userMessage)) {
      return false;
    }
    return language === 'zh-TW' || CHINESE_CHARACTER.test(userMessage);
  }

  /**
   * Loads the OpenCC dictionaries on demand so the initial bundle stays small.
   * The dictionaries are only fetched once per session.
   */
  async prepare(): Promise<void> {
    if (this.converter) {
      return;
    }

    this.loading ??= this.createConverter();
    this.converter = await this.loading;
  }

  /** Returns the input unchanged when the dictionaries are not loaded yet or the text is Japanese or Korean. */
  convert(value: string): string {
    if (!this.converter || JAPANESE_OR_KOREAN.test(value)) {
      return value;
    }
    return this.converter(value);
  }

  private async createConverter(): Promise<ConverterFunction> {
    // 'twp' also converts Mainland vocabulary into Taiwanese usage,
    // for example 軟件 -> 軟體 and 數據庫 -> 資料庫.
    const [{ ConverterFactory }, fromCn, toTwp] = await Promise.all([
      import('opencc-js/core'),
      import('opencc-js/from/cn'),
      import('opencc-js/to/twp')
    ]);

    return ConverterFactory(...fromCn.default, ...toTwp.default);
  }
}
