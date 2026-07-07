export type ActivityType = 'work' | 'study' | 'sass' | 'mentoring' | 'linkedin' | 'english' | 'gym' | 'off';

export interface Block {
  id: string;
  time: string;
  startHour: number;
  endHour: number;
  activity: string | null;
  type: ActivityType;
}

export type WeekDay = 'mon' | 'tue' | 'wed' | 'thu' | 'fri';
export type WeekSchedule = Record<WeekDay, Block[]>;

function b(id: string, time: string, start: number, end: number, activity: string | null, type: ActivityType): Block {
  return { id, time, startHour: start, endHour: end, activity, type };
}

// Week 1: July 6–10
export const week1: WeekSchedule = {
  mon: [
    b('07-08', '07:00 – 08:00', 7, 8, 'Sass (Benchmark)', 'sass'),
    b('08-09', '08:00 – 09:00', 8, 9, 'Trabalho', 'work'),
    b('09-18', '09:00 – 18:30', 9, 18.5, 'Trabalho', 'work'),
    b('19-20', '19:00 – 20:00', 19, 20, 'Mentoria', 'mentoring'),
    b('20-21', '20:00 – 21:00', 20, 21, 'LinkedIn', 'linkedin'),
    b('21-22', '21:00 – 22:00', 21, 22, 'LinkedIn', 'linkedin'),
    b('22-23', '22:00 – 23:30', 22, 23.5, null, 'off'),
  ],
  tue: [
    b('07-08', '07:00 – 08:00', 7, 8, null, 'off'),
    b('08-09', '08:00 – 09:00', 8, 9, null, 'off'),
    b('09-18', '09:00 – 18:30', 9, 18.5, 'Trabalho', 'work'),
    b('19-20', '19:00 – 20:00', 19, 20, null, 'off'),
    b('20-21', '20:00 – 21:00', 20, 21, null, 'off'),
    b('21-22', '21:00 – 22:00', 21, 22, null, 'off'),
    b('22-23', '22:00 – 23:30', 22, 23.5, null, 'off'),
  ],
  wed: [
    b('07-08', '07:00 – 08:00', 7, 8, 'Sass (Benchmark)', 'sass'),
    b('08-09', '08:00 – 09:00', 8, 9, null, 'off'),
    b('09-18', '09:00 – 18:30', 9, 18.5, 'Trabalho', 'work'),
    b('19-20', '19:00 – 20:00', 19, 20, 'Academia', 'gym'),
    b('20-21', '20:00 – 21:00', 20, 21, 'Academia', 'gym'),
    b('21-22', '21:00 – 22:00', 21, 22, null, 'off'),
    b('22-23', '22:00 – 23:30', 22, 23.5, null, 'off'),
  ],
  thu: [
    b('07-08', '07:00 – 08:00', 7, 8, null, 'off'),
    b('08-09', '08:00 – 09:00', 8, 9, 'Inglês', 'english'),
    b('09-18', '09:00 – 18:30', 9, 18.5, 'Trabalho', 'work'),
    b('19-20', '19:00 – 20:00', 19, 20, 'Inglês', 'english'),
    b('20-21', '20:00 – 21:00', 20, 21, 'Inglês', 'english'),
    b('21-22', '21:00 – 22:00', 21, 22, 'Inglês', 'english'),
    b('22-23', '22:00 – 23:30', 22, 23.5, null, 'off'),
  ],
  fri: [
    b('07-08', '07:00 – 08:00', 7, 8, null, 'off'),
    b('08-09', '08:00 – 09:00', 8, 9, 'Inglês', 'english'),
    b('09-18', '09:00 – 18:30', 9, 18.5, 'Trabalho', 'work'),
    b('19-20', '19:00 – 20:00', 19, 20, 'Academia', 'gym'),
    b('20-21', '20:00 – 21:00', 20, 21, 'Academia', 'gym'),
    b('21-22', '21:00 – 22:00', 21, 22, null, 'off'),
    b('22-23', '22:00 – 23:30', 22, 23.5, null, 'off'),
  ],
};

// Weeks 2–4: July 13–31
export const week2to4: WeekSchedule = {
  mon: [
    b('07-08', '07:00 – 08:00', 7, 8, 'Sass (Benchmark)', 'sass'),
    b('08-09', '08:00 – 09:00', 8, 9, 'Trabalho', 'work'),
    b('09-18', '09:00 – 18:30', 9, 18.5, 'Trabalho', 'work'),
    b('19-20', '19:00 – 20:00', 19, 20, 'Mentoria', 'mentoring'),
    b('20-21', '20:00 – 21:00', 20, 21, 'LinkedIn', 'linkedin'),
    b('21-22', '21:00 – 22:00', 21, 22, 'LinkedIn', 'linkedin'),
    b('22-23', '22:00 – 23:30', 22, 23.5, null, 'off'),
  ],
  tue: [
    b('07-08', '07:00 – 08:00', 7, 8, 'Sass (Benchmark)', 'sass'),
    b('08-09', '08:00 – 09:00', 8, 9, 'Sass (Benchmark)', 'sass'),
    b('09-18', '09:00 – 18:30', 9, 18.5, 'Trabalho', 'work'),
    b('19-20', '19:00 – 20:00', 19, 20, 'Mentoria', 'mentoring'),
    b('20-21', '20:00 – 21:00', 20, 21, 'LinkedIn', 'linkedin'),
    b('21-22', '21:00 – 22:00', 21, 22, 'LinkedIn', 'linkedin'),
    b('22-23', '22:00 – 23:30', 22, 23.5, null, 'off'),
  ],
  wed: [
    b('07-08', '07:00 – 08:00', 7, 8, 'AWS Certificado – Estudo', 'study'),
    b('08-09', '08:00 – 09:00', 8, 9, null, 'off'),
    b('09-18', '09:00 – 18:30', 9, 18.5, 'Trabalho', 'work'),
    b('19-20', '19:00 – 20:00', 19, 20, 'AWS Certificado – Estudo', 'study'),
    b('20-21', '20:00 – 21:00', 20, 21, 'AWS Certificado – Estudo', 'study'),
    b('21-22', '21:00 – 22:00', 21, 22, 'AWS Certificado – Estudo', 'study'),
    b('22-23', '22:00 – 23:30', 22, 23.5, null, 'off'),
  ],
  thu: [
    b('07-08', '07:00 – 08:00', 7, 8, null, 'off'),
    b('08-09', '08:00 – 09:00', 8, 9, 'Inglês', 'english'),
    b('09-18', '09:00 – 18:30', 9, 18.5, 'Trabalho', 'work'),
    b('19-20', '19:00 – 20:00', 19, 20, 'Inglês', 'english'),
    b('20-21', '20:00 – 21:00', 20, 21, 'Inglês', 'english'),
    b('21-22', '21:00 – 22:00', 21, 22, 'Inglês', 'english'),
    b('22-23', '22:00 – 23:30', 22, 23.5, null, 'off'),
  ],
  fri: [
    b('07-08', '07:00 – 08:00', 7, 8, 'AWS Certificado – Estudo', 'study'),
    b('08-09', '08:00 – 09:00', 8, 9, 'Inglês', 'english'),
    b('09-18', '09:00 – 18:30', 9, 18.5, 'Trabalho', 'work'),
    b('19-20', '19:00 – 20:00', 19, 20, 'AWS Certificado – Estudo', 'study'),
    b('20-21', '20:00 – 21:00', 20, 21, 'AWS Certificado – Estudo', 'study'),
    b('21-22', '21:00 – 22:00', 21, 22, null, 'off'),
    b('22-23', '22:00 – 23:30', 22, 23.5, null, 'off'),
  ],
};

const DAY_MAP: Record<number, WeekDay> = { 1: 'mon', 2: 'tue', 3: 'wed', 4: 'thu', 5: 'fri' };

export function getScheduleForDate(dateStr: string): Block[] | null {
  const date = new Date(dateStr + 'T12:00:00');
  const dow = date.getDay();
  if (dow === 0 || dow === 6) return null;
  const weekDay = DAY_MAP[dow];
  const dom = date.getDate();
  const schedule = dom <= 12 ? week1 : week2to4;
  return schedule[weekDay];
}

export function getWeekLabel(dateStr: string): string {
  const dom = parseInt(dateStr.split('-')[2], 10);
  if (dom <= 12) return 'Semana 1';
  if (dom <= 19) return 'Semana 2';
  if (dom <= 26) return 'Semana 3';
  return 'Semana 4';
}

export const activityColors: Record<ActivityType, { bg: string; text: string; dot: string }> = {
  work:      { bg: 'bg-blue-50',   text: 'text-blue-700',   dot: 'bg-blue-400' },
  study:     { bg: 'bg-violet-50', text: 'text-violet-700', dot: 'bg-violet-500' },
  sass:      { bg: 'bg-orange-50', text: 'text-orange-700', dot: 'bg-orange-400' },
  mentoring: { bg: 'bg-green-50',  text: 'text-green-700',  dot: 'bg-green-500' },
  linkedin:  { bg: 'bg-sky-50',    text: 'text-sky-700',    dot: 'bg-sky-500' },
  english:   { bg: 'bg-pink-50',   text: 'text-pink-700',   dot: 'bg-pink-500' },
  gym:       { bg: 'bg-amber-50',  text: 'text-amber-700',  dot: 'bg-amber-500' },
  off:       { bg: 'bg-gray-50',   text: 'text-gray-400',   dot: 'bg-gray-300' },
};
