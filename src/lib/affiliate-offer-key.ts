// アフィリエイトリンクの種類を URL から決める。
// GA4 の affiliate_click の ad_key(data-ad-key)に入れ、Prime Student と Kindle Unlimited などを見分ける。
export function affiliateOfferKey(url: string): string | undefined {
  if (url.includes('amazonprime/student')) return 'prime-student';
  if (url.includes('kindle') || (url.includes('amazon') && url.includes('digital-text'))) return 'kindle-unlimited';
  if (/amazon\.co\.jp\/s[/?]/.test(url)) return 'amazon-search';
  if (/amazon\.(co\.jp|com)\/(dp|gp\/product)\//.test(url)) return 'amazon-item';
  if (url.includes('af.moshimo.com') || url.includes('rakuten.co.jp')) return 'rakuten';
  return undefined;
}
