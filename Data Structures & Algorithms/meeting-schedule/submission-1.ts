// class Solution {
//     canAttendMeetings(intervals: Interval[]): boolean {
//         let maxTime = 0;

//         for (let i = 0; i < intervals.length; i++) {
//             const end = intervals[i].end;
//             if (end > maxTime) {
//                 maxTime = end;
//             }
//         }
//         const timeAr = new Array(maxTime).fill(0);

//         for (let i = 0; i < intervals.length; i++) {
//             const startTime = intervals[i].start;
//             const endTime = intervals[i].end;
//             for (let j = startTime; j < endTime; j++) {
//                 if (timeAr[j] === 1) {
//                     return false;
//                 }
//                 timeAr[j] = 1;
//             }
//         }
//         return true;
//     }
// }


class Solution {
    canAttendMeetings(intervals: Interval[]): boolean {
        intervals.sort((a,b) => a.start - b.start); 
        
        for (let i = 0; i < intervals.length -1; i ++) { 
            if ( intervals[i].end > intervals[i + 1].start) { 
                return false;
            }
        }

        return true;
    }
}
