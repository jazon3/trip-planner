// Local civil dates for the illustrations. No clock, timezone conversion or network requests.
// Use holidaysFor("2026-09-25") to get ["midautumn"]. The first key sets the main scene.
export const holidayNames = Object.freeze({
  newyear: "New Year's Day",
  valentines: "Valentine's Day",
  lunar: "Lunar New Year",
  lantern: "Lantern Festival",
  qingming: "Qingming Festival",
  easter: "Easter Sunday",
  earth: "Earth Day",
  mother: "Mother's Day",
  dragon: "Dragon Boat Festival",
  father: "Father's Day",
  handover: "HKSAR Establishment Day",
  qixi: "Qixi Festival",
  midautumn: "Mid-Autumn Festival",
  national: "National Day",
  chungyeung: "Chung Yeung Festival",
  halloween: "Halloween",
  solstice: "Winter Solstice",
  eve: "Christmas Eve",
  christmas: "Christmas Day",
  boxing: "Boxing Day",
  countdown: "New Year's Eve",
  leap: "Leap Day"
})

const fixed = {
  '0101': 'newyear', '0214': 'valentines', '0229': 'leap',
  '0422': 'earth', '0701': 'handover', '1001': 'national',
  '1031': 'halloween', '1224': 'eve', '1225': 'christmas',
  '1226': 'boxing', '1231': 'countdown'
}

// Hong Kong Observatory Gregorian-lunar tables, 2000–2050 inclusive.
// https://www.hko.gov.hk/en/gts/time/conversion1_text.htm
// Each row gives MMDD for lunar 1/1, Qingming, lunar 5/5, 7/7, 8/15, 9/9 and winter solstice.
// Use the regular lunar month even when its number occurs twice.
const firstYear = 2000
const hkDates = [
  '0205 0404 0606 0806 0912 1006 1221', // 2000
  '0124 0405 0625 0825 1001 1025 1222', // 2001
  '0212 0405 0615 0815 0921 1014 1222', // 2002
  '0201 0405 0604 0804 0911 1004 1222', // 2003
  '0122 0404 0622 0822 0928 1022 1221', // 2004
  '0209 0405 0611 0811 0918 1011 1222', // 2005
  '0129 0405 0531 0731 1006 1030 1222', // 2006
  '0218 0405 0619 0819 0925 1019 1222', // 2007
  '0207 0404 0608 0807 0914 1007 1221', // 2008
  '0126 0404 0528 0826 1003 1026 1222', // 2009
  '0214 0405 0616 0816 0922 1016 1222', // 2010
  '0203 0405 0606 0806 0912 1005 1222', // 2011
  '0123 0404 0623 0823 0930 1023 1221', // 2012
  '0210 0404 0612 0813 0919 1013 1222', // 2013
  '0131 0405 0602 0802 0908 1002 1222', // 2014
  '0219 0405 0620 0820 0927 1021 1222', // 2015
  '0208 0404 0609 0809 0915 1009 1221', // 2016
  '0128 0404 0530 0828 1004 1028 1222', // 2017
  '0216 0405 0618 0817 0924 1017 1222', // 2018
  '0205 0405 0607 0807 0913 1007 1222', // 2019
  '0125 0404 0625 0825 1001 1025 1221', // 2020
  '0212 0404 0614 0814 0921 1014 1221', // 2021
  '0201 0405 0603 0804 0910 1004 1222', // 2022
  '0122 0405 0622 0822 0929 1023 1222', // 2023
  '0210 0404 0610 0810 0917 1011 1221', // 2024
  '0129 0404 0531 0829 1006 1029 1221', // 2025
  '0217 0405 0619 0819 0925 1018 1222', // 2026
  '0206 0405 0609 0808 0915 1008 1222', // 2027
  '0126 0404 0528 0826 1003 1026 1221', // 2028
  '0213 0404 0616 0816 0922 1016 1221', // 2029
  '0203 0405 0605 0805 0912 1005 1222', // 2030
  '0123 0405 0624 0824 1001 1024 1222', // 2031
  '0211 0404 0612 0812 0919 1012 1221', // 2032
  '0131 0404 0601 0801 0908 1001 1221', // 2033
  '0219 0405 0620 0820 0927 1020 1222', // 2034
  '0208 0405 0610 0810 0916 1009 1222', // 2035
  '0128 0404 0530 0828 1004 1027 1221', // 2036
  '0215 0404 0618 0817 0924 1017 1221', // 2037
  '0204 0405 0607 0807 0913 1007 1222', // 2038
  '0124 0405 0527 0826 1002 1026 1222', // 2039
  '0212 0404 0614 0814 0920 1014 1221', // 2040
  '0201 0404 0603 0803 0910 1003 1221', // 2041
  '0122 0404 0622 0822 0928 1022 1222', // 2042
  '0210 0405 0611 0811 0917 1011 1222', // 2043
  '0130 0404 0531 0731 1005 1029 1221', // 2044
  '0217 0404 0619 0819 0925 1018 1221', // 2045
  '0206 0404 0608 0808 0915 1008 1222', // 2046
  '0126 0405 0529 0827 1004 1027 1222', // 2047
  '0214 0404 0615 0816 0922 1016 1221', // 2048
  '0202 0404 0604 0805 0911 1005 1221', // 2049
  '0123 0404 0623 0823 0930 1024 1222', // 2050
]

// Gregorian Easter Sunday using the Meeus/Jones/Butcher computus. Returns month × 100 + day.
function easter(year) {
  const f = Math.floor
  const a = year % 19, b = f(year / 100), c = year % 100
  const h = (19*a + b - f(b/4) - f((b - f((b+8)/25) + 1)/3) + 15) % 30
  const l = (32 + 2*(b%4) + 2*f(c/4) - h - c%4) % 7
  const n = h + l - 7*f((a + 11*h + 22*l)/451) + 114
  return 100*f(n/31) + n%31 + 1
}

/** Map a local YYYY-MM-DD to all matching celebrations. Malformed dates return an empty list. */
export function holidaysFor(iso) {
  if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return []
  // UTC is used for calendar arithmetic only. The supplied civil day never shifts.
  const date = new Date(iso + 'T00:00:00Z')
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0,10) !== iso) return []
  const year = date.getUTCFullYear(), month = date.getUTCMonth()+1, day = date.getUTCDate()
  const mmdd = iso.slice(5,7) + iso.slice(8)
  const hits = []
  const row = hkDates[year-firstYear]
  if (row) {
    const [spring, qingming, dragon, qixi, moon, hill, winter] = row.split(' ')
    const age = (date.getTime() - Date.UTC(year,+spring.slice(0,2)-1,+spring.slice(2))) / 86400000
    if (age >= 0 && age < 3) hits.push('lunar')
    if (age === 14) hits.push('lantern')
    if (mmdd === qingming) hits.push('qingming')
    if (mmdd === dragon) hits.push('dragon')
    if (mmdd === qixi) hits.push('qixi')
    if (mmdd === moon) hits.push('midautumn')
    if (mmdd === hill) hits.push('chungyeung')
    if (mmdd === winter) hits.push('solstice')
  }
  // Keep every applicable label when dates coincide. HK festivals have visual priority.
  if (fixed[mmdd]) hits.push(fixed[mmdd])
  if (date.getUTCDay() === 0) {
    if (month === 5 && day >= 8 && day <= 14) hits.push('mother')
    if (month === 6 && day >= 15 && day <= 21) hits.push('father')
    if ((month === 3 || month === 4) && month*100 + day === easter(year)) hits.push('easter')
  }
  return hits
}
