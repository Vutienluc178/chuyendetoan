
import { Subject, DifficultyLevel, QuestionType } from './types';

export const SUBJECTS = [
  Subject.MATH,
  Subject.PHYSICS,
  Subject.CHEMISTRY,
  Subject.BIOLOGY,
  Subject.INFORMATICS,
  Subject.SCIENCE,
  Subject.ENGLISH,
  Subject.LITERATURE,
  Subject.HISTORY,
  Subject.GEOGRAPHY,
  Subject.GDCD,
  Subject.CLASS_MEETING,
  Subject.LIFE_SKILLS,
  Subject.CAREER_GUIDANCE,
];

export const GRADES = [
  'Lớp 1', 'Lớp 2', 'Lớp 3', 'Lớp 4', 'Lớp 5',
  'Lớp 6', 'Lớp 7', 'Lớp 8', 'Lớp 9',
  'Lớp 10', 'Lớp 11', 'Lớp 12', 'Ôn thi THPT QG'
];

export const DIFFICULTY_LEVELS = [
  DifficultyLevel.VERY_EASY,
  DifficultyLevel.EASY,
  DifficultyLevel.MEDIUM,
  DifficultyLevel.HARD,
  DifficultyLevel.VERY_HARD,
];

export const QUESTION_TYPES = [
  QuestionType.MULTIPLE_CHOICE,
  QuestionType.TRUE_FALSE,
  QuestionType.ESSAY,
  QuestionType.MIXED,
];

export const SAMPLE_TOPICS = {
  [Subject.MATH]: ['Hàm số', 'Hình học không gian', 'Số phức', 'Tích phân', 'Xác suất thống kê'],
  [Subject.PHYSICS]: ['Dao động cơ', 'Sóng ánh sáng', 'Điện xoay chiều', 'Hạt nhân nguyên tử'],
  [Subject.CHEMISTRY]: ['Este - Lipit', 'Kim loại kiềm', 'Hóa học hữu cơ', 'Sự điện li'],
  [Subject.ENGLISH]: ['Tenses', 'Passive Voice', 'Conditional Sentences', 'Vocabulary: Environment'],
  [Subject.CLASS_MEETING]: ['Sơ kết thi đua tuần', 'Chủ điểm: Tôn sư trọng đạo', 'Văn hóa ứng xử học đường', 'Xây dựng kế hoạch cá nhân', 'An toàn giao thông'],
  [Subject.LIFE_SKILLS]: ['Kỹ năng quản lý thời gian', 'Phòng chống bạo lực học đường', 'Tư duy phản biện', 'Kỹ năng giao tiếp hiệu quả', 'Quản lý cảm xúc'],
  [Subject.CAREER_GUIDANCE]: ['Khám phá năng lực bản thân', 'Tìm hiểu thế giới nghề nghiệp', 'Xu hướng thị trường lao động', 'Lập kế hoạch nghề nghiệp', 'Kỹ năng phỏng vấn'],
};