
let eventGuid = 0
let todayStr = new Date().toISOString().replace(/T.*$/, '') // YYYY-MM-DD of today

export const INITIAL_EVENTS = [
//   {
//     id: createEventId(),
//     title: 'All-day event',
//     start: todayStr
//   },
//   {
//     id: createEventId(),
//     title: 'Timed event',
//     start: todayStr + 'T12:00:00'
//   }
// /* -------------------------------------------------------------------------- */
//   ,{
//     id: createEventId(),
//     title: '1',
//     start: todayStr + 'T12:00:00'
//   }
//   ,{
//     id: createEventId(),
//     title: '2',
//     start: todayStr + 'T12:00:00'
//   },
//   {
//     id: createEventId(),
//     title: '3',
//     start: todayStr + 'T12:00:00'
//   },
//   {
//     id: createEventId(),
//     title: '4',
//     start: todayStr + 'T12:00:00'
//   },
//   {
//     id: createEventId(),
//     title: '5',
//     start: todayStr + 'T12:00:00'
//   },
//   {
//     id: createEventId(),
//     title: '6',
//     start: todayStr + 'T12:00:00'
//   },{
//     id: createEventId(),
//     title: '7',
//     start: todayStr + 'T12:00:00'
//   } ,
//   {
//     id: createEventId(),
//     title: '8',
//     start: todayStr + 'T12:00:00' 
//   },
//   {
//     id: createEventId(),
//     title: '9',
//     start: todayStr + 'T12:00:00'
//   },
//   {
//     id: createEventId(),
//     title: '10',
//     start: todayStr + 'T12:00:00'
//   },
//   {
//     id: createEventId(),
//     title: '11',
//     start: todayStr + 'T12:00:00'
//   },
//   {
//     id: createEventId(),
//     title: '12',
//     start: todayStr + 'T12:00:00'
//   },{
//     id: createEventId(),
//     title: '13',
//     start: todayStr + 'T12:00:00'
//   },
//   {
//     id: createEventId(),
//     title: '14',
//     start: todayStr + 'T12:00:00'
//   },
//   {
//     id: createEventId(),
//     title: '15',
//     start: todayStr + 'T12:00:00'
//   },
//   {
//     id: createEventId(),
//     title: '16',
//     start: todayStr + 'T12:00:00'
//   },
//   {
//     id: createEventId(),
//     title: '17',
//     start: todayStr + 'T12:00:00'
//   },
//   {
//     id: createEventId(),
//     title: '18',
//     start: todayStr + 'T12:00:00'
//   }



]

export function createEventId() {
  return String(eventGuid++)
}