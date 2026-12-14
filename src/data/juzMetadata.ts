export interface JuzInfo {
  juz: number;
  arabicName: string;
  urduName: string;
  startSurah: number;
  startAyah: number;
  startPage: number;
  endPage: number;
  surahRange: [number, number];
}

export const JUZ_LIST: JuzInfo[] = [
  { juz: 1, arabicName: 'الم', urduName: 'پہلا پارہ — الٓمّٓ', startSurah: 1, startAyah: 1, startPage: 1, endPage: 21, surahRange: [1, 2] },
  { juz: 2, arabicName: 'سيقول', urduName: 'دوسرا پارہ — سَيَقُولُ', startSurah: 2, startAyah: 142, startPage: 22, endPage: 41, surahRange: [2, 2] },
  { juz: 3, arabicName: 'تلك الرسل', urduName: 'تیسرا پارہ — تِلْكَ الرُّسُلُ', startSurah: 2, startAyah: 253, startPage: 42, endPage: 61, surahRange: [2, 3] },
  { juz: 4, arabicName: 'لن تنالوا', urduName: 'چوتھا پارہ — لَنْ تَنَالُوا', startSurah: 3, startAyah: 93, startPage: 62, endPage: 81, surahRange: [3, 4] },
  { juz: 5, arabicName: 'والمحصنات', urduName: 'پانچواں پارہ — وَالْمُحْصَنَاتُ', startSurah: 4, startAyah: 24, startPage: 82, endPage: 101, surahRange: [4, 4] },
  { juz: 6, arabicName: 'لا يحب الله', urduName: 'چھٹا پارہ — لَا يُحِبُّ اللَّهُ', startSurah: 4, startAyah: 148, startPage: 102, endPage: 121, surahRange: [4, 5] },
  { juz: 7, arabicName: 'وإذا سمعوا', urduName: 'ساتواں پارہ — وَإِذَا سَمِعُوا', startSurah: 5, startAyah: 82, startPage: 121, endPage: 141, surahRange: [5, 6] },
  { juz: 8, arabicName: 'ولو أننا', urduName: 'آٹھواں پارہ — وَلَوْ أَنَّنَا', startSurah: 6, startAyah: 111, startPage: 142, endPage: 161, surahRange: [6, 7] },
  { juz: 9, arabicName: 'قال الملأ', urduName: 'نواں پارہ — قَالَ الْمَلَأُ', startSurah: 7, startAyah: 88, startPage: 162, endPage: 181, surahRange: [7, 8] },
  { juz: 10, arabicName: 'واعلموا', urduName: 'دسواں پارہ — وَاعْلَمُوا', startSurah: 8, startAyah: 41, startPage: 182, endPage: 201, surahRange: [8, 9] },
  { juz: 11, arabicName: 'يعتذرون', urduName: 'گیارہواں پارہ — يَعْتَذِرُونَ', startSurah: 9, startAyah: 93, startPage: 201, endPage: 221, surahRange: [9, 11] },
  { juz: 12, arabicName: 'وما من دابة', urduName: 'بارہواں پارہ — وَمَا مِنْ دَابَّةٍ', startSurah: 11, startAyah: 6, startPage: 222, endPage: 241, surahRange: [11, 12] },
  { juz: 13, arabicName: 'وما أبرئ', urduName: 'تیرہواں پارہ — وَمَا أُبَرِّئُ', startSurah: 12, startAyah: 53, startPage: 242, endPage: 261, surahRange: [12, 14] },
  { juz: 14, arabicName: 'ربما', urduName: 'چودہواں پارہ — رُبَمَا', startSurah: 15, startAyah: 1, startPage: 262, endPage: 281, surahRange: [15, 16] },
  { juz: 15, arabicName: 'سبحان الذي', urduName: 'پندرہواں پارہ — سُبْحَانَ الَّذِي', startSurah: 17, startAyah: 1, startPage: 282, endPage: 301, surahRange: [17, 18] },
  { juz: 16, arabicName: 'قال ألم', urduName: 'سولہواں پارہ — قَالَ أَلَمْ', startSurah: 18, startAyah: 75, startPage: 302, endPage: 321, surahRange: [18, 20] },
  { juz: 17, arabicName: 'اقترب', urduName: 'سترہواں پارہ — اقْتَرَبَ', startSurah: 21, startAyah: 1, startPage: 322, endPage: 341, surahRange: [21, 22] },
  { juz: 18, arabicName: 'قد أفلح', urduName: 'اٹھارہواں پارہ — قَدْ أَفْلَحَ', startSurah: 23, startAyah: 1, startPage: 342, endPage: 361, surahRange: [23, 25] },
  { juz: 19, arabicName: 'وقال الذين', urduName: 'انیسواں پارہ — وَقَالَ الَّذِينَ', startSurah: 25, startAyah: 21, startPage: 362, endPage: 381, surahRange: [25, 27] },
  { juz: 20, arabicName: 'أمن خلق', urduName: 'بیسواں پارہ — أَمَّنْ خَلَقَ', startSurah: 27, startAyah: 56, startPage: 382, endPage: 401, surahRange: [27, 29] },
  { juz: 21, arabicName: 'اتل ما أوحي', urduName: 'اکیسواں پارہ — اتْلُ مَا أُوحِيَ', startSurah: 29, startAyah: 46, startPage: 402, endPage: 421, surahRange: [29, 33] },
  { juz: 22, arabicName: 'ومن يقنت', urduName: 'بائیسواں پارہ — وَمَنْ يَقْنُتْ', startSurah: 33, startAyah: 31, startPage: 422, endPage: 441, surahRange: [33, 36] },
  { juz: 23, arabicName: 'وما لي', urduName: 'تئیسواں پارہ — وَمَا لِيَ', startSurah: 36, startAyah: 28, startPage: 442, endPage: 461, surahRange: [36, 39] },
  { juz: 24, arabicName: 'فمن أظلم', urduName: 'چوبیسواں پارہ — فَمَنْ أَظْلَمُ', startSurah: 39, startAyah: 32, startPage: 462, endPage: 481, surahRange: [39, 41] },
  { juz: 25, arabicName: 'إليه يرد', urduName: 'پچیسواں پارہ — إِلَيْهِ يُرَدُّ', startSurah: 41, startAyah: 47, startPage: 482, endPage: 501, surahRange: [41, 45] },
  { juz: 26, arabicName: 'حم', urduName: 'چھبیسواں پارہ — حٓمٓ', startSurah: 46, startAyah: 1, startPage: 502, endPage: 521, surahRange: [46, 51] },
  { juz: 27, arabicName: 'قال فما خطبكم', urduName: 'ستائیسواں پارہ — قَالَ فَمَا خَطْبُكُمْ', startSurah: 51, startAyah: 31, startPage: 522, endPage: 541, surahRange: [51, 57] },
  { juz: 28, arabicName: 'قد سمع الله', urduName: 'اٹھائیسواں پارہ — قَدْ سَمِعَ اللَّهُ', startSurah: 58, startAyah: 1, startPage: 542, endPage: 561, surahRange: [58, 66] },
  { juz: 29, arabicName: 'تبارك الذي', urduName: 'انتیسواں پارہ — تَبَارَكَ الَّذِي', startSurah: 67, startAyah: 1, startPage: 562, endPage: 581, surahRange: [67, 77] },
  { juz: 30, arabicName: 'عم يتساءلون', urduName: 'تیسواں پارہ — عَمَّ يَتَسَاءَلُونَ', startSurah: 78, startAyah: 1, startPage: 582, endPage: 604, surahRange: [78, 114] },
];
