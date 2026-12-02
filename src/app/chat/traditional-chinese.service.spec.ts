import { TestBed } from '@angular/core/testing';
import { TraditionalChineseService } from './traditional-chinese.service';

describe('TraditionalChineseService', () => {
  let service: TraditionalChineseService;

  beforeEach(() => {
    service = TestBed.inject(TraditionalChineseService);
  });

  it('converts Simplified Chinese to Taiwan Traditional Chinese', async () => {
    await service.prepare();

    expect(service.convert('云端软件与数据库')).toBe('雲端軟體與資料庫');
  });

  it('converts replies for Traditional Chinese questions', () => {
    expect(service.shouldConvertReply('請說明這個專案的雲端架構', 'en')).toBeTrue();
  });

  it('converts replies for Simplified Chinese questions', () => {
    expect(service.shouldConvertReply('请说明这个项目的云端架构', 'en')).toBeTrue();
  });

  it('does not convert replies for English questions', () => {
    expect(service.shouldConvertReply('What is William experienced with?', 'en')).toBeFalse();
  });

  it('does not convert replies for Japanese questions on the zh-TW site', () => {
    expect(service.shouldConvertReply('このプロジェクトについて教えてください', 'zh-TW')).toBeFalse();
  });

  it('does not convert Japanese replies that contain Han characters', async () => {
    await service.prepare();
    const reply = '経験は雲のインフラです。';

    expect(service.convert(reply)).toBe(reply);
  });

  it('converts replies for English questions when the site language is zh-TW', () => {
    expect(service.shouldConvertReply('What is William experienced with?', 'zh-TW')).toBeTrue();
  });
});
