// Languages, category labels, UI strings, and language detection.

export const LANGS = ['ko', 'ja', 'en', 'ru'];
export const LANG_LABEL = { ko: '한국어', ja: '日本語', en: 'EN', ru: 'RU' };
// BCP-47 locales for the og:locale tag.
export const OG_LOCALE = { ko: 'ko_KR', ja: 'ja_JP', en: 'en_US', ru: 'ru_RU' };

// Category keys mirror JoongAng's GNB order (정치 경제 사회 국제 문화 스포츠 ...),
// with 연예 and IT added since 카더라 lives on gossip.
export const CATS = ['politics', 'economy', 'society', 'world', 'culture', 'sports', 'entertainment', 'tech'];

export const CAT_LABEL = {
  ko: { politics: '정치', economy: '경제', society: '사회', world: '국제', culture: '문화', sports: '스포츠', entertainment: '연예', tech: 'IT' },
  ja: { politics: '政治', economy: '経済', society: '社会', world: '国際', culture: '文化', sports: 'スポーツ', entertainment: '芸能', tech: 'IT' },
  en: { politics: 'Politics', economy: 'Economy', society: 'Society', world: 'World', culture: 'Culture', sports: 'Sports', entertainment: 'Showbiz', tech: 'Tech' },
  ru: { politics: 'Политика', economy: 'Экономика', society: 'Общество', world: 'Мир', culture: 'Культура', sports: 'Спорт', entertainment: 'Шоу-бизнес', tech: 'IT' },
};
export const catLabel = (cat, lang) => (CAT_LABEL[lang] || CAT_LABEL.ko)[cat] || cat;

export const T = {
  ko: {
    tagline: '출처는 중요하지 않습니다',
    write: '기사 쓰기',
    rankTitle: '실시간 랭킹',
    tabHot: '많이 본', tabComments: '댓글 많은',
    sortHot: '인기순', sortNew: '최신순',
    regionAll: '전체', regionMine: '우리 동네',
    recommend: '추천', bury: '비추천',
    comments: '댓글', addComment: '댓글 쓰기', cName: '이름', cBody: '카더라에 한마디...', cSubmit: '등록',
    reporterSuffix: '기자', published: '입력', views: '조회',
    disclaimer: '이 사이트는 패러디용 가짜 기사 사이트이며, 본 기사는 출처가 확인되지 않은 ‘카더라’입니다. 사실이 아닐 수 있으니 재미로만 봐주세요.',
    writeTitle: '기사 작성',
    enhance: '전문적으로 다듬기', enhancing: '다듬는 중...', enhanceUndo: '되돌리기', enhanceErr: '다듬기에 실패했어요. 잠시 후 다시 시도해주세요.', enhanceShort: '내용을 조금 더 쓴 뒤 눌러주세요',
    fTitle: '제목', fTitlePh: '헤드라인을 입력하세요',
    fReporter: '기자 이름', fReporterPh: '예) 홍길동',
    fCategory: '분류', fImage: '사진 (선택)',
    upChoose: '이미지 올리기', upHint: '클릭 · 드래그 · 붙여넣기', upRemove: '제거', upBusy: '올리는 중...', upErr: '이미지를 올릴 수 없어요',
    fBody: '내용', fBodyPh: '카더라를 풀어보세요. 최소 100자.',
    fBodyHint: '최소 100자', submit: '기사 등록', submitting: '등록 중...',
    needMore: (n) => `${n}자 더 입력하세요`, ready: '등록 가능',
    empty: '아직 카더라가 없습니다. 첫 소식을 전해보세요.',
    backToList: '← 목록으로', notFound: '사라진 카더라입니다.', locale: 'ko-KR',
  },
  ja: {
    tagline: '情報源は重要ではありません',
    write: '記事を書く',
    rankTitle: 'リアルタイムランキング',
    tabHot: 'よく読まれた', tabComments: 'コメント多い',
    sortHot: '人気順', sortNew: '新着順',
    regionAll: '全体', regionMine: '私の地域',
    recommend: '高評価', bury: '低評価',
    comments: 'コメント', addComment: 'コメントする', cName: '名前', cBody: 'ひとこと...', cSubmit: '投稿',
    reporterSuffix: '記者', published: '入力', views: '閲覧',
    disclaimer: 'このサイトはパロディの偽ニュースサイトで、本記事は出典不明の「ウワサ」です。事実ではない可能性があるので、娯楽としてお楽しみください。',
    writeTitle: '記事を書く',
    enhance: 'プロ仕様に整える', enhancing: '整えています...', enhanceUndo: '元に戻す', enhanceErr: '整形に失敗しました。後でもう一度お試しください。', enhanceShort: 'もう少し書いてから押してください',
    fTitle: '見出し', fTitlePh: '見出しを入力してください',
    fReporter: '記者名', fReporterPh: '例）山田 太郎',
    fCategory: 'カテゴリ', fImage: '写真（任意）',
    upChoose: '画像をアップロード', upHint: 'クリック・ドラッグ・貼り付け', upRemove: '削除', upBusy: 'アップロード中...', upErr: '画像をアップロードできません',
    fBody: '本文', fBodyPh: 'ウワサを書いてください。100文字以上。',
    fBodyHint: '100文字以上', submit: '記事を投稿', submitting: '投稿中...',
    needMore: (n) => `あと${n}文字`, ready: '投稿できます',
    empty: 'まだウワサがありません。最初の一報をどうぞ。',
    backToList: '← 一覧へ', notFound: '消えたウワサです。', locale: 'ja-JP',
  },
  en: {
    tagline: 'No sources. Just trust me, bro.',
    write: 'Write article',
    rankTitle: 'Live ranking',
    tabHot: 'Most read', tabComments: 'Most talked',
    sortHot: 'Hot', sortNew: 'Newest',
    regionAll: 'All', regionMine: 'My area',
    recommend: 'Up', bury: 'Down',
    comments: 'Comments', addComment: 'Add a comment', cName: 'Name', cBody: 'Say something...', cSubmit: 'Post',
    reporterSuffix: 'reporter', published: 'Posted', views: 'views',
    disclaimer: 'This is a parody fake-news site, and this story is an unverified rumor (a “trust me, bro”). It may be false, so read it just for fun.',
    writeTitle: 'Write article',
    enhance: 'Make it professional', enhancing: 'Polishing...', enhanceUndo: 'Undo', enhanceErr: 'Could not polish the text. Try again in a moment.', enhanceShort: 'Write a bit more first',
    fTitle: 'Headline', fTitlePh: 'Enter a headline',
    fReporter: 'Reporter name', fReporterPh: 'e.g. Alex Kim',
    fCategory: 'Category', fImage: 'Photo (optional)',
    upChoose: 'Upload an image', upHint: 'Click, drag, or paste', upRemove: 'Remove', upBusy: 'Uploading...', upErr: 'Could not upload the image',
    fBody: 'Body', fBodyPh: 'Spill the rumor. At least 100 characters.',
    fBodyHint: 'min 100 chars', submit: 'Publish', submitting: 'Publishing...',
    needMore: (n) => `${n} more characters`, ready: 'Ready to publish',
    empty: 'No rumors yet. Be the first to break one.',
    backToList: '← Back', notFound: 'This rumor is gone.', locale: 'en-US',
  },
  ru: {
    tagline: 'Источники не важны',
    write: 'Написать статью',
    rankTitle: 'Рейтинг',
    tabHot: 'Читают', tabComments: 'Обсуждают',
    sortHot: 'Популярное', sortNew: 'Новое',
    regionAll: 'Все', regionMine: 'Мой регион',
    recommend: 'За', bury: 'Против',
    comments: 'Комментарии', addComment: 'Комментировать', cName: 'Имя', cBody: 'Скажите что-нибудь...', cSubmit: 'Отправить',
    reporterSuffix: 'корр.', published: 'Опубликовано', views: 'просмотров',
    disclaimer: 'Это пародийный сайт фейковых новостей, а эта заметка является непроверенным слухом («trust me, bro»). Может быть неправдой, читайте ради развлечения.',
    writeTitle: 'Написать статью',
    enhance: 'Сделать профессиональным', enhancing: 'Обработка...', enhanceUndo: 'Отменить', enhanceErr: 'Не удалось обработать текст. Попробуйте позже.', enhanceShort: 'Сначала напишите немного больше',
    fTitle: 'Заголовок', fTitlePh: 'Введите заголовок',
    fReporter: 'Имя корреспондента', fReporterPh: 'напр. Иван Ким',
    fCategory: 'Рубрика', fImage: 'Фото (необязательно)',
    upChoose: 'Загрузить изображение', upHint: 'Клик, перетаскивание или вставка', upRemove: 'Удалить', upBusy: 'Загрузка...', upErr: 'Не удалось загрузить изображение',
    fBody: 'Текст', fBodyPh: 'Расскажите слух. Минимум 100 символов.',
    fBodyHint: 'мин. 100 символов', submit: 'Опубликовать', submitting: 'Публикация...',
    needMore: (n) => `ещё ${n} символов`, ready: 'Готово к публикации',
    empty: 'Слухов пока нет. Будьте первым.',
    backToList: '← Назад', notFound: 'Этот слух исчез.', locale: 'ru-RU',
  },
};

export const t = (lang) => T[lang] || T.en;
export const pickLang = (v) => (LANGS.includes(v) ? v : 'en');

// Classify a story by its dominant script so it lands on the right language page.
// Kana is unique to Japanese and Hangul unique to Korean, so their mere presence
// is decisive; Latin/Cyrillic are compared by count.
export function detectLang(text) {
  const s = String(text || '');
  const ja = (s.match(/[\u3040-\u309f\u30a0-\u30ff]/g) || []).length; // hiragana + katakana
  const ko = (s.match(/[\uac00-\ud7a3]/g) || []).length;
  const ru = (s.match(/[\u0400-\u04ff]/g) || []).length;
  const la = (s.match(/[a-zA-Z]/g) || []).length;
  if (ja > 0 && ja >= ko) return 'ja';
  if (ko > 0 && ko >= ru && ko >= la) return 'ko';
  if (ru > 0 && ru >= la) return 'ru';
  return 'en';
}

// Flag emoji from an ISO country code (for the byline region tag).
export function flag(cc) {
  if (!/^[A-Za-z]{2}$/.test(cc || '')) return '🏳️';
  return String.fromCodePoint(...[...cc.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));
}
