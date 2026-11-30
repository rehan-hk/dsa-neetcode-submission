/**
 * Definition of Interval:
 * class Interval  {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @returns {number}
     */
    minMeetingRooms(intervals: Interval[]): number {
        if (intervals.length === 0) return 0; 
        // let numberOfRooms = 1;
        let ans = 1
        intervals.sort((a, b) => a.start - b.start);
        let currentActiveRooms = [intervals[0]];
        for (let i = 1; i < intervals.length ; i ++ ) {
            if (currentActiveRooms.some((room : Interval) => room.end <= intervals[i].start)) { 
                if (currentActiveRooms.length > ans) { 
                    ans = currentActiveRooms.length;
                }
                currentActiveRooms = currentActiveRooms.filter(room => room.end > intervals[i].start);
                currentActiveRooms.push(intervals[i])
                
            } else { 
                currentActiveRooms.push(intervals[i]);
                // numberOfRooms++;
            }

        }
        if (currentActiveRooms.length > ans) { 
            ans = currentActiveRooms.length;
        }

        return ans;
    }
}
