// كل البيانات الأساسية في مكان واحد لتعديلها بسهولة
export const BOY_NAME = 'Ahmed'
export const GIRL_NAME = 'laila'
export const PASSWORD = 'Love'

// تاريخ بداية العداد: 28/5/2026
export const START_DATE = '2026-05-28T00:00:00'
export const START_DATE_DISPLAY = '28/5/2026'

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const HERO_BG = asset('images/photo-1.jpeg')
export const LOGIN_BG = asset('images/photo-4.jpeg')

export const PHOTOS = [
  { src: asset('images/photo-1.jpeg'), title: 'نبضك يا Ahmed' },
  { src: asset('images/photo-2.jpeg'), title: 'قصة حبنا معاك' },
  { src: asset('images/photo-3.jpeg'), title: 'أحلى لحظات معاك' },
  { src: asset('images/photo-4.jpeg'), title: 'سكة العمر معاك' },
]

export const MAIN_MESSAGE = [
  'حبيب قلبي وعيوني كل سنة ونت طيب يروحي كل سنة وأنت معايا ومنور حياتي عقبال سنين كتيره ونت بخير يحبيبي يارب واشوفك احسن حد ف الدنيا كلها',
  'انا مهما اقول عمري ما هوصف غلاوتك عندي كفايه لما بشوفك بحس ان انا بقيت كويسه ويومي ميكملش غير بيك عقبال سنين كتير ونت منور حياتي يحبيبي وربنا يهديك ويخليك ليا يارب',
  'بحبك ❤️🌍',
]
