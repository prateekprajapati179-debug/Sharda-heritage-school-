export const SCHOOL_IMAGES = {
  campusHero: '/src/assets/images/school_campus_hero_1798620637714.jpg',
  classroomSmart: '/src/assets/images/school_classroom_smart_1798620640325.jpg',
  scienceLab: '/src/assets/images/school_science_lab_1798620639657.jpg',
  library: '/src/assets/images/school_library_1798620642143.jpg',
  sportsGround: '/src/assets/images/school_sports_ground_1798620640476.jpg',
  principalPortrait: '/src/assets/images/school_principal_portrait_1798620639620.jpg',
} as const;

export const CURATED_ASSET_OPTIONS = [
  { label: 'Main Campus Facade', url: SCHOOL_IMAGES.campusHero },
  { label: 'Smart Classroom', url: SCHOOL_IMAGES.classroomSmart },
  { label: 'Science Laboratory', url: SCHOOL_IMAGES.scienceLab },
  { label: 'Central Library', url: SCHOOL_IMAGES.library },
  { label: 'Sports Ground & Track', url: SCHOOL_IMAGES.sportsGround },
  { label: 'Principal Portrait', url: SCHOOL_IMAGES.principalPortrait },
];
